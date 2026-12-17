// ============================================================
//  PLAYGROUNDS — small interactive widgets used inside lessons.
//  In a lesson:   :::playground gates
//                 :::
//                 :::playground truthtable
//                 (X + Y')(Y + Z)(X' + Z')     ← optional starting expression
//                 :::
// ============================================================
import { escapeHTML } from "./content.js";
import { graphPlayground, limitPlayground } from "./calcplay.js";
import { equationPlayground, depreciationPlayground } from "./accplay.js";
import { pythonPlayground } from "./pyplay.js";
import { webPlayground, sqlPlayground } from "./webplay.js";
import { subnetPlayground, osiPlayground, switchingPlayground, topologyPlayground } from "./netplay.js";
import { paragraphPlayground, referencePlayground, wordchoicePlayground } from "./commplay.js";

export function mountPlaygrounds(root) {
  root.querySelectorAll(".playground").forEach((el) => {
    const [kind, ...opts] = el.dataset.kind.split(/\s+/); // e.g. ":::playground web wide"
    if (kind === "gates") gatesPlayground(el);
    else if (kind === "truthtable") truthTablePlayground(el, el.dataset.init);
    else if (kind === "bits") bitsPlayground(el);
    else if (kind === "converter") converterPlayground(el, el.dataset.init);
    else if (kind === "kmap") kmapPlayground(el, el.dataset.init);
    else if (kind === "qm") qmPlayground(el, el.dataset.init);
    else if (kind === "adder") adderPlayground(el);
    else if (kind === "mux") muxPlayground(el);
    else if (kind === "jk") jkPlayground(el);
    else if (kind === "seqgen") seqgenPlayground(el);
    else if (kind === "graph") graphPlayground(el, el.dataset.init);
    else if (kind === "limit") limitPlayground(el, el.dataset.init);
    else if (kind === "equation") equationPlayground(el);
    else if (kind === "depreciation") depreciationPlayground(el);
    else if (kind === "python") pythonPlayground(el, el.dataset.init);
    else if (kind === "web") webPlayground(el, el.dataset.init, opts);
    else if (kind === "sql") sqlPlayground(el, el.dataset.init);
    else if (kind === "subnet") subnetPlayground(el, el.dataset.init);
    else if (kind === "osi") osiPlayground(el);
    else if (kind === "switching") switchingPlayground(el);
    else if (kind === "topology") topologyPlayground(el);
    else if (kind === "paragraph") paragraphPlayground(el, el.dataset.init);
    else if (kind === "reference") referencePlayground(el);
    else if (kind === "wordchoice") wordchoicePlayground(el, el.dataset.init);
    else el.textContent = `Unknown playground: ${kind}`;
  });
}

// ---------- 1. Logic gate switchboard ----------
const GATES = [
  ["AND", "A·B", (a, b) => a & b],
  ["OR", "A + B", (a, b) => a | b],
  ["NOT", "A'", (a) => 1 - a],
  ["NAND", "(A·B)'", (a, b) => 1 - (a & b)],
  ["NOR", "(A + B)'", (a, b) => 1 - (a | b)],
  ["XOR", "A ⊕ B", (a, b) => a ^ b],
  ["XNOR", "(A ⊕ B)'", (a, b) => 1 - (a ^ b)],
];

function gatesPlayground(el) {
  const state = { A: 0, B: 0 };
  el.innerHTML = `
    <div class="pg-head">🎛️ Try it: flip the switches</div>
    <div class="pg-switches">
      ${["A", "B"].map((k) => `
        <button class="switch" data-k="${k}" aria-pressed="false">
          <span class="switch-label">${k}</span><span class="switch-val">0</span>
        </button>`).join("")}
    </div>
    <div class="pg-gates"></div>`;
  const out = el.querySelector(".pg-gates");
  const draw = () => {
    out.innerHTML = GATES.map(([name, expr, f]) => {
      const y = f(state.A, state.B);
      return `<div class="gate-row ${y ? "on" : ""}">
        <span class="lamp" aria-hidden="true"></span>
        <strong>${name}</strong><code>${expr}</code><span class="gate-out">= ${y}</span>
      </div>`;
    }).join("");
  };
  el.querySelectorAll(".switch").forEach((btn) =>
    btn.addEventListener("click", () => {
      const k = btn.dataset.k;
      state[k] = 1 - state[k];
      btn.setAttribute("aria-pressed", String(!!state[k]));
      btn.querySelector(".switch-val").textContent = state[k];
      draw();
    }));
  draw();
}

// ---------- Bit flipper: 8 bits → decimal / hex / octal ----------
function bitsPlayground(el) {
  const bits = [0, 0, 0, 0, 0, 0, 0, 0];
  el.innerHTML = `
    <div class="pg-head">💡 Flip the bits: each light is worth double the one to its right</div>
    <div class="bits"></div>
    <div class="bits-out"></div>
    <p class="pg-hint">Challenge: make 13, then 100, then 255. What's the biggest number 8 bits can hold?</p>`;
  const row = el.querySelector(".bits");
  const out = el.querySelector(".bits-out");
  const draw = () => {
    row.innerHTML = bits.map((b, i) => {
      const w = 2 ** (7 - i);
      return `<button class="bit ${b ? "on" : ""}" data-i="${i}" aria-pressed="${!!b}" aria-label="bit worth ${w}">
        <span class="bit-val">${b}</span><span class="bit-w">${w}</span></button>`;
    }).join("");
    const n = bits.reduce((s, b, i) => s + b * 2 ** (7 - i), 0);
    const parts = bits.map((b, i) => (b ? 2 ** (7 - i) : null)).filter((x) => x !== null);
    out.innerHTML = `
      <div><span class="muted">Binary</span> <code>${bits.join("")}₂</code></div>
      <div><span class="muted">Decimal</span> <strong>${parts.length ? parts.join(" + ") + " = " : ""}${n}</strong></div>
      <div><span class="muted">Hex</span> <code>${n.toString(16).toUpperCase().padStart(2, "0")}₁₆</code>
        <span class="muted small">(${bits.slice(0, 4).join("")} | ${bits.slice(4).join("")})</span></div>
      <div><span class="muted">Octal</span> <code>${n.toString(8)}₈</code></div>`;
    row.querySelectorAll(".bit").forEach((btn) => btn.addEventListener("click", () => {
      bits[+btn.dataset.i] ^= 1;
      draw();
    }));
  };
  draw();
}

