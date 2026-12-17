// ============================================================
//  WEB PROGRAMMING PLAYGROUNDS
//
//  :::playground web           Live HTML/CSS/JS editor with a preview
//  <h1>Hello</h1>              (the whole page; updates as you type).
//  :::                         console.log() output appears under it.
//
//  :::playground sql           Runs SQL (on SQLite, with MySQL's AUTO_INCREMENT
//  SELECT * FROM staff;        and similar accepted). Anything after a
//  ---setup---                 "---setup---" line runs silently first,
//  CREATE TABLE staff (...);   e.g. to create and fill tables.
//  :::
// ============================================================
import { escapeHTML } from "./content.js";
import { runCode } from "./pyplay.js";

// ---------- Live web page editor ----------
let frameCount = 0;

// Injected first into every preview: sends console.log and errors back to the lesson page.
const CONSOLE_SHIM = (id) => `<script>
(function () {
  var send = function (kind, args) {
    var text = Array.prototype.map.call(args, function (a) {
      if (typeof a === "object") { try { return JSON.stringify(a); } catch (e) { return String(a); } }
      return String(a);
    }).join(" ");
    parent.postMessage({ hsFrame: ${id}, kind: kind, text: text }, "*");
  };
  console.log = function () { send("log", arguments); };
  console.error = function () { send("err", arguments); };
  window.onerror = function (msg, src, line) { send("err", ["Error on line " + line + ": " + msg]); };
  // #links scroll inside the preview instead of loading the lesson page into it.
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var href = a.getAttribute("href");
    if (href.charAt(0) === "#") {
      e.preventDefault();
      var t = document.getElementById(href.slice(1));
      if (t) t.scrollIntoView();
    } else if (!/^https?:/i.test(href)) {
      e.preventDefault();
      send("log", ["(This link would open: " + href + ")"]);
    }
  });
  // Forms can't really be sent from a lesson, so show what WOULD be sent.
  document.addEventListener("submit", function (e) {
    if (e.defaultPrevented) return;
    e.preventDefault();
    var f = e.target, pairs = [];
    new FormData(f).forEach(function (v, k) { pairs.push(k + "=" + v); });
    send("log", ["Form sent with " + (f.getAttribute("method") || "GET").toUpperCase() + " to " + (f.getAttribute("action") || "(this page)") + ": " + (pairs.join("&") || "(no named fields)")]);
  });
})();
<\/script>`;

// opts: ["wide"] puts the preview full-width under the code (for layouts that change on wide screens).
export function webPlayground(el, initial, opts = []) {
  const id = ++frameCount;
  const code0 = (initial || "<h1>Hello, web!</h1>").replace(/\s+$/, "");
  el.classList.add("py", "web");
  const wide = opts.includes("wide");
  if (wide) el.classList.add("web-wide");
  el.innerHTML = `
    <div class="py-bar"><span class="pg-head" style="margin:0">🌐 Live page: edit the code, and the preview updates</span>
      <span class="py-actions"><button class="btn-link py-reset">Reset</button></span></div>
    <div class="web-split">
      <textarea class="py-code web-code" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="HTML, CSS and JavaScript code">${escapeHTML(code0)}</textarea>
      <div class="web-right">
        <div class="web-label">Preview${wide ? ` <span class="web-sizes" role="group" aria-label="Screen width">
          ${[["Phone", 375], ["Tablet", 800], ["Laptop", 1100]].map(([n, w]) => `<button data-w="${w}">${n} ${w}px</button>`).join("")}</span>` : ""}</div>
        <div class="web-stage"><iframe class="web-frame" title="Preview of your page" sandbox="allow-scripts allow-modals allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe></div>
        <pre class="py-out web-console" hidden></pre>
      </div>
    </div>`;
  const ta = el.querySelector(".web-code"), frame = el.querySelector(".web-frame"), con = el.querySelector(".web-console");
  const fit = () => { ta.style.height = "auto"; ta.style.height = Math.max(160, ta.scrollHeight + 4) + "px"; };

  const render = () => {
    con.textContent = "";
    con.hidden = true;
    const base = `<base href="${escapeHTML(location.href.split("#")[0])}">`;
    // Shim first so it catches errors in the student's own scripts, but after any
    // <!DOCTYPE html>, which must stay the very first thing or the page renders in quirks mode.
    const m = ta.value.match(/^\s*<!doctype[^>]*>/i);
    const doctype = m ? m[0] : "<!DOCTYPE html>";
    frame.srcdoc = doctype + base + CONSOLE_SHIM(id) + ta.value.slice(m ? m[0].length : 0);
  };
  let timer = null;
  ta.addEventListener("input", () => { fit(); clearTimeout(timer); timer = setTimeout(render, 400); });
  ta.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    e.preventDefault();
    ta.setRangeText("  ", ta.selectionStart, ta.selectionEnd, "end");
  });
  window.addEventListener("message", (e) => {
    if (e.data?.hsFrame !== id || e.source !== frame.contentWindow) return;
    con.hidden = false;
    const line = document.createElement("span");
    if (e.data.kind === "err") line.className = "py-err";
    line.textContent = e.data.text + "\n";
    con.appendChild(line);
  });
  el.querySelector(".py-reset").addEventListener("click", () => { ta.value = code0; fit(); render(); });

  // Wide mode: show the page at a real device width, shrunk to fit the lesson column.
  if (wide) {
    const stage = el.querySelector(".web-stage");
    const H = 380;
    let W = 1100;
    const scale = () => {
      const s = Math.min(1, stage.clientWidth / W);
      Object.assign(frame.style, { width: W + "px", height: H / s + "px", transform: `scale(${s})`, transformOrigin: "0 0" });
      stage.style.height = H + "px";
      el.querySelectorAll("[data-w]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.w === W)));
    };
    el.querySelectorAll("[data-w]").forEach((b) => b.addEventListener("click", () => { W = +b.dataset.w; scale(); }));
    new ResizeObserver(scale).observe(stage);
    scale();
  }
  fit();
  render();
}

