// ============================================================
//  ACCOUNTING PLAYGROUNDS
//    :::playground equation      (step through Ama's Phone Shop)
//    :::playground depreciation  (straight-line vs reducing balance)
// ============================================================
const ced = (n) => (n < 0 ? "−" : "") + "₵" + Math.abs(n).toLocaleString("en-GH", { maximumFractionDigits: 2 });

// Each step changes some accounts. Positive = increase.
const COLS = [
  { key: "cash", label: "Cash", side: "A" }, { key: "bank", label: "Bank", side: "A" },
  { key: "equip", label: "Equipment", side: "A" }, { key: "inv", label: "Inventory", side: "A" },
  { key: "pay", label: "Payables", side: "L" }, { key: "loan", label: "Loan", side: "L" },
  { key: "cap", label: "Capital", side: "C" },
];
const STEPS = [
  { t: "Ama starts her phone shop with ₵10,000 of her own money in cash.", ch: { cash: 10000, cap: 10000 }, dr: "Cash", cr: "Capital" },
  { t: "She buys shelves and a counter (equipment) for ₵2,000 cash.", ch: { equip: 2000, cash: -2000 }, dr: "Equipment", cr: "Cash" },
  { t: "She buys phones (inventory) worth ₵3,000 on credit from Kofi Ltd.", ch: { inv: 3000, pay: 3000 }, dr: "Inventory (purchases)", cr: "Kofi Ltd (payable)" },
  { t: "She sells phones that cost ₵1,000 for ₵1,600 cash. Profit ₵600 belongs to the owner.", ch: { cash: 1600, inv: -1000, cap: 600 }, dr: "Cash ₵1,600", cr: "Sales (inventory ₵1,000 + profit ₵600)" },
  { t: "She pays Kofi Ltd ₵1,500 of what she owes.", ch: { cash: -1500, pay: -1500 }, dr: "Kofi Ltd (payable)", cr: "Cash" },
  { t: "She takes ₵200 cash home for personal use (drawings).", ch: { cash: -200, cap: -200 }, dr: "Drawings (reduces capital)", cr: "Cash" },
  { t: "She gets a ₵5,000 bank loan, paid into the business bank account.", ch: { bank: 5000, loan: 5000 }, dr: "Bank", cr: "Bank loan" },
];

export function equationPlayground(el) {
  let step = 0;
  el.innerHTML = `
    <div class="pg-head">⚖️ The accounting equation, live: step through Ama's Phone Shop</div>
    <div class="eq-story"></div>
    <div class="table-wrap"><table class="tt eq-table"></table></div>
    <div class="eq-check"></div>
    <div class="row"><button class="btn eq-back">← Back</button><button class="btn btn-primary eq-next">Next transaction →</button><button class="btn-link eq-reset">Start again</button></div>`;
  const draw = () => {
    const bal = Object.fromEntries(COLS.map((c) => [c.key, 0]));
    for (let i = 0; i < step; i++) for (const [k, v] of Object.entries(STEPS[i].ch)) bal[k] += v;
    const cur = step > 0 ? STEPS[step - 1] : null;
    const A = COLS.filter((c) => c.side === "A").reduce((s, c) => s + bal[c.key], 0);
    const L = COLS.filter((c) => c.side === "L").reduce((s, c) => s + bal[c.key], 0);
    const C = bal.cap;
    el.querySelector(".eq-story").innerHTML = cur
      ? `<p><strong>Transaction ${step} of ${STEPS.length}:</strong> ${cur.t}</p><p class="small">Double entry: <strong>Debit</strong> ${cur.dr} · <strong>Credit</strong> ${cur.cr}</p>`
      : `<p>Press <strong>Next</strong> to record the first transaction. Watch the two sides of the equation stay equal after <em>every</em> transaction.</p>`;
    el.querySelector(".eq-table").innerHTML = `
      <thead><tr><th colspan="4">ASSETS</th><th class="eq-eq">=</th><th colspan="2">LIABILITIES</th><th class="eq-eq">+</th><th>CAPITAL</th></tr>
      <tr>${COLS.slice(0, 4).map((c) => `<th>${c.label}</th>`).join("")}<th></th>${COLS.slice(4, 6).map((c) => `<th>${c.label}</th>`).join("")}<th></th><th>Capital</th></tr></thead>
      <tbody><tr>${COLS.slice(0, 4).map((c) => cell(c, bal, cur)).join("")}<td></td>${COLS.slice(4, 6).map((c) => cell(c, bal, cur)).join("")}<td></td>${cell(COLS[6], bal, cur)}</tr></tbody>`;
    el.querySelector(".eq-check").innerHTML = `<p class="km-answer">Assets ${ced(A)} = Liabilities ${ced(L)} + Capital ${ced(C)} ${A === L + C ? "✓ balanced" : "✗"}</p>`;
    el.querySelector(".eq-back").disabled = step === 0;
    el.querySelector(".eq-next").disabled = step === STEPS.length;
  };
  const cell = (c, bal, cur) => {
    const d = cur?.ch[c.key];
    return `<td class="${d ? (d > 0 ? "eq-up" : "eq-down") : ""}">${ced(bal[c.key])}${d ? `<div class="small">${d > 0 ? "+" : ""}${ced(d)}</div>` : ""}</td>`;
  };
  el.querySelector(".eq-next").addEventListener("click", () => { step = Math.min(STEPS.length, step + 1); draw(); });
  el.querySelector(".eq-back").addEventListener("click", () => { step = Math.max(0, step - 1); draw(); });
  el.querySelector(".eq-reset").addEventListener("click", () => { step = 0; draw(); });
  draw();
}