// ---------- Base converter that shows its working ----------
const DIGITS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/** Parses "17E.F6" in base b into exact parts: integer BigInt + fraction num/den. */
export function parseBase(src, base) {
  const s = src.trim().toUpperCase();
  if (!/^[0-9A-Z]*\.?[0-9A-Z]*$/.test(s) || s === "" || s === ".") throw new Error("Type a number, e.g. 1011.01 or 17E.F6");
  const [ip = "", fp = ""] = s.split(".");
  const B = BigInt(base);
  const digitVal = (ch) => {
    const v = DIGITS.indexOf(ch);
    if (v < 0 || v >= base) throw new Error(`"${ch}" isn't a valid digit in base ${base}. Base ${base} only uses ${DIGITS.slice(0, base).split("").join(", ")}.`);
    return BigInt(v);
  };
  let int = 0n;
  for (const ch of ip) int = int * B + digitVal(ch);
  let num = 0n, den = 1n;
  for (const ch of fp) { num = num * B + digitVal(ch); den *= B; }
  return { int, num, den, ip, fp };
}

function intToBase(n, base) {
  const B = BigInt(base);
  if (n === 0n) return { text: "0", steps: [] };
  const steps = [];
  let text = "";
  while (n > 0n) {
    const q = n / B, r = n % B;
    steps.push({ n, q, r });
    text = DIGITS[Number(r)] + text;
    n = q;
  }
  return { text, steps };
}

function fracToBase(num, den, base, max = 10) {
  const B = BigInt(base);
  const steps = [];
  let text = "";
  while (num !== 0n && steps.length < max) {
    const prod = num * B;
    const d = prod / den;
    steps.push({ num, den, prod, d });
    text += DIGITS[Number(d)];
    num = prod % den;
  }
  return { text, steps, exact: num === 0n };
}

const fracStr = (num, den) => {
  // exact decimal of a fraction, up to 10 places
  const r = fracToBase(num, den, 10, 10);
  return "0." + (r.text || "0") + (r.exact ? "" : "…");
};

export function convertBase(src, from, to) {
  const p = parseBase(src, from);
  const i = intToBase(p.int, to);
  const f = fracToBase(p.num, p.den, to, 12);
  return { parsed: p, text: i.text + (p.fp ? "." + (f.text || "0") + (f.exact ? "" : "…") : ""), intSteps: i.steps, fracSteps: f.steps, exact: f.exact };
}

function converterPlayground(el, initial) {
  const [initVal = "17E.F6", initFrom = "16", initTo = "2"] = (initial || "").split(/\s+/).filter(Boolean);
  const opts = (sel) => [2, 8, 10, 16].map((b) => `<option value="${b}" ${String(b) === sel ? "selected" : ""}>base ${b}${{ 2: " (binary)", 8: " (octal)", 10: " (decimal)", 16: " (hex)" }[b]}</option>`).join("");
  el.innerHTML = `
    <div class="pg-head">🔁 Base converter: shows every step of the working</div>
    <div class="conv-row">
      <input class="pg-input conv-val" value="${escapeHTML(initVal)}" spellcheck="false" autocomplete="off" aria-label="Number to convert">
      <label class="conv-sel">from <select class="conv-from">${opts(initFrom)}</select></label>
      <label class="conv-sel">to <select class="conv-to">${opts(initTo)}</select></label>
    </div>
    <div class="conv-out"></div>`;
  const $ = (s) => el.querySelector(s);
  const draw = () => {
    const from = +$(".conv-from").value, to = +$(".conv-to").value;
    try {
      const src = $(".conv-val").value;
      const r = convertBase(src, from, to);
      const { int, num, den, ip, fp } = r.parsed;
      const all = [2, 8, 10, 16].map((b) => `<div><span class="muted small">base ${b}</span><code>${escapeHTML(convertBase(src, from, b).text)}</code></div>`).join("");
      const sub = (n) => String(n).split("").map((c) => "₀₁₂₃₄₅₆₇₈₉"[c] || c).join("");
      const sup = (n) => String(n).split("").map((c) => ({ "-": "⁻" }[c] || "⁰¹²³⁴⁵⁶⁷⁸⁹"[c])).join("");

      // Step 1: expand to decimal (place values)
      const terms = [...ip].map((ch, k) => `${DIGITS.indexOf(ch)}×${from}${sup(ip.length - 1 - k)}`)
        .concat([...fp].map((ch, k) => `${DIGITS.indexOf(ch)}×${from}${sup(-(k + 1))}`));
      const decText = int.toString() + (fp ? fracStr(num, den).slice(1) : "");
      const step1 = from === 10 ? "" : `
        <p><strong>Step 1: to decimal.</strong> Multiply each digit by its place value and add:</p>
        <p class="conv-math">${terms.join(" + ")} = <strong>${decText}${sub(10)}</strong></p>`;

      // Step 2: decimal → target base
      let step2 = "";
      if (to !== 10) {
        const divRows = r.intSteps.map((s) => `<tr><td>${s.n} ÷ ${to}</td><td>= ${s.q}</td><td>remainder <strong>${DIGITS[Number(s.r)]}</strong></td></tr>`).join("");
        const mulRows = r.fracSteps.map((s) => {
          const val = fracStr(s.num, s.den);
          return `<tr><td>${val} × ${to}</td><td>= ${s.d}${fracStr(s.prod % s.den, s.den).slice(1)}</td><td>digit <strong>${DIGITS[Number(s.d)]}</strong></td></tr>`;
        }).join("");
        step2 = `
          <p><strong>Step ${from === 10 ? 1 : 2}: decimal → base ${to}.</strong></p>
          ${divRows ? `<p class="small">Whole part: divide by ${to} again and again. Read the remainders <strong>bottom to top</strong>.</p>
            <div class="table-wrap"><table class="tt conv-table"><tbody>${divRows}</tbody></table></div>` : ""}
          ${mulRows ? `<p class="small">Fraction part: multiply by ${to} again and again. Read the whole-number digits <strong>top to bottom</strong>.</p>
            <div class="table-wrap"><table class="tt conv-table"><tbody>${mulRows}</tbody></table></div>
            ${r.exact ? "" : `<p class="small muted">This fraction never ends in base ${to}, so we stopped after ${r.fracSteps.length} digits.</p>`}` : ""}`;
      }
      const shortcut = (from === 2 && (to === 8 || to === 16)) || (to === 2 && (from === 8 || from === 16))
        ? `<p class="notice">⚡ Shortcut: between base 2 and base ${from === 2 ? to : from}, just group the bits in ${(from === 2 ? to : from) === 8 ? "threes" : "fours"}. No decimal needed (see the lesson).</p>` : "";

      $(".conv-out").innerHTML = `
        <p class="conv-answer">${escapeHTML(src.trim().toUpperCase())}${sub(from)} = <strong>${escapeHTML(r.text)}${sub(to)}</strong></p>
        <div class="conv-all">${all}</div>
        ${shortcut}
        <details class="conv-steps" open><summary>Show the working</summary>${step1}${step2}</details>`;
    } catch (e) {
      $(".conv-out").innerHTML = `<p class="pg-error">${escapeHTML(e.message)}</p>`;
    }
  };
  el.querySelectorAll("input, select").forEach((x) => x.addEventListener("input", draw));
  draw();
}

