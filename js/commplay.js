// ============================================================
//  COMMUNICATION SKILLS PLAYGROUNDS
//    :::playground paragraph      Label each sentence of a paragraph.
//    T|Topic sentence...           One sentence per line, prefixed with its role:
//    M|Major support...            T = topic, M = major support,
//    m|Minor support...            m = minor support, S = summary/concluding
//    S|Summary sentence...
//    :::
//    :::playground reference      APA 7 and Harvard reference builder
//    :::
//    :::playground wordchoice     Pick the right word: one item per line
//    The rain will ___ the match.|affect|effect|"Affect" is the verb ...
//    :::
// ============================================================
import { escapeHTML } from "./content.js";

// ---------- Paragraph anatomy ----------
const ROLES = {
  T: ["Topic", "states the main idea (controlling idea) of the whole paragraph"],
  M: ["Major", "supports the topic sentence directly: a new reason, example or point"],
  m: ["Minor", "adds detail to the major support sentence just before it, not to the topic sentence directly"],
  S: ["Summary", "concludes by restating or summing up the controlling idea"],
};

function paragraphPlayground(el, initial) {
  const items = (initial || "").split("\n").map((l) => l.trim()).filter(Boolean).map((l) => {
    const [role, ...rest] = l.split("|");
    return { role: role.trim(), text: rest.join("|").trim(), pick: null };
  });
  el.innerHTML = `
    <div class="pg-head">🧩 Paragraph anatomy: label every sentence, then press Check</div>
    <ol class="pa-list"></ol>
    <div class="row"><button class="btn btn-primary pa-check">Check my answers</button><button class="btn-link pa-reset">Reset</button></div>
    <div class="pa-score"></div>`;
  const list = el.querySelector(".pa-list"), score = el.querySelector(".pa-score");
  let checked = false;
  const draw = () => {
    list.innerHTML = items.map((it, i) => {
      const right = checked && it.pick === it.role;
      const wrong = checked && it.pick !== it.role;
      return `<li class="pa-item ${right ? "ok" : ""} ${wrong ? "bad" : ""}">
        <p class="pa-text">${escapeHTML(it.text)}</p>
        <div class="pa-btns" role="group" aria-label="Role of sentence ${i + 1}">
          ${Object.entries(ROLES).map(([k, [name]]) => `<button data-i="${i}" data-r="${k}" aria-pressed="${it.pick === k}">${name}</button>`).join("")}
        </div>
        ${checked ? `<p class="pa-why">${right ? "✓" : `✗ This is a <strong>${ROLES[it.role][0]}</strong> sentence:`} it ${ROLES[it.role][1]}.</p>` : ""}
      </li>`;
    }).join("");
    list.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
      items[+b.dataset.i].pick = b.dataset.r;
      checked = false; score.textContent = "";
      draw();
    }));
  };
  el.querySelector(".pa-check").addEventListener("click", () => {
    checked = true;
    const n = items.filter((it) => it.pick === it.role).length;
    score.innerHTML = `<p class="km-answer">${n} / ${items.length} correct${n === items.length ? " 🎉" : ""}</p>`;
    draw();
  });
  el.querySelector(".pa-reset").addEventListener("click", () => { items.forEach((it) => (it.pick = null)); checked = false; score.textContent = ""; draw(); });
  draw();
}

// ---------- Reference builder ----------
// Authors are typed one per line as "Surname, Initials" e.g. "Smith, M." or "Mensah, K. A."
export function formatAuthors(list, style) {
  const a = list.map((s) => s.trim()).filter(Boolean);
  if (!a.length) return "";
  if (style === "apa") {
    if (a.length === 1) return a[0];
    if (a.length <= 20) return a.slice(0, -1).join(", ") + ", & " + a[a.length - 1];
    return a.slice(0, 19).join(", ") + ", … " + a[a.length - 1];
  }
  // Harvard (Cite Them Right): up to three names, "and" before the last; four or more: first name et al.
  if (a.length >= 4) return `${a[0]} et al.`;
  if (a.length === 1) return a[0];
  return a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
}

export function inText(list, year, style) {
  const surnames = list.map((s) => s.split(",")[0].trim()).filter(Boolean);
  const y = year || "n.d.";
  if (!surnames.length) return "";
  const and = style === "apa" ? "&" : "and";
  const who = surnames.length === 1 ? surnames[0] : surnames.length === 2 ? `${surnames[0]} ${and} ${surnames[1]}` : `${surnames[0]} et al.`;
  return `(${who}, ${y})`;
}

const dot = (s) => (s && !/[.?!]$/.test(s.trim()) ? s.trim() + "." : (s || "").trim());
const ord = (n) => { const x = +n; return x === 2 ? "2nd" : x === 3 ? "3rd" : x === 1 ? "1st" : `${x}th`; };