// ---------- Depreciation calculator ----------
export function depreciationSchedule(cost, residual, years, rate) {
  const rows = [];
  let nbvRB = cost;
  const slDep = (cost - residual) / years;
  for (let y = 1; y <= years; y++) {
    const rb = nbvRB * rate / 100;
    nbvRB -= rb;
    rows.push({ y, sl: slDep, slNbv: cost - slDep * y, rb, rbNbv: nbvRB });
  }
  return rows;
}

export function depreciationPlayground(el) {
  el.innerHTML = `
    <div class="pg-head">🚗 Depreciation calculator: straight-line vs reducing balance</div>
    <div class="dep-inputs">
      <label>Cost (₵) <input class="pg-input dp-cost" type="number" value="20000" min="0"></label>
      <label>Residual value (₵) <input class="pg-input dp-res" type="number" value="2000" min="0"></label>
      <label>Useful life (years) <input class="pg-input dp-life" type="number" value="5" min="1" max="30"></label>
      <label>Reducing-balance rate (%) <input class="pg-input dp-rate" type="number" value="25" min="1" max="100"></label>
    </div>
    <div class="dep-out"></div>`;
  const $ = (s) => el.querySelector(s);
  const draw = () => {
    const cost = +$(".dp-cost").value, res = +$(".dp-res").value, life = Math.min(30, Math.max(1, Math.round(+$(".dp-life").value))), rate = +$(".dp-rate").value;
    if (!(cost > 0) || res < 0 || res >= cost) { $(".dep-out").innerHTML = `<p class="pg-error">Cost must be more than the residual value.</p>`; return; }
    const rows = depreciationSchedule(cost, res, life, rate);
    $(".dep-out").innerHTML = `
      <p class="small">Straight-line: (${ced(cost)} − ${ced(res)}) ÷ ${life} = <strong>${ced((cost - res) / life)}</strong> every year. Reducing balance: <strong>${rate}%</strong> of the <em>remaining</em> book value each year.</p>
      <div class="table-wrap"><table class="tt dep-table">
        <thead><tr><th rowspan="2">Year</th><th colspan="2">Straight-line</th><th colspan="2">Reducing balance</th></tr>
        <tr><th>Depreciation</th><th>Net book value</th><th>Depreciation</th><th>Net book value</th></tr></thead>
        <tbody>${rows.map((r) => `<tr><td>${r.y}</td><td>${ced(r.sl)}</td><td>${ced(r.slNbv)}</td><td>${ced(+r.rb.toFixed(2))}</td><td>${ced(+r.rbNbv.toFixed(2))}</td></tr>`).join("")}</tbody>
      </table></div>`;
  };
  el.querySelectorAll("input").forEach((i) => i.addEventListener("input", draw));
  draw();
}