// ---------- Logic minimiser (Quine-McCluskey + smallest cover) ----------
// minimize(n, ones, dontCares) → array of implicants {value, mask, cells}
//   mask bit = 1 means "this variable is eliminated" (a '-' in Q-M notation).
export function minimize(n, ones, dc = []) {
  const all = [...new Set([...ones, ...dc])];
  if (!ones.length) return [];
  const full = (1 << n) - 1;
  if (all.length === 1 << n) return [{ value: 0, mask: full, cells: range(1 << n) }];

  // 1. Find all prime implicants by repeatedly combining terms that differ in one bit.
  let current = all.map((m) => ({ value: m, mask: 0 }));
  const primes = new Map();
  while (current.length) {
    const used = new Set(), next = new Map();
    for (let i = 0; i < current.length; i++) {
      for (let j = i + 1; j < current.length; j++) {
        const a = current[i], b = current[j];
        if (a.mask !== b.mask) continue;
        const diff = a.value ^ b.value;
        if (diff && (diff & (diff - 1)) === 0) {
          const t = { value: a.value & ~diff, mask: a.mask | diff };
          next.set(`${t.value}|${t.mask}`, t);
          used.add(i); used.add(j);
        }
      }
    }
    current.forEach((t, i) => { if (!used.has(i)) primes.set(`${t.value}|${t.mask}`, t); });
    current = [...next.values()];
  }
  const covers = (t, m) => (m & ~t.mask) === t.value;
  const pis = [...primes.values()]
    .map((t) => ({ ...t, cells: all.filter((m) => covers(t, m)).sort((x, y) => x - y) }))
    .filter((t) => ones.some((m) => covers(t, m)));

  // 2. Essential prime implicants: the only cover for some 1.
  const chosen = new Set();
  for (const m of ones) {
    const c = pis.filter((t) => covers(t, m));
    if (c.length === 1) chosen.add(c[0]);
  }
  const left = ones.filter((m) => ![...chosen].some((t) => covers(t, m)));

  // 3. Cover what's left with the fewest terms (then fewest literals). Tries every combination.
  const rest = pis.filter((t) => !chosen.has(t));
  const literals = (t) => n - popcount(t.mask);
  let best = null;
  for (let k = 0; k <= rest.length && left.length && !best; k++) {
    for (const combo of combinations(rest, k)) {
      if (left.every((m) => combo.some((t) => covers(t, m)))) {
        const cost = combo.reduce((s, t) => s + literals(t), 0);
        if (!best || cost < best.cost) best = { combo, cost };
      }
    }
  }
  return [...chosen, ...(best ? best.combo : [])].sort((a, b) => popcount(b.mask) - popcount(a.mask) || a.value - b.value);
}

const range = (n) => [...Array(n).keys()];
const popcount = (x) => { let c = 0; while (x) { c += x & 1; x >>= 1; } return c; };
function* combinations(arr, k, start = 0, acc = []) {
  if (acc.length === k) { yield acc; return; }
  for (let i = start; i < arr.length; i++) yield* combinations(arr, k, i + 1, [...acc, arr[i]]);
}

const VARS = ["A", "B", "C", "D"];
/** Product term (for SOP), e.g. value=0b0101 mask=0b0001 over 4 vars → A'BC' */
export function productText(t, n, names = VARS) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const bit = 1 << (n - 1 - i);
    if (t.mask & bit) continue;
    s += names[i] + (t.value & bit ? "" : "'");
  }
  return s || "1";
}
/** Sum term (for POS) covering zeros: a 0-bit gives the plain variable. */
export function sumText(t, n) {
  const parts = [];
  for (let i = 0; i < n; i++) {
    const bit = 1 << (n - 1 - i);
    if (t.mask & bit) continue;
    parts.push(VARS[i] + (t.value & bit ? "'" : ""));
  }
  return parts.length ? `(${parts.join(" + ")})` : "0";
}

// ---------- Interactive K-map ----------
const GRAY = [0, 1, 3, 2];
const GROUP_COLOURS = ["#db2777", "#2563eb", "#059669", "#d97706", "#7c3aed", "#0891b2", "#dc2626", "#65a30d"];

