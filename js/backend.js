// ============================================================
//  BACKEND — login (Firebase Auth) and student data (Firestore).
//  Everything else in the app talks to Firebase ONLY through
//  the functions exported from this file.
//
//  If Firebase isn't configured yet (see config.js), a "preview"
//  backend is used instead that stores progress in localStorage.
// ============================================================
import { firebaseConfig, isFirebaseConfigured, isAllowedEmail, ALLOWED_EMAIL_DOMAINS } from "./config.js";

const FB = "https://www.gstatic.com/firebasejs/10.12.2/";

let fb = null; // holds loaded Firebase modules + instances
let currentUser = null;

// ---------- Auth state ----------
// onChange(user, state) where state is one of:
//   "signed-out" | "unverified" | "ready" | "preview"
export async function initAuth(onChange) {
  if (!isFirebaseConfigured) {
    const saved = localStorage.getItem("hs_preview_user");
    currentUser = saved ? JSON.parse(saved) : null;
    onChange(currentUser, currentUser ? "preview" : "signed-out");
    previewListener = onChange;
    return;
  }

  const [appMod, authMod, fsMod] = await Promise.all([
    import(FB + "firebase-app.js"),
    import(FB + "firebase-auth.js"),
    import(FB + "firebase-firestore.js"),
  ]);
  const app = appMod.initializeApp(firebaseConfig);
  const auth = authMod.getAuth(app);
  // Offline support: Firestore keeps a copy on the device and syncs later.
  const db = fsMod.initializeFirestore(app, {
    localCache: fsMod.persistentLocalCache({ tabManager: fsMod.persistentMultipleTabManager() }),
  });
  fb = { auth, db, A: authMod, F: fsMod };

  authMod.onAuthStateChanged(auth, async (user) => {
    if (!user) { currentUser = null; return onChange(null, "signed-out"); }

    // Block anyone who isn't using a student email.
    if (!isAllowedEmail(user.email)) {
      await authMod.signOut(auth);
      currentUser = null;
      return onChange(null, "signed-out", wrongDomainMessage());
    }
    currentUser = { uid: user.uid, email: user.email, name: user.displayName || user.email.split("@")[0] };
    if (!user.emailVerified) return onChange(currentUser, "unverified");

    ensureUserDoc(currentUser).catch(console.error);
    onChange(currentUser, "ready");
  });
}

function wrongDomainMessage() {
  return `Please use your student email (@${ALLOWED_EMAIL_DOMAINS.join(" or @")}).`;
}

export async function signInWithGoogle() {
  const { auth, A } = fb;
  const provider = new A.GoogleAuthProvider();
  // Hint Google to show student accounts first (only works for Google Workspace domains).
  provider.setCustomParameters({ hd: ALLOWED_EMAIL_DOMAINS[0], prompt: "select_account" });
  try {
    await A.signInWithPopup(auth, provider);
  } catch (e) {
    if (e.code === "auth/popup-blocked") return A.signInWithRedirect(auth, provider);
    throw e;
  }
}

export async function signInWithEmail(email, password) {
  if (!isAllowedEmail(email)) throw new Error(wrongDomainMessage());
  await fb.A.signInWithEmailAndPassword(fb.auth, email.trim(), password);
}

export async function signUpWithEmail(name, email, password) {
  if (!isAllowedEmail(email)) throw new Error(wrongDomainMessage());
  const { user } = await fb.A.createUserWithEmailAndPassword(fb.auth, email.trim(), password);
  await fb.A.updateProfile(user, { displayName: name.trim() });
  await fb.A.sendEmailVerification(user);
}

export async function resetPassword(email) {
  if (!isAllowedEmail(email)) throw new Error(wrongDomainMessage());
  await fb.A.sendPasswordResetEmail(fb.auth, email.trim());
}

export async function resendVerification() {
  await fb.A.sendEmailVerification(fb.auth.currentUser);
}

// After the student clicks the link in their email, call this to refresh.
export async function checkVerified() {
  await fb.auth.currentUser.reload();
  await fb.auth.currentUser.getIdToken(true); // refresh token so Firestore sees email_verified
  return fb.auth.currentUser.emailVerified;
}

