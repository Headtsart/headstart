// ============================================================
//  PYTHON WORKER: runs real Python (Pyodide) in the background,
//  so a slow or endless program can never freeze the page.
//  Messages in:  { code, inputs: [..lines..] }
//  Messages out: { type: "ready" | "status" | "started" | "out" | "err" | "img" | "done", text }
//    status  = "Loading numpy…" while a library downloads (first use only)
//    started = libraries are loaded and the student's code is now running
//    img     = a Matplotlib chart, as a base64 PNG in `text`
// ============================================================
/* global loadPyodide */
const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
importScripts(PYODIDE + "pyodide.js");

let py = null;

async function boot() {
  py = await loadPyodide({ indexURL: PYODIDE });
  py.setStdout({ batched: (s) => postMessage({ type: "out", text: s + "\n" }) });
  py.setStderr({ batched: (s) => postMessage({ type: "err", text: s + "\n" }) });
  // input() reads from the Inputs box, and echoes the typed value like a real terminal.
  py.runPython(`
import builtins, os, sys, warnings
os.environ["MPLBACKEND"] = "Agg"
# Hide library warnings that only confuse beginners (plt.show() in a browser, pandas' Pyarrow notice).
warnings.filterwarnings("ignore", message=r"(?s).*(non-interactive|non-GUI backend|Pyarrow)")
_hs_lines = []
def _hs_input(prompt=""):
    print(prompt, end="")
    if not _hs_lines:
        print()
        raise EOFError("Your program asked for input, but the Inputs box has no more lines.")
    value = _hs_lines.pop(0)
    print(value)
    return value
builtins.input = _hs_input
def _hs_set_inputs(lines):
    _hs_lines.clear()
    _hs_lines.extend(lines)
def _hs_figures():
    # Turns every open Matplotlib figure into a PNG so the page can show it.
    if "matplotlib.pyplot" not in sys.modules:
        return []
    import io, base64
    import matplotlib.pyplot as plt
    out = []
    for n in plt.get_fignums():
        buf = io.BytesIO()
        plt.figure(n).savefig(buf, format="png", dpi=90, bbox_inches="tight")
        out.append(base64.b64encode(buf.getvalue()).decode())
    plt.close("all")
    return out
`);
  postMessage({ type: "ready" });
}
const booting = boot();

// Keep only the part of a traceback that refers to the student's own code.
function tidy(message) {
  const lines = String(message).split("\n");
  const start = lines.findIndex((l) => l.includes('File "<exec>"'));
  const kept = start >= 0 ? lines.slice(start) : lines.slice(-3);
  return kept.join("\n").replace(/File "<exec>", /g, "").trim();
}

onmessage = async (e) => {
  await booting;
  const { code, inputs } = e.data;
  try {
    // numpy, pandas, matplotlib, sqlite3… are downloaded the first time a program imports them.
    await py.loadPackagesFromImports(code, {
      messageCallback: (m) => { if (/^Loading /.test(m)) postMessage({ type: "status", text: m.replace(/,? ?\S+\.whl/g, "") }); },
      errorCallback: () => {},
    });
  } catch { /* an unknown import will raise a clear ModuleNotFoundError below */ }
  postMessage({ type: "started" });
  try {
    py.globals.get("_hs_set_inputs")(py.toPy(inputs || []));
    const ns = py.globals.get("dict")();
    ns.set("__name__", "__main__");
    await py.runPythonAsync(code, { globals: ns });
    ns.destroy();
  } catch (err) {
    postMessage({ type: "err", text: tidy(err.message) + "\n" });
  }
  try {
    const figs = py.globals.get("_hs_figures")().toJs();
    for (const png of figs) postMessage({ type: "img", text: png });
  } catch { /* no charts */ }
  postMessage({ type: "done" });
};