function kmapPlayground(el, initial) {
  // init format: "<vars> <ones comma list> [d:<dont care list>]"   e.g. "4 1,3,4 d:0,2"
  const parts = (initial || "3").split(/\s+/).filter(Boolean);
  let n = Math.min(4, Math.max(2, +parts[0] || 3));
  const cells = new Array(16).fill(0); // 0, 1 or "X"
  const list = (s) => (s || "").split(",").filter(Boolean).map(Number);
  list(parts[1]).forEach((m) => (cells[m] = 1));
  list((parts.find((p) => p.startsWith("d:")) || "").slice(2)).forEach((m) => (cells[m] = "X"));
  let mode = "sop";

  el.innerHTML = `
    <div class="pg-head">🗺️ K-map solver: tap cells to set 0 → 1 → X (don't care)</div>
    <div class="km-controls">
      <div class="km-seg" role="group" aria-label="Number of variables">
        ${[2, 3, 4].map((k) => `<button data-n="${k}">${k} variables</button>`).join("")}
      </div>
      <div class="km-seg" role="group" aria-label="Grouping mode">
        <button data-mode="sop">Group 1s (SOP)</button><button data-mode="pos">Group 0s (POS)</button>
      </div>
      <button class="btn-link km-clear">Clear</button>
    </div>
    <div class="km-wrap"><table class="kmap"></table></div>
    <div class="km-out"></div>`;
  const table = el.querySelector(".kmap"), out = el.querySelector(".km-out");

  const layout = () => {
    if (n === 2) return { rowVars: "A", colVars: "B", rows: [0, 1], cols: [0, 1], bitsR: 1, bitsC: 1 };
    if (n === 3) return { rowVars: "A", colVars: "BC", rows: [0, 1], cols: GRAY, bitsR: 1, bitsC: 2 };
    return { rowVars: "AB", colVars: "CD", rows: GRAY, cols: GRAY, bitsR: 2, bitsC: 2 };
  };
  const bin = (v, w) => v.toString(2).padStart(w, "0");

  const draw = () => {
    el.querySelectorAll("[data-n]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.n === n)));
    el.querySelectorAll("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === mode)));
    const size = 1 << n;
    const ones = range(size).filter((m) => cells[m] === 1);
    const zeros = range(size).filter((m) => cells[m] === 0);
    const dcs = range(size).filter((m) => cells[m] === "X");
    const groups = mode === "sop" ? minimize(n, ones, dcs) : minimize(n, zeros, dcs);
    const inGroups = (m) => groups.map((g, i) => ((g.cells.includes(m)) ? i : -1)).filter((i) => i >= 0);

    const L = layout();
    table.innerHTML = `
      <thead><tr><th class="km-corner">${L.rowVars}<span>\\</span>${L.colVars}</th>
        ${L.cols.map((c) => `<th>${bin(c, L.bitsC)}</th>`).join("")}</tr></thead>
      <tbody>${L.rows.map((r) => `<tr><th>${bin(r, L.bitsR)}</th>${L.cols.map((c) => {
        const m = (r << L.bitsC) | c;
        const v = cells[m];
        const g = inGroups(m);
        return `<td><button class="km-cell v${v}" data-m="${m}" data-groups="${g.join(" ")}" aria-label="cell m${m}, value ${v}">
          <span class="km-val">${v}</span><span class="km-idx">m${m}</span>
          <span class="km-dots">${g.map((i) => `<i style="background:${GROUP_COLOURS[i % 8]}"></i>`).join("")}</span>
        </button></td>`;
      }).join("")}</tr>`).join("")}</tbody>`;

    const text = (g) => (mode === "sop" ? productText(g, n) : sumText(g, n));
    let answer;
    if (mode === "sop") answer = ones.length ? (groups.length ? groups.map(text).join(" + ") : "0") : "0";
    else answer = zeros.length ? groups.map(text).join("") : "1";
    if (mode === "sop" && groups.length === 1 && groups[0].mask === (1 << n) - 1) answer = "1";
    if (mode === "pos" && groups.length === 1 && groups[0].mask === (1 << n) - 1) answer = "0";

    out.innerHTML = `
      <p class="km-fn">F = Σm(${ones.join(", ") || "none"})${dcs.length ? ` + d(${dcs.join(", ")})` : ""}</p>
      <p class="km-answer">Simplest ${mode.toUpperCase()}: <strong>F = ${answer}</strong></p>
      ${groups.length ? `<ul class="km-groups">${groups.map((g, i) => `
        <li data-g="${i}"><i style="background:${GROUP_COLOURS[i % 8]}"></i>
          <strong>${text(g)}</strong> <span class="muted small">group of ${g.cells.length}: cells ${g.cells.map((c) => "m" + c).join(", ")}</span></li>`).join("")}</ul>
        <p class="pg-hint">Hover or tap a group to highlight its cells.</p>` : ""}`;

    table.querySelectorAll(".km-cell").forEach((b) => b.addEventListener("click", () => {
      const m = +b.dataset.m;
      cells[m] = cells[m] === 0 ? 1 : cells[m] === 1 ? "X" : 0;
      draw();
    }));
    out.querySelectorAll("[data-g]").forEach((li) => {
      const on = () => table.querySelectorAll(".km-cell").forEach((c) =>
        c.classList.toggle("km-hl", c.dataset.groups.split(" ").includes(li.dataset.g)));
      li.addEventListener("mouseenter", on);
      li.addEventListener("click", on);
      li.addEventListener("mouseleave", () => table.querySelectorAll(".km-hl").forEach((c) => c.classList.remove("km-hl")));
    });
  };

  el.querySelectorAll("[data-n]").forEach((b) => b.addEventListener("click", () => {
    n = +b.dataset.n;
    for (let m = 1 << n; m < 16; m++) cells[m] = 0;
    draw();
  }));
  el.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => { mode = b.dataset.mode; draw(); }));
  el.querySelector(".km-clear").addEventListener("click", () => { cells.fill(0); draw(); });
  draw();
}

