// ============================================================
//  CALCULUS PLAYGROUNDS
//    :::playground graph            (init: expr ; xmin ; xmax ; tangent)
//    x^2 - 3 ; -3 ; 3 ; tangent
//    :::
//    :::playground limit            (init: expr ; a)
//    (x^2 - 1)/(x - 1) ; 1
//    :::
//  Expressions: + - * / ^, implicit multiplication (2x, 3sin(x)),
//  sin cos tan sec csc cot asin acos atan sqrt ln log exp abs, pi, e.
//  The variable can be written x or t.
// ============================================================
import { escapeHTML } from "./content.js";

// ---------- Expression parser → JavaScript function ----------
const FUNCS = {
  sin: Math.sin, cos: Math.cos, tan: Math.tan,
  sec: (v) => 1 / Math.cos(v), csc: (v) => 1 / Math.sin(v), cot: (v) => 1 / Math.tan(v),
  asin: Math.asin, acos: Math.acos, atan: Math.atan,
  sqrt: Math.sqrt, ln: Math.log, log: Math.log10, exp: Math.exp, abs: Math.abs,
};
const NAMES = Object.keys(FUNCS).sort((a, b) => b.length - a.length);

function tokenize(src) {
  const s = src.replace(/\s+/g, "").replace(/·|×/g, "*").replace(/−/g, "-").replace(/π/g, "pi").replace(/θ/g, "x");
  const out = [];
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (/[0-9.]/.test(ch)) {
      const m = s.slice(i).match(/^\d*\.?\d+(e[+-]?\d+)?|^\d+\.?/i);
      out.push({ t: "num", v: parseFloat(m[0]) }); i += m[0].length; continue;
    }
    if ("+-*/^()".includes(ch)) { out.push({ t: ch }); i++; continue; }
    if (/[a-z]/i.test(ch)) {
      const rest = s.slice(i).toLowerCase();
      const fn = NAMES.find((n) => rest.startsWith(n));
      if (fn) { out.push({ t: "fn", v: fn }); i += fn.length; continue; }
      if (rest.startsWith("pi")) { out.push({ t: "num", v: Math.PI }); i += 2; continue; }
      if (rest[0] === "e") { out.push({ t: "num", v: Math.E }); i++; continue; }
      if (rest[0] === "x" || rest[0] === "t") { out.push({ t: "var" }); i++; continue; }
      throw new Error(`Unknown name starting at "${s.slice(i, i + 4)}". Use x for the variable.`);
    }
    throw new Error(`"${ch}" isn't allowed.`);
  }
  return out;
}

export function compile(src) {
  const toks = tokenize(src);
  if (!toks.length) throw new Error("Type a function of x.");
  let p = 0;
  const peek = () => toks[p], take = () => toks[p++];
  const startsPrimary = (t) => t && (t.t === "num" || t.t === "var" || t.t === "fn" || t.t === "(");

  function expr() {
    let left = term();
    while (peek() && (peek().t === "+" || peek().t === "-")) {
      const op = take().t, a = left, b = term();
      left = op === "+" ? (x) => a(x) + b(x) : (x) => a(x) - b(x);
    }
    return left;
  }
  function term() {
    let left = unary();
    for (;;) {
      const t = peek();
      if (t && (t.t === "*" || t.t === "/")) {
        take(); const a = left, b = unary();
        left = t.t === "*" ? (x) => a(x) * b(x) : (x) => a(x) / b(x);
      } else if (startsPrimary(t)) { // implicit multiplication: 2x, x(x+1), 3sin(x)
        const a = left, b = power();
        left = (x) => a(x) * b(x);
      } else return left;
    }
  }
  function unary() {
    if (peek() && peek().t === "-") { take(); const a = unary(); return (x) => -a(x); }
    if (peek() && peek().t === "+") { take(); return unary(); }
    return power();
  }
  function power() {
    const base = primary();
    if (peek() && peek().t === "^") { take(); const ex = unary(); return (x) => Math.pow(base(x), ex(x)); }
    return base;
  }
  function primary() {
    const t = take();
    if (!t) throw new Error("The expression ends too early.");
    if (t.t === "num") { const v = t.v; return () => v; }
    if (t.t === "var") return (x) => x;
    if (t.t === "(") { const e = expr(); if (!take() || toks[p - 1].t !== ")") throw new Error("A bracket ( is never closed."); return e; }
    if (t.t === "fn") {
      const f = FUNCS[t.v];
      // allow sin x, sin(x), sin^2(x)
      if (peek() && peek().t === "^") { take(); const ex = unary(); const arg = power(); return (x) => Math.pow(f(arg(x)), ex(x)); }
      const arg = power();
      return (x) => f(arg(x));
    }
    throw new Error(`Didn't expect "${t.t}" here.`);
  }
  const fn = expr();
  if (p < toks.length) throw new Error(`Didn't expect "${toks[p].t === "num" ? toks[p].v : toks[p].t}" here.`);
  return fn;
}