export async function signOut() {
  if (!isFirebaseConfigured) {
    localStorage.removeItem("hs_preview_user");
    currentUser = null;
    previewListener?.(null, "signed-out");
    return;
  }
  await fb.A.signOut(fb.auth);
}

// ---------- Preview mode (no Firebase yet) ----------
let previewListener = null;
export function startPreview(name) {
  currentUser = { uid: "preview", email: "preview@local", name: name || "Student" };
  localStorage.setItem("hs_preview_user", JSON.stringify(currentUser));
  previewListener?.(currentUser, "preview");
}

// ============================================================
//  STUDENT DATA
//  users/{uid}                      name, email, joinedAt, lastSeen
//  users/{uid}/progress/{course__topic}  status, bestScore, lastOpened
//  users/{uid}/attempts/{autoId}    courseId, topicId, score, total, wrongIds, at
// ============================================================

const local = {
  get(key, fallback) { return JSON.parse(localStorage.getItem("hs_" + key) || JSON.stringify(fallback)); },
  set(key, value) { localStorage.setItem("hs_" + key, JSON.stringify(value)); },
};

async function ensureUserDoc(user) {
  const { db, F } = fb;
  const ref = F.doc(db, "users", user.uid);
  const snap = await F.getDoc(ref);
  const data = { name: user.name, email: user.email, lastSeen: F.serverTimestamp() };
  if (!snap.exists()) data.joinedAt = F.serverTimestamp();
  await F.setDoc(ref, data, { merge: true });
}

const progressId = (courseId, topicId) => `${courseId}__${topicId}`;

/** Returns { "course__topic": {status, bestScore, ...}, ... } */
export async function getAllProgress() {
  if (!fb) return local.get("progress", {});
  const { db, F } = fb;
  const snap = await F.getDocs(F.collection(db, "users", currentUser.uid, "progress"));
  const out = {};
  snap.forEach((d) => (out[d.id] = d.data()));
  return out;
}

/** Merge a change into one topic's progress. */
export async function saveProgress(courseId, topicId, patch) {
  const id = progressId(courseId, topicId);
  const data = { courseId, topicId, ...patch, lastOpened: Date.now() };
  if (!fb) {
    const all = local.get("progress", {});
    all[id] = { ...all[id], ...data };
    return local.set("progress", all);
  }
  const { db, F } = fb;
  await F.setDoc(F.doc(db, "users", currentUser.uid, "progress", id), data, { merge: true });
}

export async function saveAttempt(attempt) {
  const data = { ...attempt, at: Date.now() };
  if (!fb) {
    const all = local.get("attempts", []);
    all.push(data);
    return local.set("attempts", all.slice(-200));
  }
  const { db, F } = fb;
  await F.addDoc(F.collection(db, "users", currentUser.uid, "attempts"), data);
}

export async function getRecentAttempts(max = 50) {
  if (!fb) return local.get("attempts", []).slice(-max).reverse();
  const { db, F } = fb;
  const q = F.query(F.collection(db, "users", currentUser.uid, "attempts"), F.orderBy("at", "desc"), F.limit(max));
  const snap = await F.getDocs(q);
  return snap.docs.map((d) => d.data());
}

/** Turns Firebase error codes into friendly messages. */
export function friendlyError(e) {
  const map = {
    "auth/invalid-credential": "Wrong email or password.",
    "auth/wrong-password": "Wrong email or password.",
    "auth/user-not-found": "No account with that email. Create one first.",
    "auth/email-already-in-use": "An account with this email already exists. Sign in instead.",
    "auth/weak-password": "Password must be at least 6 characters.",
    "auth/invalid-email": "That email address doesn't look right.",
    "auth/popup-closed-by-user": "Google sign-in was cancelled.",
    "auth/network-request-failed": "No internet connection. Try again when you're online.",
    "auth/too-many-requests": "Too many attempts. Wait a few minutes and try again.",
  };
  return map[e?.code] || e?.message || "Something went wrong.";
}