// ---------- Quine-McCluskey, step by step (the exam layout) ----------
/** Returns every column of the tabulation, the prime implicants, the chart and the answer. */
export function qmSteps(n, ones, dc = []) {
  const all = [...new Set([...ones, ...dc])].sort((a, b) => a - b);
  const columns = [];
  const primes = new Map();
  let current = all.map((m) => ({ value: m, mask: 0, cells: [m] }));
  while (current.length) {
    const used = new Set(), next = new Map();
    for (let i = 0; i < current.length; i++) {
      for (let j = i + 1; j < current.length; j++) {
        const a = current[i], b = current[j];
        if (a.mask !== b.mask) continue;
        const diff = a.value ^ b.value;
        if (diff && (diff & (diff - 1)) === 0) {
          const key = `${a.value & ~diff}|${a.mask | diff}`;
          if (!next.has(key)) next.set(key, { value: a.value & ~diff, mask: a.mask | diff, cells: [...new Set([...a.cells, ...b.cells])].sort((x, y) => x - y) });
          used.add(i); used.add(j);
        }
      }
    }
    columns.push(current.map((t, i) => ({ ...t, used: used.has(i), ones: popcount(t.value) }))
      .sort((a, b) => a.ones - b.ones || a.cells[0] - b.cells[0]));
    current.forEach((t, i) => { if (!used.has(i)) primes.set(`${t.value}|${t.mask}`, t); });
    current = [...next.values()];
  }
  const covers = (t, m) => (m & ~t.mask) === t.value;
  const pis = [...primes.values()].filter((t) => ones.some((m) => covers(t, m)));
  const essential = new Set();
  const onlyCover = {};
  for (const m of ones) {
    const c = pis.filter((t) => covers(t, m));
    if (c.length === 1) { essential.add(c[0]); onlyCover[m] = true; }
  }
  const answer = minimize(n, ones, dc);
  return { columns, pis, essential, onlyCover, answer, covers };
}

const pattern = (t, n) => range(n).map((i) => { const bit = 1 << (n - 1 - i); return t.mask & bit ? "–" : t.value & bit ? "1" : "0"; }).join("");

function qmPlayground(el, initial) {
  // init: "<vars e.g. ABCD or XYZW> <ones list> [d:<dont cares>]"
  const parts = (initial || "ABCD 0,1,3,7,8,9,11,15").split(/\s+/).filter(Boolean);
  let names = parts[0];
  let onesText = parts[1] || "";
  let dcText = (parts.find((p) => p.startsWith("d:")) || "").slice(2);
  el.innerHTML = `
    <div class="pg-head">📋 Quine-McCluskey tabulator: every step, laid out like your exam answer</div>
    <div class="qm-inputs">
      <label>Variables <input class="pg-input qm-vars" value="${escapeHTML(names)}" maxlength="6" spellcheck="false"></label>
      <label>Minterms Σm <input class="pg-input qm-ones" value="${escapeHTML(onesText)}" spellcheck="false" inputmode="numeric"></label>
      <label>Don't cares d <input class="pg-input qm-dc" value="${escapeHTML(dcText)}" spellcheck="false" inputmode="numeric" placeholder="optional"></label>
    </div>
    <div class="qm-out"></div>`;
  const $ = (s) => el.querySelector(s);
  const parse = (s) => s.split(/[\s,]+/).filter(Boolean).map((x) => { if (!/^\d+$/.test(x)) throw new Error(`"${x}" isn't a minterm number.`); return +x; });

  const draw = () => {
    const out = $(".qm-out");
    try {
      names = $(".qm-vars").value.toUpperCase().replace(/[^A-Z]/g, "");
      const n = names.length;
      if (n < 2 || n > 6) throw new Error("Use 2 to 6 variable letters, e.g. ABCD or XYZW.");
      const ones = [...new Set(parse($(".qm-ones").value))].sort((a, b) => a - b);
      const dcs = [...new Set(parse($(".qm-dc").value))].filter((m) => !ones.includes(m));
      const max = (1 << n) - 1;
      const bad = [...ones, ...dcs].find((m) => m > max);
      if (bad !== undefined) throw new Error(`m${bad} doesn't exist with ${n} variables (highest is m${max}).`);
      if (!ones.length) throw new Error("Enter at least one minterm.");
      const vars = names.split("");
      const term = (t) => productText(t, n, vars);
      const r = qmSteps(n, ones, dcs);
      const sizeName = ["single minterms", "pairs", "groups of 4", "groups of 8", "groups of 16", "groups of 32"];

      const colsHtml = r.columns.map((col, ci) => {
        let lastGroup = -1;
        return `<div class="qm-col">
          <h4>${ci === 0 ? "Step 1: group minterms by number of 1s" : `Steps 2–4: combine into ${sizeName[ci]}`}</h4>
          <div class="table-wrap"><table class="tt qm-table">
            <thead><tr><th>Group<br><span class="small">(no. of 1s)</span></th><th>Minterms</th><th>${vars.join(" ")}</th><th></th></tr></thead>
            <tbody>${col.map((t) => {
              const newGroup = t.ones !== lastGroup; lastGroup = t.ones;
              const isPI = !t.used;
              return `<tr class="${newGroup ? "qm-gstart" : ""} ${isPI ? "qm-pi" : ""}">
                <td>${newGroup ? t.ones : ""}</td>
                <td>${t.cells.map((c) => (dcs.includes(c) ? `<span class="muted">d${c}</span>` : "m" + c)).join(", ")}</td>
                <td class="qm-pat">${pattern(t, n).split("").join(" ")}</td>
                <td>${t.used ? "✓" : `<span class="qm-tag">PI: ${term(t)}</span>`}</td></tr>`;
            }).join("")}</tbody>
          </table></div></div>`;
      }).join("");

      const chart = `
        <div class="qm-col">
          <h4>Steps 5–7: prime implicant chart</h4>
          <p class="small muted">✕ = this prime implicant covers that minterm. A <strong>circled</strong> ✕ is the only cover for its column, so that row is <strong>essential (★)</strong>.</p>
          <div class="table-wrap"><table class="tt qm-chart">
            <thead><tr><th>Prime implicant</th>${ones.map((m) => `<th>${m}</th>`).join("")}</tr></thead>
            <tbody>${r.pis.map((t) => `<tr class="${r.essential.has(t) ? "qm-ess" : ""}">
              <td class="qm-term">${r.essential.has(t) ? "★ " : ""}${term(t)} <span class="muted small">(${t.cells.filter((c) => ones.includes(c)).join(",")})</span></td>
              ${ones.map((m) => `<td>${r.covers(t, m) ? (r.onlyCover[m] ? '<span class="qm-only">✕</span>' : "✕") : ""}</td>`).join("")}
            </tr>`).join("")}</tbody>
          </table></div>
        </div>`;

      const ess = r.pis.filter((t) => r.essential.has(t));
      const covered = new Set(ess.flatMap((t) => t.cells));
      const leftover = ones.filter((m) => !covered.has(m));
      const extra = r.answer.filter((t) => !ess.some((e) => e.value === t.value && e.mask === t.mask));
      const answerText = r.answer.length === 1 && r.answer[0].mask === max ? "1" : r.answer.map(term).join(" + ");
      out.innerHTML = colsHtml + chart + `
        <div class="qm-col">
          <h4>Step 8: write the answer</h4>
          <p>Essential prime implicants: <strong>${ess.map(term).join(", ") || "none"}</strong>.</p>
          ${leftover.length ? `<p>Still uncovered: ${leftover.map((m) => "m" + m).join(", ")}. Cover them with the fewest extra prime implicants: <strong>${extra.map(term).join(", ")}</strong>.</p>`
            : `<p>The essential prime implicants already cover every minterm. Any other prime implicant is <strong>redundant</strong>.</p>`}
          <p class="km-answer">F(${vars.join(", ")}) = <strong>${answerText}</strong></p>
        </div>`;
    } catch (e) {
      out.innerHTML = `<p class="pg-error">${escapeHTML(e.message)}</p>`;
    }
  };
  el.querySelectorAll("input").forEach((i) => i.addEventListener("input", draw));
  draw();
}

