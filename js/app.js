// ============================================================
//  APP — screens and navigation.
//  URLs (after the #):
//    #/                         home (all courses)
//    #/c/<course>               course topics
//    #/c/<course>/exam          past questions grouped by topic
//    #/l/<course>/<topic>       lesson
//    #/q/<course>/<topic>       quiz
//    #/about                    about the app, creator and credits
// ============================================================
import { APP_NAME, APP_TAGLINE, CREATOR, ALLOWED_EMAIL_DOMAINS, isFirebaseConfigured } from "./config.js";
import * as backend from "./backend.js";
import * as content from "./content.js";
import { mountPlaygrounds } from "./playgrounds.js";

const $app = document.getElementById("app");
const $header = document.getElementById("header");
const { escapeHTML: esc, inlineMd } = content;

let user = null;
let authState = "loading";
let authMessage = "";

// Defined before anything can call route() (preview mode signs in synchronously).
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------- Start ----------
backend.initAuth((u, state, message = "") => {
  user = u;
  authState = state;
  authMessage = message;
  route();
}).catch((e) => showError(e));

window.addEventListener("hashchange", route);

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

// ---------- Router ----------
// Every page change is a gentle cross-fade. Where the browser supports the
// View Transitions API, the old page fades out while the new one fades in.
// Elsewhere the new page simply fades in. Both are skipped for "reduce motion".
function route() {
  renderFooter();
  if (document.startViewTransition && !reduceMotion.matches) {
    // Don't freeze the old page for long on a slow connection: after 1.2 s
    // the fade goes ahead and the page finishes loading in place.
    document.startViewTransition(() => Promise.race([renderRoute(), sleep(1200)]));
  } else {
    renderRoute().then(() => {
      if (reduceMotion.matches) return;
      $app.classList.remove("page-in");
      void $app.offsetWidth; // restart the animation
      $app.classList.add("page-in");
    });
  }
}

async function renderRoute() {
  renderHeader();
  window.scrollTo(0, 0);

  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  // The About page is open to everyone, signed in or not.
  if (parts[0] === "about") return renderAbout().catch(showError);

  if (authState === "loading") return;
  if (authState === "signed-out") return renderLogin();
  if (authState === "unverified") return renderVerify();

  try {
    if (parts[0] === "c" && parts[2] === "exam") return await renderExamBank(parts[1]);
    if (parts[0] === "c") return await renderCourse(parts[1]);
    if (parts[0] === "l") return await renderLessonPage(parts[1], parts[2]);
    if (parts[0] === "q") return await renderQuiz(parts[1], parts[2]);
    return await renderHome();
  } catch (e) {
    showError(e);
  }
}

function showError(e) {
  console.error(e);
  $app.innerHTML = `<div class="card center">
    <h2>Something went wrong</h2><p class="muted">${esc(e.message || e)}</p>
    <a class="btn" href="#/">Go home</a></div>`;
}

function renderHeader() {
  const signedIn = user && (authState === "ready" || authState === "preview");
  $header.innerHTML = `
    <a class="brand" href="#/"><span class="brand-mark" aria-hidden="true">▲</span> ${APP_NAME}</a>
    ${signedIn ? `
      <div class="header-user">
        ${authState === "preview" ? `<span class="chip chip-warn" title="Firebase isn't set up yet">Preview</span>` : ""}
        <span class="header-name">${esc(user.name)}</span>
        <button class="btn-link" id="signout">Sign out</button>
      </div>` : ""}`;
  document.getElementById("signout")?.addEventListener("click", () => backend.signOut());
}

function renderFooter() {
  const $footer = document.getElementById("footer");
  if (!$footer || $footer.dataset.ready) return;
  $footer.dataset.ready = "1";
  $footer.innerHTML = `
    <span><strong>${APP_NAME}</strong> · ${APP_TAGLINE.toLowerCase()}</span>
    <span>Built by <span class="creator">${esc(CREATOR)}</span> · <a href="#/about">About</a></span>`;
}