/** Numerical derivative (central difference). */
export const derivative = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);

const fmt = (v) => {
  if (!Number.isFinite(v)) return Number.isNaN(v) ? "undefined" : v > 0 ? "∞" : "−∞";
  if (Math.abs(v) >= 1e6 || (Math.abs(v) < 1e-4 && v !== 0)) return v.toExponential(3);
  return String(+v.toFixed(5));
};

// ---------- SVG plotting ----------
function plotSVG({ curves, xmin, xmax, points = [], lines = [], w = 640, h = 360 }) {
  const N = 600;
  const samples = curves.map((c) => {
    const pts = [];
    for (let i = 0; i <= N; i++) { const x = xmin + (i / N) * (xmax - xmin); let y; try { y = c.f(x); } catch { y = NaN; } pts.push([x, y]); }
    return pts;
  });
  // y-range from the finite values of the first curve (ignore huge spikes)
  const ys = samples[0].map((q) => q[1]).filter(Number.isFinite).sort((a, b) => a - b);
  let ymin = ys.length ? ys[Math.floor(ys.length * 0.03)] : -1, ymax = ys.length ? ys[Math.ceil(ys.length * 0.97) - 1] : 1;
  points.forEach((q) => { if (Number.isFinite(q.y)) { ymin = Math.min(ymin, q.y); ymax = Math.max(ymax, q.y); } });
  if (ymin > 0) ymin = Math.min(0, ymin); if (ymax < 0) ymax = Math.max(0, ymax);
  if (ymax - ymin < 1e-9) { ymin -= 1; ymax += 1; }
  const pad = (ymax - ymin) * 0.12; ymin -= pad; ymax += pad;
  const X = (x) => ((x - xmin) / (xmax - xmin)) * w, Y = (y) => h - ((y - ymin) / (ymax - ymin)) * h;

  const grid = [];
  const step = (r) => { const raw = r / 8, mag = 10 ** Math.floor(Math.log10(raw)); return [1, 2, 5, 10].map((k) => k * mag).find((s) => s >= raw); };
  const sx = step(xmax - xmin), sy = step(ymax - ymin);
  for (let gx = Math.ceil(xmin / sx) * sx; gx <= xmax; gx += sx) grid.push(`<line x1="${X(gx)}" y1="0" x2="${X(gx)}" y2="${h}" class="g"/><text x="${X(gx) + 3}" y="${Math.min(h - 4, Math.max(12, Y(0) + 14))}" class="gl">${+gx.toFixed(6)}</text>`);
  for (let gy = Math.ceil(ymin / sy) * sy; gy <= ymax; gy += sy) grid.push(`<line x1="0" y1="${Y(gy)}" x2="${w}" y2="${Y(gy)}" class="g"/><text x="${Math.min(w - 30, Math.max(3, X(0) + 4))}" y="${Y(gy) - 3}" class="gl">${+gy.toFixed(6)}</text>`);

  const paths = samples.map((pts, ci) => {
    let d = "", pen = false;
    pts.forEach(([x, y], i) => {
      const ok = Number.isFinite(y) && y > ymin - (ymax - ymin) && y < ymax + (ymax - ymin);
      const jump = i > 0 && Number.isFinite(pts[i - 1][1]) && Math.abs(Y(y) - Y(pts[i - 1][1])) > h * 0.9;
      if (!ok || jump) { pen = false; return; }
      d += `${pen ? "L" : "M"}${X(x).toFixed(1)},${Y(y).toFixed(1)}`; pen = true;
    });
    return `<path d="${d}" class="c" style="stroke:${curves[ci].color}${curves[ci].dash ? ";stroke-dasharray:6 5" : ""}"/>`;
  }).join("");
  const lineEls = lines.map((l) => `<line x1="${X(l.x1)}" y1="${Y(l.y1)}" x2="${X(l.x2)}" y2="${Y(l.y2)}" style="stroke:${l.color};stroke-width:2.5"/>`).join("");
  const pointEls = points.map((q) => `<circle cx="${X(q.x)}" cy="${Y(q.y)}" r="6" style="fill:${q.hollow ? "var(--surface)" : q.color};stroke:${q.color};stroke-width:2.5"/>`).join("");
  return `<svg class="plot" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-label="graph">
    ${grid.join("")}
    <line x1="0" y1="${Y(0)}" x2="${w}" y2="${Y(0)}" class="ax"/><line x1="${X(0)}" y1="0" x2="${X(0)}" y2="${h}" class="ax"/>
    ${paths}${lineEls}${pointEls}</svg>`;
}