// ---------- SQL runner ----------
// The SQL is run by Python's sqlite3 inside the same worker as the Python playground.
const SQL_RUNNER = String.raw`
import sqlite3, re

def _mysqlish(sql):
    # Let MySQL-style table definitions run on SQLite.
    sql = re.sub(r"\bAUTO_INCREMENT\s*=\s*\d+", "", sql, flags=re.I)
    for col in re.findall(r"(\w+)\s+INT(?:EGER)?(?:\(\d+\))?[^,]*?\bAUTO_INCREMENT\b", sql, flags=re.I):
        sql = re.sub(r"(\b" + col + r")\s+INT(?:EGER)?(?:\(\d+\))?([^,]*?)\bAUTO_INCREMENT\b", r"\1 INTEGER PRIMARY KEY AUTOINCREMENT\2", sql, flags=re.I)
        sql = re.sub(r",\s*PRIMARY\s+KEY\s*\(\s*" + col + r"\s*\)", "", sql, flags=re.I)
    sql = re.sub(r"\bPRIMARY KEY AUTOINCREMENT(.*?)\bPRIMARY KEY\b", r"PRIMARY KEY AUTOINCREMENT\1", sql, flags=re.I)
    sql = re.sub(r"\)\s*ENGINE\s*=\s*\w+[^;]*", ")", sql, flags=re.I)
    return sql

def _statements(script):
    buf = ""
    for line in script.splitlines(keepends=True):
        buf += line
        if sqlite3.complete_statement(buf):
            if buf.strip():
                yield buf.strip()
            buf = ""
    if buf.strip():
        yield buf.strip()

def _table(cur):
    cols = [d[0] for d in cur.description]
    rows = [["NULL" if v is None else str(v) for v in r] for r in cur.fetchall()]
    w = [max([len(c)] + [len(r[i]) for r in rows]) for i, c in enumerate(cols)]
    line = "+" + "+".join("-" * (x + 2) for x in w) + "+"
    fmt = lambda vals: "| " + " | ".join(v.ljust(w[i]) for i, v in enumerate(vals)) + " |"
    print(line); print(fmt(cols)); print(line)
    for r in rows:
        print(fmt(r))
    print(line)
    print(f"{len(rows)} row{'s' if len(rows) != 1 else ''} in set\n")

con = sqlite3.connect(":memory:")
con.isolation_level = None
for s in _statements(_mysqlish(SETUP)):
    con.execute(s)
ok = True
for s in _statements(_mysqlish(SQL)):
    code = re.sub(r"^\s*(--[^\n]*\n|/\*[\s\S]*?\*/)+", "", s + "\n").strip()   # ignore leading comments
    first = code.split(None, 1)[0].upper() if code.split() else ""
    try:
        cur = con.execute(s)
    except sqlite3.Error as e:
        print(f"ERROR in: {(code or s).splitlines()[0][:70]}")
        print(f"  {e}")
        ok = False
        break
    if cur.description:
        _table(cur)
    elif first in ("INSERT", "UPDATE", "DELETE", "REPLACE"):
        n = cur.rowcount
        print(f"Query OK, {n} row{'s' if n != 1 else ''} affected")
    else:
        print(f"Query OK ({first})")
`;

export function sqlPlayground(el, initial) {
  const [sql0 = "", setup = ""] = (initial || "").split(/^---setup---\s*$/m);
  const code0 = sql0.replace(/\s+$/, "");
  el.classList.add("py");
  el.innerHTML = `
    <div class="py-bar"><span class="pg-head" style="margin:0">🗄️ SQL: edit the query, then press Run</span>
      <span class="py-actions"><button class="btn-link py-reset">Reset</button><button class="btn btn-primary btn-small py-run">▶ Run</button></span></div>
    ${setup.trim() ? `<details class="sql-setup"><summary>Tables already in this database</summary><pre>${escapeHTML(setup.trim())}</pre></details>` : ""}
    <textarea class="py-code" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="SQL code">${escapeHTML(code0)}</textarea>
    <pre class="py-out" aria-live="polite"><span class="muted">Results appear here.</span></pre>`;
  const ta = el.querySelector(".py-code"), out = el.querySelector(".py-out"), btn = el.querySelector(".py-run");
  const fit = () => { ta.style.height = "auto"; ta.style.height = Math.max(80, ta.scrollHeight + 4) + "px"; };
  fit();
  ta.addEventListener("input", fit);
  el.querySelector(".py-reset").addEventListener("click", () => { ta.value = code0; fit(); out.innerHTML = `<span class="muted">Results appear here.</span>`; });
  btn.addEventListener("click", async () => {
    btn.disabled = true;
    out.innerHTML = `<span class="muted">Running… (the first run loads the database engine, about 10 MB)</span>`;
    let started = false;
    const program = `SQL = ${JSON.stringify(ta.value)}\nSETUP = ${JSON.stringify(setup)}\n${SQL_RUNNER}`;
    await runCode(program, [], (text, kind) => {
      if (!started) { out.textContent = ""; started = true; }
      const span = document.createElement("span");
      if (kind === "err" || /^ERROR|^ {2}/.test(text)) span.className = "py-err";
      span.textContent = text;
      out.appendChild(span);
    });
    if (!started) out.innerHTML = `<span class="muted">(No output.)</span>`;
    btn.disabled = false;
  });
}