export function buildReference(f) {
  const authors = (f.authors || "").split("\n");
  const year = f.year || "n.d.";
  const e = (s) => escapeHTML(s || "");
  const apaA = e(formatAuthors(authors, "apa")), harA = e(formatAuthors(authors, "harvard"));
  const ed = f.edition && +f.edition > 1 ? ord(f.edition) : "";
  let apa = "", harvard = "";
  if (f.type === "book") {
    apa = `${apaA} (${e(year)}). <i>${e(f.title)}</i>${ed ? ` (${ed} ed.)` : ""}. ${e(f.publisher)}.`;
    harvard = `${harA} (${e(year)}) <i>${e(f.title)}</i>.${ed ? ` ${ed} edn.` : ""} ${e(f.place)}${f.place ? ": " : ""}${e(f.publisher)}.`;
  } else if (f.type === "chapter") {
    const eds = (f.editors || "").split("\n").map((s) => s.trim()).filter(Boolean);
    // APA writes editors as "J. Valsiner & K. Connolly"
    const flip = (s) => { const [sur, ini = ""] = s.split(","); return `${ini.trim()} ${sur.trim()}`.trim(); };
    const apaEds = eds.length === 1 ? flip(eds[0]) : eds.slice(0, -1).map(flip).join(", ") + (eds.length > 2 ? "," : "") + " & " + flip(eds[eds.length - 1]);
    apa = `${apaA} (${e(year)}). ${e(dot(f.title))} In ${e(apaEds)} (${eds.length > 1 ? "Eds." : "Ed."}), <i>${e(f.booktitle)}</i> (pp. ${e(f.pages)}). ${e(f.publisher)}.`;
    harvard = `${harA} (${e(year)}) '${e(f.title)}', in ${e(formatAuthors(eds, "harvard"))} (${eds.length > 1 ? "eds" : "ed."}) <i>${e(f.booktitle)}</i>. ${e(f.place)}${f.place ? ": " : ""}${e(f.publisher)}, pp. ${e(f.pages)}.`;
  } else if (f.type === "journal") {
    apa = `${apaA} (${e(year)}). ${e(dot(f.title))} <i>${e(f.journal)}</i>, <i>${e(f.volume)}</i>${f.issue ? `(${e(f.issue)})` : ""}, ${e(f.pages)}.${f.url ? ` ${e(f.url)}` : ""}`;
    harvard = `${harA} (${e(year)}) '${e(f.title)}', <i>${e(f.journal)}</i>, ${e(f.volume)}${f.issue ? `(${e(f.issue)})` : ""}, pp. ${e(f.pages)}.${f.url ? ` Available at: ${e(f.url)}${f.accessed ? ` (Accessed: ${e(f.accessed)})` : ""}.` : ""}`;
  } else {
    apa = `${apaA} (${e(year)}). <i>${e(f.title)}</i>. ${f.site ? e(f.site) + ". " : ""}${e(f.url)}`;
    harvard = `${harA} (${e(year)}) <i>${e(f.title)}</i>. Available at: ${e(f.url)} (Accessed: ${e(f.accessed || "date you read it")}).`;
  }
  return { apa, harvard, apaIn: inText(authors, f.year, "apa"), harIn: inText(authors, f.year, "harvard") };
}

const REF_FIELDS = {
  book: ["authors", "year", "title", "edition", "publisher", "place"],
  chapter: ["authors", "year", "title", "editors", "booktitle", "pages", "publisher", "place"],
  journal: ["authors", "year", "title", "journal", "volume", "issue", "pages", "url"],
  website: ["authors", "year", "title", "site", "url", "accessed"],
};
const LABELS = {
  authors: "Author(s): one per line, Surname, Initials", year: "Year", title: "Title", edition: "Edition (leave blank for 1st)",
  publisher: "Publisher", place: "Place of publication (Harvard only)", editors: "Editor(s): one per line, Surname, Initials",
  booktitle: "Book title", pages: "Pages (e.g. 517–533)", journal: "Journal name", volume: "Volume", issue: "Issue",
  url: "URL / DOI (optional for journals)", site: "Website / organisation", accessed: "Date accessed (Harvard)",
};
const SAMPLES = {
  book: { authors: "Smith, M.", year: "2009", title: "Power and the state", publisher: "Palgrave Macmillan", place: "Basingstoke" },
  chapter: { authors: "Lawrence, J. A.\nDodds, A. E.", year: "2003", title: "Goal-directed activities and life-span development", editors: "Valsiner, J.\nConnolly, K.", booktitle: "Handbook of developmental psychology", pages: "517–533", publisher: "Sage Publications", place: "London" },
  journal: { authors: "Amorin, R.", year: "2017", title: "Local plant seed oils (esters): The frontier of geothermal drilling applications – a review", journal: "Ghana Journal of Technology", volume: "2", issue: "1", pages: "62–72" },
  website: { authors: "Ghana Statistical Service", year: "2021", title: "Population and housing census: General report", site: "Ghana Statistical Service", url: "https://census2021.statsghana.gov.gh", accessed: "16 December 2026" },
};