// ---------- Grapher with optional tangent line ----------
export function graphPlayground(el, initial) {
  const [e0 = "x^2", a0 = "-3", b0 = "3", opt = ""] = (initial || "").split(";").map((s) => s.trim());
  const withTangent = /tangent/.test(opt);
  el.innerHTML = `
    <div class="pg-head">📈 Function grapher${withTangent ? ": drag the slider to move the tangent line" : ""}</div>
    <div class="conv-row">
      <label class="gr-lbl">f(x) = <input class="pg-input gr-expr" value="${escapeHTML(e0)}" spellcheck="false" autocomplete="off"></label>
      <label class="conv-sel">from <input class="pg-input gr-min" value="${a0}" size="4"></label>
      <label class="conv-sel">to <input class="pg-input gr-max" value="${b0}" size="4"></label>
    </div>
    <label class="gr-check"><input type="checkbox" class="gr-deriv"> also draw f′(x), the slope at every point</label>
    ${withTangent ? `<label class="gr-slider">x = <strong class="gr-xv"></strong><input type="range" class="gr-x" min="0" max="1000" value="650"></label>` : ""}
    <div class="gr-plot"></div><div class="gr-info small"></div>`;
  const $ = (s) => el.querySelector(s);
  const draw = () => {
    try {
      const f = compile($(".gr-expr").value);
      const xmin = parseFloat($(".gr-min").value), xmax = parseFloat($(".gr-max").value);
      if (!(xmax > xmin)) throw new Error("'to' must be bigger than 'from'.");
      const curves = [{ f, color: "var(--primary)" }];
      if ($(".gr-deriv").checked) curves.push({ f: (x) => derivative(f, x), color: "#db2777", dash: true });
      const opts = { curves, xmin, xmax };
      let info = $(".gr-deriv").checked ? `<span style="color:#db2777">Dashed pink = f′(x).</span> Where f′ is above the x-axis, f is going up; where it's below, f is going down. ` : "";
      if (withTangent) {
        const x0 = xmin + (+$(".gr-x").value / 1000) * (xmax - xmin), y0 = f(x0), m = derivative(f, x0);
        $(".gr-xv").textContent = fmt(x0);
        const span = (xmax - xmin) * 0.25;
        opts.lines = Number.isFinite(m) && Number.isFinite(y0) ? [{ x1: x0 - span, y1: y0 - m * span, x2: x0 + span, y2: y0 + m * span, color: "#059669" }] : [];
        opts.points = [{ x: x0, y: y0, color: "#059669" }];
        info += `At x = <strong>${fmt(x0)}</strong>: f(x) = <strong>${fmt(y0)}</strong>, slope of the tangent f′(x) ≈ <strong style="color:#059669">${fmt(m)}</strong>${Math.abs(m) < 0.02 ? " → flat: a possible maximum or minimum!" : ""}`;
      }
      $(".gr-plot").innerHTML = plotSVG(opts);
      $(".gr-info").innerHTML = info;
    } catch (e) {
      $(".gr-plot").innerHTML = `<p class="pg-error">${escapeHTML(e.message)}</p>`;
    }
  };
  el.querySelectorAll("input").forEach((i) => i.addEventListener("input", draw));
  draw();
}