// ---------- Small helper: a row of toggle bits ----------
function bitButtons(values, labels, cls = "") {
  return values.map((v, i) => `<button class="bit ${v ? "on" : ""} ${cls}" data-i="${i}" aria-pressed="${!!v}">
    <span class="bit-val">${v}</span><span class="bit-w">${labels[i]}</span></button>`).join("");
}

// ---------- 4-bit ripple-carry adder ----------
/** Adds two 4-bit numbers bit by bit like a chain of full adders. */
export function rippleAdd(a, b, cin = 0) {
  const stages = [];
  let c = cin;
  for (let i = 0; i < 4; i++) {
    const x = (a >> i) & 1, y = (b >> i) & 1;
    const s = x ^ y ^ c;
    const cout = (x & y) | (c & (x ^ y));
    stages.push({ x, y, cin: c, s, cout });
    c = cout;
  }
  return { stages, sum: stages.reduce((v, st, i) => v | (st.s << i), 0), carry: c };
}

function adderPlayground(el) {
  const A = [0, 1, 0, 1], B = [0, 0, 1, 1]; // MSB first: A = 0101 (5), B = 0011 (3)
  el.innerHTML = `
    <div class="pg-head">➕ 4-bit ripple-carry adder: tap the bits of A and B</div>
    <div class="add-row"><span class="add-lbl">A</span><div class="bits bits4 add-a"></div></div>
    <div class="add-row"><span class="add-lbl">B</span><div class="bits bits4 add-b"></div></div>
    <div class="add-stages"></div>
    <div class="bits-out add-out"></div>`;
  const draw = () => {
    const a = parseInt(A.join(""), 2), b = parseInt(B.join(""), 2);
    const r = rippleAdd(a, b);
    el.querySelector(".add-a").innerHTML = bitButtons(A, ["8", "4", "2", "1"]);
    el.querySelector(".add-b").innerHTML = bitButtons(B, ["8", "4", "2", "1"]);
    el.querySelector(".add-stages").innerHTML = [3, 2, 1, 0].map((i) => {
      const s = r.stages[i];
      return `<div class="fa"><div class="fa-name">FA${i}</div>
        <div class="small">${s.x} + ${s.y} + carry ${s.cin}</div>
        <div class="fa-res">S = <strong>${s.s}</strong> · C<sub>out</sub> = <strong class="${s.cout ? "fa-carry" : ""}">${s.cout}</strong></div></div>`;
    }).join("");
    const total = a + b;
    el.querySelector(".add-out").innerHTML = `
      <div><span class="muted">A + B</span> <strong>${a} + ${b} = ${total}</strong></div>
      <div><span class="muted">Binary</span> <code>${A.join("")} + ${B.join("")} = ${r.carry ? "1" : ""}${r.sum.toString(2).padStart(4, "0")}</code></div>
      ${r.carry ? `<div class="small" style="color:var(--bad)">The final carry is 1: the answer needs 5 bits. In a 4-bit register this is an <strong>unsigned overflow</strong>.</div>` : ""}`;
    el.querySelectorAll(".add-a .bit").forEach((btn) => btn.addEventListener("click", () => { A[+btn.dataset.i] ^= 1; draw(); }));
    el.querySelectorAll(".add-b .bit").forEach((btn) => btn.addEventListener("click", () => { B[+btn.dataset.i] ^= 1; draw(); }));
  };
  draw();
}

