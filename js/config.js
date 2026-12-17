// ============================================================
//  APP SETTINGS — edit these to change who can sign in.
// ============================================================

// Only emails ending with one of these domains can use the app.
// IMPORTANT: if you change this, also change the same domain in firestore.rules
export const ALLOWED_EMAIL_DOMAINS = ["wiuc-ghana.edu.gh"];

export const APP_NAME = "HeadStart";
export const APP_TAGLINE = "Learn before lectures begin";

// Shown in the footer, on the welcome screen and on the About page.
export const CREATOR = "@GreatAgbozo";

// Paste your Firebase project's config here (Firebase console →
// Project settings → General → Your apps → Web app → "Config").
// While these still say "YOUR_...", the app runs in Preview mode:
// no login, progress saved only on this device.
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
};

export const isFirebaseConfigured = !firebaseConfig.apiKey.startsWith("YOUR_");

export function isAllowedEmail(email) {
  if (!email) return false;
  const e = email.trim().toLowerCase();
  return ALLOWED_EMAIL_DOMAINS.some((d) => e.endsWith("@" + d));
}