// ---------- Limit explorer ----------
export function limitPlayground(el, initial) {
  const [e0 = "(x^2-1)/(x-1)", a0 = "1"] = (initial || "").split(";").map((s) => s.trim());
  el.innerHTML = `
    <div class="pg-head">🔍 Limit explorer: watch f(x) as x gets closer and closer to a</div>
    <div class="conv-row">
      <label class="gr-lbl">f(x) = <input class="pg-input lim-expr" value="${escapeHTML(e0)}" spellcheck="false" autocomplete="off"></label>
      <label class="conv-sel">a = <input class="pg-input lim-a" value="${escapeHTML(a0)}" size="5"></label>
    </div>
    <div class="lim-out"></div>`;
  const $ = (s) => el.querySelector(s);
  const draw = () => {
    try {
      const f = compile($(".lim-expr").value);
      const aText = $(".lim-a").value.trim().toLowerCase();
      const out = $(".lim-out");
      if (aText === "inf" || aText === "∞" || aText === "-inf" || aText === "−∞") {
        const sign = aText.startsWith("-") || aText.startsWith("−") ? -1 : 1;
        const xs = [10, 100, 1000, 1e4, 1e5, 1e6].map((v) => v * sign);
        out.innerHTML = `<div class="table-wrap"><table class="tt"><thead><tr><th>x</th>${xs.map((x) => `<th>${fmt(x)}</th>`).join("")}</tr></thead>
          <tbody><tr><td>f(x)</td>${xs.map((x) => `<td>${fmt(f(x))}</td>`).join("")}</tr></tbody></table></div>
          <p class="small muted">As x → ${sign > 0 ? "+∞" : "−∞"}, watch where f(x) settles (or whether it keeps growing).</p>`;
        return;
      }
      const a = compile(aText)(0);
      const hs = [0.1, 0.01, 0.001, 0.0001];
      const left = hs.map((hh) => [a - hh, f(a - hh)]), right = hs.map((hh) => [a + hh, f(a + hh)]);
      const L = left[3][1], R = right[3][1], fa = f(a);
      const close = (u, v) => Number.isFinite(u) && Number.isFinite(v) && Math.abs(u - v) < 1e-3 * Math.max(1, Math.abs(u));
      const verdict = close(L, R)
        ? `Both sides approach <strong>≈ ${fmt((L + R) / 2)}</strong>, so the limit is about ${fmt(+((L + R) / 2).toFixed(4))}.`
        : `The left side approaches ${fmt(L)} but the right side approaches ${fmt(R)}: they disagree, so <strong>the limit does not exist</strong> (or is infinite).`;
      const span = Math.max(1, Math.abs(a) * 0.5);
      const pts = Number.isFinite(L) && close(L, R) ? [{ x: a, y: (L + R) / 2, color: "var(--primary)", hollow: !Number.isFinite(fa) || !close(fa, (L + R) / 2) }] : [];
      out.innerHTML = `
        <div class="table-wrap"><table class="tt lim-table">
          <thead><tr><th colspan="2">from the left</th><th colspan="2">from the right</th></tr><tr><th>x</th><th>f(x)</th><th>x</th><th>f(x)</th></tr></thead>
          <tbody>${hs.map((_, i) => `<tr><td>${fmt(left[i][0])}</td><td>${fmt(left[i][1])}</td><td>${fmt(right[i][0])}</td><td>${fmt(right[i][1])}</td></tr>`).join("")}</tbody>
        </table></div>
        <p>${verdict}</p>
        <p class="small muted">f(${fmt(a)}) itself = <strong>${fmt(fa)}</strong>. ${!Number.isFinite(fa) ? "The function isn't even defined at a, but the limit can still exist. That's the whole point of limits!" : ""}</p>
        ${plotSVG({ curves: [{ f, color: "var(--primary)" }], xmin: a - span * 2, xmax: a + span * 2, points: pts, h: 260 })}`;
    } catch (e) {
      $(".lim-out").innerHTML = `<p class="pg-error">${escapeHTML(e.message)}</p>`;
    }
  };
  el.querySelectorAll("input").forEach((i) => i.addEventListener("input", draw));
  draw();
}