// ---------- 4-to-1 multiplexer + 2-to-4 decoder ----------
function muxPlayground(el) {
  const I = [1, 0, 1, 0]; // data inputs I0..I3
  const S = [0, 0];       // S1, S0
  el.innerHTML = `
    <div class="pg-head">🔀 4-to-1 multiplexer: the select lines pick which input reaches the output</div>
    <div class="add-row"><span class="add-lbl">Data</span><div class="bits bits4 mux-i"></div></div>
    <div class="add-row"><span class="add-lbl">Select</span><div class="bits bits2 mux-s"></div></div>
    <div class="mux-out"></div>`;
  const draw = () => {
    const sel = S[0] * 2 + S[1];
    el.querySelector(".mux-i").innerHTML = bitButtons(I, ["I0", "I1", "I2", "I3"]);
    el.querySelector(".mux-s").innerHTML = bitButtons(S, ["S1", "S0"]);
    el.querySelector(".mux-out").innerHTML = `
      <div class="mux-dec">${[0, 1, 2, 3].map((k) => `<span class="dec-line ${k === sel ? "on" : ""}">D${k} = ${k === sel ? 1 : 0}</span>`).join("")}</div>
      <p class="small muted">Inside, a <strong>2-to-4 decoder</strong> turns S1 S0 = ${S.join("")} into exactly one active line (D${sel}). That line "opens the gate" for I${sel}.</p>
      <p class="km-answer">Y = I${sel} = <strong>${I[sel]}</strong></p>`;
    el.querySelectorAll(".mux-i .bit").forEach((btn) => btn.addEventListener("click", () => { I[+btn.dataset.i] ^= 1; draw(); }));
    el.querySelectorAll(".mux-s .bit").forEach((btn) => btn.addEventListener("click", () => { S[+btn.dataset.i] ^= 1; draw(); }));
  };
  draw();
}

// ---------- JK flip-flop with a clock button ----------
function jkPlayground(el) {
  const st = { J: 0, K: 0, Q: 0, history: [] };
  el.innerHTML = `
    <div class="pg-head">⏱️ JK flip-flop: set J and K, then send a clock pulse</div>
    <div class="add-row"><span class="add-lbl">Inputs</span><div class="bits bits2 jk-in"></div>
      <button class="btn btn-primary jk-clk">▲ Clock pulse</button></div>
    <div class="jk-state"></div>
    <div class="table-wrap"><table class="tt jk-hist"></table></div>`;
  const action = (J, K) => (J && K ? "toggle" : J ? "set (Q = 1)" : K ? "reset (Q = 0)" : "hold (no change)");
  const draw = () => {
    el.querySelector(".jk-in").innerHTML = bitButtons([st.J, st.K], ["J", "K"]);
    el.querySelector(".jk-state").innerHTML = `
      <p>Q = <strong class="jk-q ${st.Q ? "on" : ""}">${st.Q}</strong> &nbsp; Q' = ${1 - st.Q}</p>
      <p class="small muted">With J = ${st.J}, K = ${st.K} the next clock edge will <strong>${action(st.J, st.K)}</strong>.</p>`;
    el.querySelector(".jk-hist").innerHTML = st.history.length
      ? `<thead><tr><th>Pulse</th><th>J</th><th>K</th><th>Q before</th><th>Q after</th><th>Action</th></tr></thead><tbody>${st.history.slice(-8).map((h) => `<tr><td>${h.n}</td><td>${h.J}</td><td>${h.K}</td><td>${h.q0}</td><td><strong>${h.q1}</strong></td><td class="small">${h.act}</td></tr>`).join("")}</tbody>`
      : "";
    el.querySelectorAll(".jk-in .bit").forEach((btn) => btn.addEventListener("click", () => { if (+btn.dataset.i === 0) st.J ^= 1; else st.K ^= 1; draw(); }));
  };
  el.querySelector(".jk-clk").addEventListener("click", () => {
    const q0 = st.Q;
    st.Q = st.J && st.K ? 1 - q0 : st.J ? 1 : st.K ? 0 : q0;
    st.history.push({ n: st.history.length + 1, J: st.J, K: st.K, q0, q1: st.Q, act: action(st.J, st.K) });
    draw();
  });
  draw();
}

// ---------- The exam's sequence generator: 00, 01, 00, 10, 00, 11 ----------
/** One clock tick of the designed circuit. Returns the next state (Q2 Q1 Q0) of the mod-6 counter. */
export function seqNext(q) {
  const Q2 = (q >> 2) & 1, Q1 = (q >> 1) & 1, Q0 = q & 1;
  const D2 = (Q1 & Q0) | (Q2 & (1 - Q0));
  const D1 = ((1 - Q2) & (1 - Q1) & Q0) | (Q1 & (1 - Q0));
  const D0 = 1 - Q0;
  return (D2 << 2) | (D1 << 1) | D0;
}
/** Output logic: Y1 = Q2Q0 + Q1Q0, Y0 = Q1'Q0 */
export function seqOut(q) {
  const Q2 = (q >> 2) & 1, Q1 = (q >> 1) & 1, Q0 = q & 1;
  return { Y1: (Q2 & Q0) | (Q1 & Q0), Y0: (1 - Q1) & Q0 };
}

function seqgenPlayground(el) {
  let q = 0, ticks = 0;
  const log = [];
  el.innerHTML = `
    <div class="pg-head">🔁 The exam circuit: a mod-6 counter + output logic</div>
    <div class="row"><button class="btn btn-primary sg-clk">▲ Clock</button><button class="btn sg-clr">Clear</button></div>
    <div class="sg-now"></div>
    <div class="table-wrap"><table class="tt sg-log"></table></div>`;
  const draw = () => {
    const o = seqOut(q);
    el.querySelector(".sg-now").innerHTML = `
      <p>State Q2 Q1 Q0 = <code>${q.toString(2).padStart(3, "0")}</code> (count ${q}) → Output Y1 Y0 = <strong class="sg-out">${o.Y1}${o.Y0}</strong></p>`;
    el.querySelector(".sg-log").innerHTML = log.length
      ? `<thead><tr><th>Clock</th><th>State</th><th>Output</th></tr></thead><tbody>${log.slice(-12).map((r) => `<tr><td>${r.t}</td><td>${r.s}</td><td><strong>${r.o}</strong></td></tr>`).join("")}</tbody>`
      : "";
  };
  el.querySelector(".sg-clk").addEventListener("click", () => {
    q = seqNext(q); ticks++;
    const o = seqOut(q);
    log.push({ t: ticks, s: q.toString(2).padStart(3, "0"), o: `${o.Y1}${o.Y0}` });
    draw();
  });
  el.querySelector(".sg-clr").addEventListener("click", () => { q = 0; ticks = 0; log.length = 0; draw(); });
  draw();
}