function referencePlayground(el) {
  let type = "book";
  const vals = JSON.parse(JSON.stringify(SAMPLES));
  el.innerHTML = `
    <div class="pg-head">📚 Reference builder: fill in the details, get APA 7 and Harvard</div>
    <div class="km-seg" role="group" aria-label="Source type">
      ${[["book", "Book"], ["chapter", "Chapter in edited book"], ["journal", "Journal article"], ["website", "Web page"]].map(([k, n]) => `<button data-t="${k}">${n}</button>`).join("")}
    </div>
    <div class="ref-form"></div>
    <div class="ref-out"></div>`;
  const form = el.querySelector(".ref-form"), out = el.querySelector(".ref-out");
  const render = () => {
    const r = buildReference({ type, ...vals[type] });
    out.innerHTML = `
      <div class="ref-box"><div class="ref-label">APA 7th edition</div><p class="ref-text">${r.apa}</p><p class="small">In the text: <strong>${escapeHTML(r.apaIn)}</strong></p></div>
      <div class="ref-box"><div class="ref-label">Harvard</div><p class="ref-text">${r.harvard}</p><p class="small">In the text: <strong>${escapeHTML(r.harIn)}</strong></p></div>
      <p class="small muted">Italics matter: the <i>book</i> or <i>journal</i> title is italic. List all references alphabetically by surname, with no numbers or bullets.</p>`;
  };
  const drawForm = () => {
    el.querySelectorAll("[data-t]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.t === type)));
    vals[type] ||= {};
    form.innerHTML = REF_FIELDS[type].map((k) => {
      const v = escapeHTML(vals[type][k] || "");
      return `<label>${LABELS[k]}${k === "authors" || k === "editors"
        ? `<textarea class="pg-input" data-k="${k}" rows="2" spellcheck="false">${v}</textarea>`
        : `<input class="pg-input" data-k="${k}" value="${v}" spellcheck="false">`}</label>`;
    }).join("");
    form.querySelectorAll("[data-k]").forEach((inp) => inp.addEventListener("input", () => { vals[type][inp.dataset.k] = inp.value; render(); }));
    render();
  };
  el.querySelectorAll("[data-t]").forEach((b) => b.addEventListener("click", () => { type = b.dataset.t; drawForm(); }));
  drawForm();
}

// ---------- Word choice drill ----------
function wordchoicePlayground(el, initial) {
  const items = (initial || "").split("\n").map((l) => l.trim()).filter(Boolean).map((l) => {
    const [sentence, right, wrong, why] = l.split("|").map((s) => s.trim());
    return { sentence, right, opts: Math.random() < 0.5 ? [right, wrong] : [wrong, right], why, pick: null };
  });
  el.innerHTML = `<div class="pg-head">✍️ Choose the correct word</div><ol class="wc-list"></ol><p class="wc-score km-answer"></p>`;
  const list = el.querySelector(".wc-list"), score = el.querySelector(".wc-score");
  const draw = () => {
    list.innerHTML = items.map((it, i) => {
      const done = it.pick !== null;
      const filled = done ? `<strong class="${it.pick === it.right ? "wc-ok" : "wc-bad"}">${escapeHTML(it.pick)}</strong>` : "_____";
      return `<li class="wc-item">
        <p>${escapeHTML(it.sentence).replace("___", filled)}</p>
        <div class="pa-btns">${it.opts.map((o) => `<button data-i="${i}" data-o="${escapeHTML(o)}" ${done ? "disabled" : ""} aria-pressed="${it.pick === o}">${escapeHTML(o)}</button>`).join("")}</div>
        ${done ? `<p class="pa-why">${it.pick === it.right ? "✓ Correct." : `✗ The answer is <strong>${escapeHTML(it.right)}</strong>.`} ${escapeHTML(it.why || "")}</p>` : ""}
      </li>`;
    }).join("");
    const answered = items.filter((it) => it.pick !== null);
    score.textContent = answered.length ? `${answered.filter((it) => it.pick === it.right).length} / ${answered.length} correct so far` : "";
    list.querySelectorAll("button:not([disabled])").forEach((b) => b.addEventListener("click", () => { items[+b.dataset.i].pick = b.dataset.o; draw(); }));
  };
  draw();
}

export { paragraphPlayground, referencePlayground, wordchoicePlayground };