// ============================================================
//  ABOUT
// ============================================================
async function renderAbout() {
  $app.innerHTML = `<div class="loading">Loading…</div>`;
  const courses = (await content.loadCourses()).filter((c) => c.ready);
  const details = await Promise.all(courses.map((c) => content.loadCourse(c.id).catch(() => ({ topics: [] }))));
  const topicCount = details.reduce((n, d) => n + d.topics.filter((t) => t.ready).length, 0);
  const credits = await fetch("images/CREDITS.md").then((r) => (r.ok ? r.text() : "")).catch(() => "");
  $app.innerHTML = `
    <nav class="crumbs"><a href="#/">Home</a> › About</nav>
    <section class="about-hero">
      <span class="about-mark" aria-hidden="true">▲</span>
      <h1>${APP_NAME}</h1>
      <p class="about-tag">${APP_TAGLINE}.</p>
      <p class="about-creator">Created by <span class="creator">${esc(CREATOR)}</span></p>
    </section>
    <div class="card about-card">
      <h2>What it is</h2>
      <p>${APP_NAME} helps you learn next semester's courses <em>before</em> lectures start: clear lessons written in plain language,
        interactive tools you can play with, quizzes that explain every answer, and real past exam questions sorted by topic.</p>
      <div class="about-stats">
        <div><strong>${courses.length}</strong><span>courses</span></div>
        <div><strong>${topicCount}</strong><span>topics</span></div>
      </div>
      <ul class="about-courses">${courses.map((c) => `<li><span aria-hidden="true">${c.emoji}</span> <a href="#/c/${c.id}">${esc(c.title)}</a></li>`).join("")}</ul>
    </div>
    <div class="card about-card">
      <h2>The creator</h2>
      <p>${APP_NAME} was created by <span class="creator">${esc(CREATOR)}</span>.</p>
    </div>
    ${credits ? `<details class="card about-card about-credits"><summary><h2>Image credits</h2></summary>
      <div class="lesson">${content.renderLesson(credits.replace(/^# .*\n/, ""))}</div></details>` : ""}`;
}

// ============================================================
//  LOGIN
// ============================================================
function renderLogin(mode = "signin") {
  const domain = ALLOWED_EMAIL_DOMAINS[0];
  if (!isFirebaseConfigured) {
    $app.innerHTML = `
      <div class="auth-card card">
        <h1>Welcome to ${APP_NAME}</h1>
        <p class="muted">Learn your next-semester courses <em>before</em> lectures start.</p>
        <p class="auth-creator">Created by <span class="creator">${esc(CREATOR)}</span></p>
        <div class="notice">Firebase isn't connected yet, so login is off. You can still try the app —
          progress is saved only on this device. See <code>README.md</code> to connect Firebase.</div>
        <form id="preview-form" class="stack">
          <label>Your first name <input name="name" required autocomplete="given-name"></label>
          <button class="btn btn-primary" type="submit">Start (preview mode)</button>
        </form>
      </div>`;
    document.getElementById("preview-form").addEventListener("submit", (e) => {
      e.preventDefault();
      backend.startPreview(new FormData(e.target).get("name"));
    });
    return;
  }

  const titles = { signin: "Sign in", signup: "Create your account", reset: "Reset your password" };
  $app.innerHTML = `
    <div class="auth-card card">
      <h1>${titles[mode]}</h1>
      <p class="muted">For students with a <strong>@${esc(domain)}</strong> email.</p>
      ${authMessage ? `<div class="notice notice-error">${esc(authMessage)}</div>` : ""}
      <div id="auth-msg" role="alert"></div>

      ${mode !== "reset" ? `
        <button class="btn btn-google" id="google">
          <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>
          Continue with Google
        </button>
        <div class="divider"><span>or with email</span></div>` : ""}

      <form id="auth-form" class="stack">
        ${mode === "signup" ? `<label>Full name <input name="name" required autocomplete="name"></label>` : ""}
        <label>Student email <input name="email" type="email" required autocomplete="email" placeholder="you@${esc(domain)}"></label>
        ${mode !== "reset" ? `<label>Password <input name="password" type="password" required minlength="6"
            autocomplete="${mode === "signup" ? "new-password" : "current-password"}"></label>` : ""}
        <button class="btn btn-primary" type="submit">${{ signin: "Sign in", signup: "Create account", reset: "Send reset link" }[mode]}</button>
      </form>

      <div class="auth-links">
        ${mode === "signin" ? `<a href="#" data-mode="signup">New here? Create an account</a><a href="#" data-mode="reset">Forgot password?</a>` : ""}
        ${mode !== "signin" ? `<a href="#" data-mode="signin">Back to sign in</a>` : ""}
      </div>
      <p class="auth-creator">${APP_NAME} · created by <span class="creator">${esc(CREATOR)}</span></p>
    </div>`;

  const msg = (text, kind = "error") =>
    (document.getElementById("auth-msg").innerHTML = `<div class="notice notice-${kind}">${esc(text)}</div>`);

  document.querySelectorAll("[data-mode]").forEach((a) =>
    a.addEventListener("click", (e) => { e.preventDefault(); authMessage = ""; renderLogin(a.dataset.mode); }));

  document.getElementById("google")?.addEventListener("click", async () => {
    try { await backend.signInWithGoogle(); } catch (e) { msg(backend.friendlyError(e)); }
  });

  document.getElementById("auth-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector("button[type=submit]");
    const f = new FormData(e.target);
    btn.disabled = true;
    try {
      if (mode === "signin") await backend.signInWithEmail(f.get("email"), f.get("password"));
      if (mode === "signup") await backend.signUpWithEmail(f.get("name"), f.get("email"), f.get("password"));
      if (mode === "reset") { await backend.resetPassword(f.get("email")); msg("Reset link sent. Check your email (and spam folder).", "ok"); }
    } catch (err) {
      msg(backend.friendlyError(err));
    } finally {
      btn.disabled = false;
    }
  });
}

function renderVerify() {
  $app.innerHTML = `
    <div class="auth-card card">
      <h1>Check your email 📬</h1>
      <p>We sent a verification link to <strong>${esc(user.email)}</strong>.
        Click it, then come back and tap the button below.</p>
      <p class="muted">Can't find it? Look in your spam or junk folder.</p>
      <div id="verify-msg" role="alert"></div>
      <div class="stack">
        <button class="btn btn-primary" id="verified">I've verified my email</button>
        <button class="btn" id="resend">Resend the email</button>
        <button class="btn-link" id="other">Use a different account</button>
      </div>
    </div>`;
  const msg = (t, k = "error") => (document.getElementById("verify-msg").innerHTML = `<div class="notice notice-${k}">${esc(t)}</div>`);
  document.getElementById("verified").addEventListener("click", async () => {
    if (await backend.checkVerified()) { authState = "ready"; location.hash = "#/"; route(); }
    else msg("Not verified yet. Click the link in the email first.");
  });
  document.getElementById("resend").addEventListener("click", async () => {
    try { await backend.resendVerification(); msg("Sent again!", "ok"); } catch (e) { msg(backend.friendlyError(e)); }
  });
  document.getElementById("other").addEventListener("click", () => backend.signOut());
}

// ============================================================
//  HOME
// ============================================================
async function renderHome() {
  $app.innerHTML = `<div class="loading">Loading…</div>`;
  const [courses, progress, attempts] = await Promise.all([
    content.loadCourses(), backend.getAllProgress(), backend.getRecentAttempts(30),
  ]);
  const readyCourses = await Promise.all(courses.filter((c) => c.ready).map((c) => content.loadCourse(c.id)));
  const courseById = Object.fromEntries(readyCourses.map((c) => [c.id, c]));

  // "Pick up where you left off"
  const lastOpened = Object.values(progress).sort((a, b) => (b.lastOpened || 0) - (a.lastOpened || 0))[0];
  const lastTopic = lastOpened && courseById[lastOpened.courseId]?.topics.find((t) => t.id === lastOpened.topicId);

  // Weak topics: latest attempt per topic below 60%
  const latest = {};
  for (const a of attempts) { const k = `${a.courseId}__${a.topicId}`; if (!latest[k]) latest[k] = a; }
  const weak = Object.values(latest).filter((a) => a.score / a.total < 0.6);

  const firstName = esc(user.name.split(" ")[0]);
  $app.innerHTML = `
    <section class="hero">
      <h1>Hi ${firstName} 👋</h1>
      <p>Get a head start: understand each topic <em>before</em> the lecture, then come back to revise before exams.</p>
    </section>

    ${lastTopic ? `
      <a class="card continue" href="#/l/${lastOpened.courseId}/${lastTopic.id}">
        <span class="eyebrow">Continue where you stopped</span>
        <strong>${esc(lastTopic.title)}</strong>
        <span class="muted">${esc(courseById[lastOpened.courseId].title)}</span>
      </a>` : ""}

    ${weak.length ? `
      <section class="card weak">
        <h2>Needs more practice</h2>
        <ul class="plain-list">${weak.map((a) => {
          const t = courseById[a.courseId]?.topics.find((x) => x.id === a.topicId);
          return t ? `<li><a href="#/l/${a.courseId}/${a.topicId}">${esc(t.title)}</a>
            <span class="chip chip-bad">${a.score}/${a.total} last try</span></li>` : "";
        }).join("")}</ul>
      </section>` : ""}

    <h2 class="section-title">Your courses</h2>
    <div class="course-grid">
      ${courses.map((c) => {
        if (!c.ready) return `
          <div class="course-card disabled" style="--accent:${c.color}">
            <span class="course-emoji" aria-hidden="true">${c.emoji}</span>
            <strong>${esc(c.title)}</strong>
            <span class="chip">Coming soon</span>
          </div>`;
        const course = courseById[c.id];
        const ready = course.topics.filter((t) => t.ready);
        const done = ready.filter((t) => progress[`${c.id}__${t.id}`]?.status === "done").length;
        const pct = ready.length ? Math.round((done / ready.length) * 100) : 0;
        return `
          <a class="course-card" href="#/c/${c.id}" style="--accent:${c.color}">
            <span class="course-emoji" aria-hidden="true">${c.emoji}</span>
            <strong>${esc(c.title)}</strong>
            <span class="muted small">${esc(c.blurb)}</span>
            <div class="progress" aria-label="${pct}% complete"><div style="width:${pct}%"></div></div>
            <span class="small muted">${done} of ${ready.length} topics done</span>
          </a>`;
      }).join("")}
    </div>`;
}

// ============================================================
//  COURSE
// ============================================================
const STATUS = {
  undefined: ["Not started", ""],
  learning: ["In progress", "chip-mid"],
  done: ["Done ✓", "chip-good"],
};

async function renderCourse(courseId) {
  const [course, progress] = await Promise.all([content.loadCourse(courseId), backend.getAllProgress()]);
  $app.innerHTML = `
    <nav class="crumbs"><a href="#/">Courses</a> › ${esc(course.title)}</nav>
    <header class="course-head" style="--accent:${course.color}">
      <h1>${esc(course.title)}</h1>
      <p>${esc(course.description)}</p>
    </header>
    ${courseTabs(courseId, "learn")}

    <details class="card outcomes" open>
      <summary>By the end, you'll be able to…</summary>
      <ul>${course.outcomes.map((o) => `<li>${esc(o)}</li>`).join("")}</ul>
    </details>

    <ol class="topic-list">
      ${course.topics.map((t, i) => {
        const p = progress[`${courseId}__${t.id}`];
        const [label, cls] = STATUS[p?.status];
        const inner = `
          <span class="topic-num">${i + 1}</span>
          <span class="topic-body">
            <strong>${esc(t.title)}</strong>
            <span class="muted small">${esc(t.summary)}</span>
          </span>
          ${t.ready
            ? `<span class="topic-meta"><span class="chip ${cls}">${label}</span>
                ${p?.bestScore != null ? `<span class="small muted">Best quiz: ${p.bestScore}%</span>` : ""}</span>`
            : `<span class="chip">Coming soon</span>`}`;
        return t.ready
          ? `<li><a class="topic" href="#/l/${courseId}/${t.id}">${inner}</a></li>`
          : `<li><div class="topic disabled">${inner}</div></li>`;
      }).join("")}
    </ol>`;
}

function courseTabs(courseId, active) {
  return `<div class="tabs" role="tablist">
    <a role="tab" aria-selected="${active === "learn"}" href="#/c/${courseId}">📘 Learn</a>
    <a role="tab" aria-selected="${active === "exam"}" href="#/c/${courseId}/exam">📝 Exam bank</a>
  </div>`;
}

async function renderExamBank(courseId) {
  const [course, pqs] = await Promise.all([content.loadCourse(courseId), content.loadPastQuestions(courseId)]);
  const byTopic = new Map(course.topics.map((t) => [t.id, []]));
  for (const q of pqs) (byTopic.get(q.topic) || byTopic.set(q.topic, []).get(q.topic)).push(q);
  const groups = [...byTopic.entries()].filter(([, qs]) => qs.length).sort((a, b) => b[1].length - a[1].length);

  $app.innerHTML = `
    <nav class="crumbs"><a href="#/">Courses</a> › <a href="#/c/${courseId}">${esc(course.title)}</a> › Exam bank</nav>
    <header class="course-head" style="--accent:${course.color}">
      <h1>Exam bank</h1>
      <p>Past exam questions sorted by topic. The most-tested topics are at the top, so revise those first.</p>
    </header>
    ${courseTabs(courseId, "exam")}
    ${groups.length ? groups.map(([topicId, qs]) => {
      const t = course.topics.find((x) => x.id === topicId);
      return `
        <section class="card exam-group">
          <div class="exam-group-head">
            <h2>${esc(t?.title || topicId)}</h2>
            <span class="chip chip-mid">${qs.length} question${qs.length > 1 ? "s" : ""}</span>
          </div>
          <ol class="exam-list">${qs.map((q) => `
            <li>
              <div class="exam-q">${inlineMd(q.text)}</div>
              <div class="small muted">${esc(q.source)}${q.marks ? ` · ${q.marks} marks` : ""}
                ${q.solvedIn ? ` · <a href="#/l/${courseId}/${q.solvedIn}">Worked solution in lesson →</a>` : ""}</div>
            </li>`).join("")}
          </ol>
          ${t?.ready ? `<a class="btn btn-small" href="#/l/${courseId}/${t.id}">Study this topic</a>` : ""}
        </section>`;
    }).join("") : `<p class="muted">No past questions added yet.</p>`}`;
}

// ============================================================
//  LESSON
// ============================================================
async function renderLessonPage(courseId, topicId) {
  const course = await content.loadCourse(courseId);
  const idx = course.topics.findIndex((t) => t.id === topicId);
  const topic = course.topics[idx];
  if (!topic?.ready) throw new Error("This topic isn't available yet.");

  $app.innerHTML = `<div class="loading">Loading lesson…</div>`;
  const [html, progress] = await Promise.all([content.loadLesson(courseId, topicId), backend.getAllProgress()]);
  const p = progress[`${courseId}__${topicId}`];
  if (!p?.status) backend.saveProgress(courseId, topicId, { status: "learning" }).catch(console.error);
  else backend.saveProgress(courseId, topicId, {}).catch(console.error); // updates lastOpened

  const next = course.topics.slice(idx + 1).find((t) => t.ready);
  $app.innerHTML = `
    <nav class="crumbs"><a href="#/">Courses</a> › <a href="#/c/${courseId}">${esc(course.title)}</a></nav>
    <article class="lesson">
      <p class="eyebrow">Topic ${idx + 1} · about ${topic.minutes || 15} min</p>
      ${html}
    </article>
    <div class="lesson-end card">
      <h2>Ready to test yourself?</h2>
      <p class="muted">Score 70% or more on the quiz to mark this topic as done.</p>
      <div class="row">
        <a class="btn btn-primary" href="#/q/${courseId}/${topicId}">Take the quiz</a>
        ${next ? `<a class="btn" href="#/l/${courseId}/${next.id}">Next: ${esc(next.title)} →</a>` : ""}
      </div>
    </div>`;
  mountPlaygrounds($app);
}

// ============================================================
//  QUIZ
// ============================================================
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

async function renderQuiz(courseId, topicId) {
  const [course, quiz] = await Promise.all([content.loadCourse(courseId), content.loadQuiz(courseId, topicId)]);
  const topic = course.topics.find((t) => t.id === topicId);

  // Shuffle answer options so students learn the idea, not the position.
  const questions = quiz.questions.map((q) => {
    const order = q.keepOrder ? q.options.map((_, i) => i) : shuffle(q.options.map((_, i) => i));
    return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) };
  });

  let i = 0;
  let score = 0;
  const wrong = [];

  const draw = () => {
    const q = questions[i];
    $app.innerHTML = `
      <nav class="crumbs"><a href="#/c/${courseId}">${esc(course.title)}</a> › <a href="#/l/${courseId}/${topicId}">${esc(topic.title)}</a> › Quiz</nav>
      <div class="quiz card">
        <div class="quiz-top">
          <span class="small muted">Question ${i + 1} of ${questions.length}</span>
          <span class="small muted">Score: ${score}</span>
        </div>
        <div class="progress"><div style="width:${(i / questions.length) * 100}%"></div></div>
        ${q.source ? `<span class="chip chip-mid">${esc(q.source)}</span>` : ""}
        <h2 class="quiz-q">${inlineMd(q.q)}</h2>
        <div class="options">
          ${q.options.map((o, k) => `<button class="option" data-k="${k}">${inlineMd(o)}</button>`).join("")}
        </div>
        <div id="feedback"></div>
      </div>`;

    $app.querySelectorAll(".option").forEach((btn) => btn.addEventListener("click", () => {
      const k = +btn.dataset.k;
      const correct = k === q.answer;
      if (correct) score++; else wrong.push(q);
      $app.querySelectorAll(".option").forEach((b) => {
        b.disabled = true;
        if (+b.dataset.k === q.answer) b.classList.add("correct");
      });
      if (!correct) btn.classList.add("wrong");
      document.getElementById("feedback").innerHTML = `
        <div class="feedback ${correct ? "ok" : "bad"}">
          <strong>${correct ? "Correct! 🎉" : "Not quite."}</strong>
          <p>${inlineMd(q.explain)}</p>
        </div>
        <button class="btn btn-primary" id="next">${i + 1 < questions.length ? "Next question" : "See my result"}</button>`;
      const nextBtn = document.getElementById("next");
      nextBtn.focus();
      nextBtn.addEventListener("click", () => { i++; i < questions.length ? draw() : finish(); });
    }));
  };

  const finish = async () => {
    const total = questions.length;
    const pct = Math.round((score / total) * 100);
    const passed = pct >= 70;
    $app.innerHTML = `<div class="loading">Saving…</div>`;

    const progress = await backend.getAllProgress();
    const prev = progress[`${courseId}__${topicId}`] || {};
    await Promise.all([
      backend.saveAttempt({ courseId, topicId, score, total, wrongIds: wrong.map((q) => q.id) }),
      backend.saveProgress(courseId, topicId, {
        bestScore: Math.max(pct, prev.bestScore ?? 0),
        status: passed || prev.status === "done" ? "done" : "learning",
      }),
    ]).catch(console.error);

    $app.innerHTML = `
      <nav class="crumbs"><a href="#/c/${courseId}">${esc(course.title)}</a> › ${esc(topic.title)}</nav>
      <div class="card center result">
        <div class="score-ring ${passed ? "ok" : "bad"}">${pct}%</div>
        <h1>${passed ? "Topic complete!" : "Good effort. Let's close the gaps."}</h1>
        <p class="muted">You got ${score} of ${total} correct.${passed ? "" : " Score 70% or more to mark this topic as done."}</p>
        <div class="row center">
          <a class="btn" href="#/q/${courseId}/${topicId}" id="retry">Try again</a>
          <a class="btn" href="#/l/${courseId}/${topicId}">Re-read the lesson</a>
          <a class="btn btn-primary" href="#/c/${courseId}">Back to course</a>
        </div>
      </div>
      ${wrong.length ? `
        <section class="card">
          <h2>Review what you missed</h2>
          ${wrong.map((q) => `
            <div class="review-item">
              <p><strong>${inlineMd(q.q)}</strong></p>
              <p>✅ ${inlineMd(q.options[q.answer])}</p>
              <p class="muted">${inlineMd(q.explain)}</p>
            </div>`).join("")}
        </section>` : ""}`;
    // Same URL won't fire hashchange, so restart manually.
    document.getElementById("retry").addEventListener("click", (e) => { e.preventDefault(); renderQuiz(courseId, topicId); });
  };

  draw();
}