// ---------- 2. Truth table generator ----------
function truthTablePlayground(el, initial) {
  el.innerHTML = `
    <div class="pg-head">🧮 Truth table machine — type any Boolean expression</div>
    <div class="pg-row">
      <input class="pg-input" type="text" spellcheck="false" autocomplete="off"
        value="${escapeHTML(initial || "A'B + AB'")}" aria-label="Boolean expression">
    </div>
    <p class="pg-hint">Use letters for variables, <code>+</code> for OR, <code>·</code> <code>*</code> or nothing for AND,
      <code>'</code> for NOT, <code>^</code> for XOR, and brackets. Example: <code>(A + B')C</code></p>
    <div class="pg-result"></div>`;
  const input = el.querySelector(".pg-input");
  const result = el.querySelector(".pg-result");
  const draw = () => {
    try {
      const { vars, rows } = truthTable(input.value);
      const minterms = rows.filter((r) => r.y).map((r) => r.index);
      let simplest = "";
      if (vars.length >= 1 && vars.length <= 4) {
        const g = minimize(vars.length, minterms);
        const full = (1 << vars.length) - 1;
        const s = !minterms.length ? "0" : g.length === 1 && g[0].mask === full ? "1" : g.map((t) => productText(t, vars.length, vars)).join(" + ");
        simplest = `<p class="pg-summary">Simplest SOP: <strong>F = ${s}</strong></p>`;
      }
      result.innerHTML = `
        <div class="table-wrap"><table class="tt">
          <thead><tr><th>#</th>${vars.map((v) => `<th>${v}</th>`).join("")}<th class="tt-f">F</th></tr></thead>
          <tbody>${rows.map((r) => `<tr class="${r.y ? "tt-one" : ""}"><td class="muted">${r.index}</td>${r.bits.map((b) => `<td>${b}</td>`).join("")}<td class="tt-f">${r.y}</td></tr>`).join("")}</tbody>
        </table></div>
        <p class="pg-summary">F = 1 on rows: <strong>Σm(${minterms.join(", ") || "none"})</strong></p>
        <p class="pg-summary">F = 0 on rows: <strong>ΠM(${rows.filter((r) => !r.y).map((r) => r.index).join(", ") || "none"})</strong></p>
        ${simplest}`;
    } catch (e) {
      result.innerHTML = `<p class="pg-error">${escapeHTML(e.message)}</p>`;
    }
  };
  input.addEventListener("input", draw);
  draw();
}

// Parser: expr := term (('+'|'^') term)* ; term := factor factor* ; factor := primary "'"*
export function truthTable(src) {
  const tokens = tokenize(src);
  if (!tokens.length) throw new Error("Type an expression.");
  let pos = 0;
  const peek = () => tokens[pos];
  const take = () => tokens[pos++];

  function expr() {
    let node = term();
    while (peek() === "+" || peek() === "^") {
      const op = take();
      const right = term();
      const left = node;
      node = op === "+" ? (env) => left(env) | right(env) : (env) => left(env) ^ right(env);
    }
    return node;
  }
  function term() {
    let node = factor();
    while (peek() && peek() !== "+" && peek() !== "^" && peek() !== ")") {
      if (peek() === "·") take();
      const right = factor();
      const left = node;
      node = (env) => left(env) & right(env);
    }
    return node;
  }
  function factor() {
    let node = primary();
    while (peek() === "'") {
      take();
      const inner = node;
      node = (env) => 1 - inner(env);
    }
    return node;
  }
  function primary() {
    const t = take();
    if (t === undefined) throw new Error("The expression ends too early.");
    if (t === "(") {
      const node = expr();
      if (take() !== ")") throw new Error("A bracket ( is never closed.");
      return node;
    }
    if (t === "0" || t === "1") { const v = +t; return () => v; }
    if (/^[A-Z]$/.test(t)) return (env) => env[t];
    throw new Error(`Didn't expect "${t}" here.`);
  }

  const f = expr();
  if (pos < tokens.length) throw new Error(`Didn't expect "${tokens[pos]}" here.`);

  const vars = [...new Set(tokens.filter((t) => /^[A-Z]$/.test(t)))].sort();
  if (vars.length > 6) throw new Error("Use at most 6 variables.");
  const rows = [];
  for (let i = 0; i < 1 << vars.length; i++) {
    const bits = vars.map((_, j) => (i >> (vars.length - 1 - j)) & 1);
    const env = Object.fromEntries(vars.map((v, j) => [v, bits[j]]));
    rows.push({ index: i, bits, y: f(env) });
  }
  return { vars, rows };
}

function tokenize(src) {
  const out = [];
  for (const ch of src.replace(/\s+/g, "")) {
    if (/[a-zA-Z]/.test(ch)) out.push(ch.toUpperCase());
    else if ("*.·•∧".includes(ch)) out.push("·");
    else if ("+|∨".includes(ch)) out.push("+");
    else if ("^⊕".includes(ch)) out.push("^");
    else if ("'’′".includes(ch)) out.push("'");
    else if ("()01".includes(ch)) out.push(ch);
    else throw new Error(`"${ch}" isn't allowed. Use letters, + · ' ^ ( ) 0 1.`);
  }
  return out;
}
