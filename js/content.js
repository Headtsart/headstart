// ============================================================
//  CONTENT — loads course files from /content and turns lesson
//  Markdown into HTML.
//
//  Special lesson syntax (see content/README.md):
//    :::hook Title         → coloured box (types: hook, plain, formal,
//    ...markdown...           example, real, exam, tip, warning)
//    :::
//    :::playground gates   → interactive widget (gates, truthtable)
// ============================================================
import { marked } from "https://cdn.jsdelivr.net/npm/marked@12.0.2/lib/marked.esm.js";
import katex from "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.mjs";

// ---------- Maths: $inline$ and $$display$$ (KaTeX) ----------
// Maths is swapped out for placeholders BEFORE Markdown runs (so Markdown can't
// mangle symbols like _ and *), then rendered and swapped back in afterwards.
// Code (```fenced``` blocks and `inline` spans) is skipped, so PHP's $variables stay as they are.
function protectMath(src) {
  const pieces = [];
  const text = src.split(/(```[\s\S]*?```|`[^`\n]*`)/).map((part, i) => i % 2 ? part :
    part.replace(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g, (_, display, inline) => {
      pieces.push({ tex: display ?? inline, display: display !== undefined });
      return `MATHTOKEN${pieces.length - 1}END`;
    })).join("");
  return { text, pieces };
}
function restoreMath(html, pieces) {
  return html.replace(/MATHTOKEN(\d+)END/g, (_, i) => {
    const p = pieces[+i];
    return katex.renderToString(p.tex, { displayMode: p.display, throwOnError: false });
  });
}
const md = (s) => { const { text, pieces } = protectMath(s); return restoreMath(marked.parse(text), pieces); };
const mdInline = (s) => { const { text, pieces } = protectMath(s); return restoreMath(marked.parseInline(text), pieces); };

const cache = new Map();

async function getJSON(path) {
  if (!cache.has(path)) {
    cache.set(path, fetch(path).then((r) => {
      if (!r.ok) throw new Error(`Could not load ${path}`);
      return r.json();
    }));
  }
  return cache.get(path);
}

async function getText(path) {
  const r = await fetch(path);
  if (!r.ok) throw new Error(`Could not load ${path}`);
  return r.text();
}

export const loadCourses = () => getJSON("content/courses.json");
export const loadCourse = (courseId) => getJSON(`content/${courseId}/course.json`);
export const loadQuiz = (courseId, topicId) => getJSON(`content/${courseId}/quizzes/${topicId}.json`);
export const loadPastQuestions = (courseId) =>
  getJSON(`content/${courseId}/past-questions.json`).catch(() => []);

export async function loadLesson(courseId, topicId) {
  const md = await getText(`content/${courseId}/lessons/${topicId}.md`);
  return renderLesson(md);
}

const CALLOUT_ICONS = {
  hook: "💡", plain: "🗣️", formal: "📐", example: "✍️",
  real: "🌍", exam: "📝", tip: "✅", warning: "⚠️",
};

// Splits the Markdown into normal text and ::: blocks, renders each.
export function renderLesson(src) {
  const blockRe = /^:::(\w+)[ \t]*(.*)\r?\n([\s\S]*?)^:::[ \t]*$/gm;
  let html = "";
  let last = 0;
  for (const m of src.matchAll(blockRe)) {
    html += md(src.slice(last, m.index));
    const [, type, arg, body] = m;
    if (type === "playground") {
      html += `<div class="playground" data-kind="${escapeAttr(arg.trim())}" data-init="${escapeAttr(body.trim())}"></div>`;
    } else {
      const icon = CALLOUT_ICONS[type] || "📌";
      html += `<section class="callout callout-${type}">
        ${arg ? `<h3 class="callout-title"><span aria-hidden="true">${icon}</span> ${mdInline(arg)}</h3>` : ""}
        ${md(body)}
      </section>`;
    }
    last = m.index + m[0].length;
  }
  html += md(src.slice(last));
  return html;
}

export function escapeHTML(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
const escapeAttr = escapeHTML;

// Small inline Markdown (for quiz questions/explanations): **bold**, `code`, line breaks.
export function inlineMd(s) {
  return mdInline(String(s)).replace(/\n/g, "<br>");
}
