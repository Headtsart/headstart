// ============================================================
//  PYTHON PLAYGROUND
//    :::playground python
//    name = input("Your name: ")
//    print("Hello", name)
//    ---inputs---
//    Ama
//    :::
//  Everything after a "---inputs---" line pre-fills the Inputs box
//  (one line per input() call).
// ============================================================
import { escapeHTML } from "./content.js";

const TIME_LIMIT_MS = 8000;
let worker = null;
let readyPromise = null;

function getWorker() {
  if (!worker) {
    worker = new Worker("js/pyworker.js");
    readyPromise = new Promise((resolve) => {
      const onReady = (e) => { if (e.data.type === "ready") { worker.removeEventListener("message", onReady); resolve(); } };
      worker.addEventListener("message", onReady);
    });
  }
  return readyPromise;
}
function killWorker() { worker?.terminate(); worker = null; readyPromise = null; }

let busy = false;
export function runCode(code, inputs, onText, onStatus = () => {}) {
  return new Promise(async (resolve) => {
    await getWorker();
    const w = worker;
    let timer = null;
    // The time limit starts only once libraries (numpy, pandas…) have finished downloading.
    const startTimer = () => {
      timer = setTimeout(() => {
        killWorker();
        onText(`\n⏹ Stopped after ${TIME_LIMIT_MS / 1000} seconds. Is there a loop that never ends?\n`, "err");
        resolve();
      }, TIME_LIMIT_MS);
    };
    const handler = (e) => {
      const m = e.data;
      if (m.type === "status") onStatus(m.text);
      if (m.type === "started") startTimer();
      if (m.type === "out" || m.type === "err" || m.type === "img") onText(m.text, m.type);
      if (m.type === "done") { clearTimeout(timer); w.removeEventListener("message", handler); resolve(); }
    };
    w.addEventListener("message", handler);
    w.postMessage({ code, inputs });
  });
}

export function pythonPlayground(el, initial) {
  const [code0, inputs0 = ""] = (initial || "").split(/^---inputs---\s*$/m);
  const needsInput = /\binput\s*\(/.test(code0) || inputs0.trim();
  el.classList.add("py");
  el.innerHTML = `
    <div class="py-bar"><span class="pg-head" style="margin:0">🐍 Python: edit the code, then press Run</span>
      <span class="py-actions"><button class="btn-link py-reset">Reset</button><button class="btn btn-primary btn-small py-run">▶ Run</button></span></div>
    <textarea class="py-code" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Python code">${escapeHTML(code0.replace(/\s+$/, ""))}</textarea>
    ${needsInput ? `<label class="py-in-label"><span>Inputs, one per line (used by <code>input()</code>)</span>
      <textarea class="py-inputs" spellcheck="false" rows="2">${escapeHTML(inputs0.trim())}</textarea></label>` : ""}
    <pre class="py-out" aria-live="polite"><span class="muted">Output appears here.</span></pre>`;
  const ta = el.querySelector(".py-code"), out = el.querySelector(".py-out"), btn = el.querySelector(".py-run");
  const fit = () => { ta.style.height = "auto"; ta.style.height = Math.max(80, ta.scrollHeight + 4) + "px"; };
  fit();
  ta.addEventListener("input", fit);
  // Tab key inserts 4 spaces (Python indentation) instead of leaving the box.
  ta.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    e.preventDefault();
    const s = ta.selectionStart;
    ta.setRangeText("    ", s, ta.selectionEnd, "end");
    fit();
  });
  el.querySelector(".py-reset").addEventListener("click", () => { ta.value = code0.replace(/\s+$/, ""); fit(); out.innerHTML = `<span class="muted">Output appears here.</span>`; });

  btn.addEventListener("click", async () => {
    if (busy) return;
    busy = true;
    btn.disabled = true;
    const first = !worker;
    out.innerHTML = `<span class="muted">${first ? "Loading Python… (about 10 MB the first time, then it works offline)" : "Running…"}</span>`;
    let started = false;
    const inputs = (el.querySelector(".py-inputs")?.value || "").split("\n").filter((l, i, a) => i < a.length - 1 || l !== "");
    await runCode(ta.value, inputs, (text, kind) => {
      if (!started) { out.textContent = ""; started = true; }
      if (kind === "img") {
        const img = document.createElement("img");
        img.className = "py-img";
        img.alt = "Chart drawn by your program";
        img.src = "data:image/png;base64," + text;
        out.appendChild(img);
        return;
      }
      const span = document.createElement("span");
      if (kind === "err") span.className = "py-err";
      span.textContent = text;
      out.appendChild(span);
    }, (status) => {
      if (!started) out.innerHTML = `<span class="muted">${escapeHTML(status)}… (only the first time)</span>`;
    });
    if (!started) out.innerHTML = `<span class="muted">(The program finished without printing anything.)</span>`;
    busy = false;
    btn.disabled = false;
  });
}
