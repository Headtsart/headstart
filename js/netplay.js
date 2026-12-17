// ============================================================
//  NETWORKING PLAYGROUNDS
//    :::playground subnet        IPv4 subnet calculator that shows the working
//    192.168.10.77/26             (optional starting address)
//    :::
//    :::playground osi           Step a message down and up the 7 OSI layers
//    :::playground switching     Hub vs switch: send frames, watch the MAC table
//    :::playground topology      Break cables and devices in bus/star/ring/mesh
// ============================================================
import { escapeHTML } from "./content.js";

// ---------- IPv4 helpers (exported for testing) ----------
export const ipToInt = (s) => {
  const p = s.trim().split(".");
  if (p.length !== 4 || p.some((x) => !/^\d{1,3}$/.test(x) || +x > 255)) throw new Error(`"${s}" isn't a valid IPv4 address (four numbers 0-255 separated by dots).`);
  return p.reduce((a, x) => a * 256 + +x, 0) >>> 0;
};
export const intToIp = (n) => [24, 16, 8, 0].map((s) => (n >>> s) & 255).join(".");
const toBin = (n) => n.toString(2).padStart(32, "0");
export const prefixToMask = (n) => (n === 0 ? 0 : (0xffffffff << (32 - n)) >>> 0);

export function maskToPrefix(m) {
  const b = toBin(m);
  if (!/^1*0*$/.test(b)) throw new Error("A subnet mask must be 1s followed by 0s, e.g. 255.255.255.192.");
  return b.indexOf("0") === -1 ? 32 : b.indexOf("0");
}

export function subnetInfo(input) {
  const s = input.trim();
  let ipText, prefix;
  let m = s.match(/^([\d.]+)\s*\/\s*(\d{1,2})$/);
  if (m) { ipText = m[1]; prefix = +m[2]; if (prefix > 32) throw new Error("The prefix must be 0 to 32."); }
  else if ((m = s.match(/^([\d.]+)\s+([\d.]+)$/))) { ipText = m[1]; prefix = maskToPrefix(ipToInt(m[2])); }
  else throw new Error("Type an address with a prefix, e.g. 192.168.10.77/26 or 192.168.10.77 255.255.255.192");
  const ip = ipToInt(ipText);
  const mask = prefixToMask(prefix);
  const network = (ip & mask) >>> 0;
  const broadcast = (network | (~mask >>> 0)) >>> 0;
  const total = 2 ** (32 - prefix);
  const usable = prefix >= 31 ? (prefix === 32 ? 1 : 2) : total - 2;
  const first = prefix >= 31 ? network : network + 1;
  const last = prefix >= 31 ? broadcast : broadcast - 1;
  const o1 = ip >>> 24;
  const cls = o1 < 128 ? "A" : o1 < 192 ? "B" : o1 < 224 ? "C" : o1 < 240 ? "D (multicast)" : "E (experimental)";
  const defaultPrefix = { A: 8, B: 16, C: 24 }[cls[0]];
  const inRange = (a, b, bits) => ((ip & prefixToMask(bits)) >>> 0) === ipToInt(a);
  const kind = inRange("10.0.0.0", 0, 8) || inRange("172.16.0.0", 0, 12) || inRange("192.168.0.0", 0, 16) ? "Private (RFC 1918): used inside homes and offices, not routed on the Internet"
    : inRange("127.0.0.0", 0, 8) ? "Loopback: the computer talking to itself"
    : inRange("169.254.0.0", 0, 16) ? "APIPA / link-local: a PC gives itself this when no DHCP server answers"
    : "Public: routable on the Internet";
  return { ip, prefix, mask, network, broadcast, total, usable, first, last, cls, defaultPrefix, kind, wildcard: (~mask) >>> 0 };
}

function subnetPlayground(el, initial) {
  el.innerHTML = `
    <div class="pg-head">🧮 Subnet calculator: type an IP address with /prefix or a mask</div>
    <input class="pg-input sn-in" value="${escapeHTML(initial || "192.168.10.77/26")}" spellcheck="false" autocomplete="off" aria-label="IP address and prefix">
    <p class="pg-hint">Try 10.0.5.9/8, 172.16.40.200/20, 192.168.1.130 255.255.255.224, 192.168.0.1/30</p>
    <div class="sn-out"></div>`;
  const input = el.querySelector(".sn-in"), out = el.querySelector(".sn-out");
  const draw = () => {
    try {
      const r = subnetInfo(input.value);
      const ipB = toBin(r.ip), maskB = toBin(r.mask);
      const colour = (b) => b.split("").map((c, i) => `<span class="${i < r.prefix ? "sn-net" : "sn-host"}">${c}</span>${i % 8 === 7 && i < 31 ? "." : ""}`).join("");
      const netB = toBin(r.network), bcB = toBin(r.broadcast);
      // The "interesting octet" method used in exams.
      let method = "";
      if (r.prefix % 8 !== 0 && r.prefix > 0) {
        const oi = Math.floor(r.prefix / 8);
        const mOct = (r.mask >>> (24 - 8 * oi)) & 255;
        const block = 256 - mOct;
        const val = (r.ip >>> (24 - 8 * oi)) & 255;
        const start = Math.floor(val / block) * block;
        const starts = [];
        for (let x = 0; x < 256; x += block) starts.push(x);
        const shown = starts.length <= 16 ? starts.map((x) => (x === start ? `<strong class="sn-hit">${x}</strong>` : x)).join(", ") : `…, ${start - block >= 0 ? start - block + ", " : ""}<strong class="sn-hit">${start}</strong>, ${start + block < 256 ? start + block + ", " : ""}…`;
        method = `
          <p><strong>Quick method (the "magic number"):</strong> the mask's ${["1st", "2nd", "3rd", "4th"][oi]} octet is <code>${mOct}</code>, so the block size is 256 − ${mOct} = <strong>${block}</strong>.
          Subnets start at ${shown}. ${val} falls in the block starting at <strong>${start}</strong>, so the network is <code>${intToIp(r.network)}</code> and the broadcast is the next block minus 1: <code>${intToIp(r.broadcast)}</code>.</p>`;
      }
      const borrowed = r.defaultPrefix && r.prefix > r.defaultPrefix ? r.prefix - r.defaultPrefix : 0;
      out.innerHTML = `
        <div class="table-wrap"><table class="tt sn-table">
          <tr><th>Address</th><td><code>${intToIp(r.ip)}</code></td><td class="sn-bin">${colour(ipB)}</td></tr>
          <tr><th>Subnet mask</th><td><code>${intToIp(r.mask)}</code> (/${r.prefix})</td><td class="sn-bin">${colour(maskB)}</td></tr>
          <tr><th>Network address</th><td><code>${intToIp(r.network)}</code></td><td class="sn-bin">${colour(netB)}</td></tr>
          <tr><th>Broadcast address</th><td><code>${intToIp(r.broadcast)}</code></td><td class="sn-bin">${colour(bcB)}</td></tr>
          <tr><th>Usable hosts</th><td colspan="2"><code>${intToIp(r.first)}</code> to <code>${intToIp(r.last)}</code>, <strong>${r.usable.toLocaleString()}</strong> hosts${r.prefix < 31 ? ` (2<sup>${32 - r.prefix}</sup> − 2)` : ""}</td></tr>
          <tr><th>Wildcard mask</th><td colspan="2"><code>${intToIp(r.wildcard)}</code></td></tr>
          <tr><th>Class</th><td colspan="2">${r.cls}${r.defaultPrefix ? `, default mask /${r.defaultPrefix}` : ""}${borrowed ? `. You borrowed <strong>${borrowed}</strong> bit${borrowed > 1 ? "s" : ""} → 2<sup>${borrowed}</sup> = <strong>${2 ** borrowed}</strong> subnets` : ""}</td></tr>
          <tr><th>Type</th><td colspan="2">${r.kind}</td></tr>
        </table></div>
        <p class="small"><span class="sn-net">■ network bits</span> &nbsp; <span class="sn-host">■ host bits</span>: network address = all host bits 0, broadcast = all host bits 1.</p>
        ${method}`;
    } catch (e) {
      out.innerHTML = `<p class="pg-error">${escapeHTML(e.message)}</p>`;
    }
  };
  input.addEventListener("input", draw);
  draw();
}

// ---------- OSI encapsulation stepper ----------
const LAYERS = [
  null,
  { n: 1, name: "Physical", pdu: "Bits", job: "Sends raw bits as electrical signals, light or radio waves. Defines cables, connectors, voltages.", eg: "Ethernet cables, fibre, Wi-Fi radio, RJ-45", dev: "Hub, repeater, cables" },
  { n: 2, name: "Data Link", pdu: "Frame", job: "Delivers frames to the next device on the same network using MAC addresses; detects errors with the FCS.", eg: "Ethernet, Wi-Fi (802.11), PPP, MAC addresses", dev: "Switch, bridge, NIC" },
  { n: 3, name: "Network", pdu: "Packet", job: "Logical (IP) addressing and choosing the best path (routing) between networks.", eg: "IP, ICMP (ping), routing protocols", dev: "Router, Layer 3 switch" },
  { n: 4, name: "Transport", pdu: "Segment", job: "End-to-end delivery between programs (port numbers), splitting data into segments, reliability and flow control.", eg: "TCP (reliable), UDP (fast)", dev: "(firewalls inspect ports)" },
  { n: 5, name: "Session", pdu: "Data", job: "Opens, manages and closes the conversation (session) between two applications.", eg: "NetBIOS, RPC, session checkpoints", dev: "" },
  { n: 6, name: "Presentation", pdu: "Data", job: "Translates, encrypts and compresses data so both sides understand it.", eg: "JPEG, MP3, ASCII, SSL/TLS encryption", dev: "" },
  { n: 7, name: "Application", pdu: "Data", job: "The network services that programs use directly.", eg: "HTTP, HTTPS, FTP, SMTP, DNS, DHCP", dev: "(gateways work up to here)" },
];

function pduBlocks(layer) {
  const data = `<span class="osi-blk osi-data">Data: "GET /index.html"</span>`;
  if (layer >= 5) return data;
  const tcp = `<span class="osi-blk osi-l4">TCP hdr<small>ports 51000→80</small></span>`;
  if (layer === 4) return tcp + data;
  const ip = `<span class="osi-blk osi-l3">IP hdr<small>10.0.0.5→142.250.1.1</small></span>`;
  if (layer === 3) return ip + tcp + data;
  const eth = `<span class="osi-blk osi-l2">Eth hdr<small>MAC src→dst</small></span>`;
  const fcs = `<span class="osi-blk osi-l2">FCS<small>error check</small></span>`;
  if (layer === 2) return eth + ip + tcp + data + fcs;
  return `<span class="osi-blk osi-bits">01001000 01010100 01010100 01010000 00101111 00110001 …</span>`;
}

function osiPlayground(el) {
  let step = 0; // 0-6 sender going down (L7→L1), 7-13 receiver going up (L1→L7)
  el.innerHTML = `
    <div class="pg-head">📦 Encapsulation: follow a web request down the sender's layers and up the receiver's</div>
    <div class="osi-wrap">
      <ol class="osi-stack" reversed></ol>
      <div class="osi-right">
        <p class="osi-where"></p>
        <div class="osi-pdu"></div>
        <div class="osi-info"></div>
      </div>
    </div>
    <div class="row"><button class="btn osi-prev">◀ Back</button><button class="btn btn-primary osi-next">Next ▶</button></div>`;
  const stack = el.querySelector(".osi-stack");
  const draw = () => {
    const sending = step < 7;
    const layer = sending ? 7 - step : step - 6;
    const L = LAYERS[layer];
    stack.innerHTML = [7, 6, 5, 4, 3, 2, 1].map((n) => `<li class="${n === layer ? "on" : ""}" data-n="${n}"><b>${n}</b> ${LAYERS[n].name}</li>`).join("");
    el.querySelector(".osi-where").innerHTML = sending
      ? `<strong>Sender</strong>, layer ${layer} (${L.name}): ${layer >= 5 ? "the data is prepared" : layer === 1 ? "the frame is sent as bits on the wire" : "a header is <strong>added</strong> (encapsulation)"}`
      : `<strong>Receiver</strong>, layer ${layer} (${L.name}): ${layer === 1 ? "bits arrive and are rebuilt into a frame" : layer >= 5 ? "the data reaches the application" : "the header is read and <strong>removed</strong> (de-encapsulation)"}`;
    el.querySelector(".osi-pdu").innerHTML = `<div class="osi-pdu-name">PDU: <strong>${L.pdu}</strong></div><div class="osi-blocks">${pduBlocks(layer)}</div>`;
    el.querySelector(".osi-info").innerHTML = `<p><strong>Job:</strong> ${L.job}</p><p><strong>Examples:</strong> ${L.eg}</p>${L.dev ? `<p><strong>Devices:</strong> ${L.dev}</p>` : ""}`;
    el.querySelector(".osi-prev").disabled = step === 0;
    el.querySelector(".osi-next").textContent = step === 13 ? "Start again ↺" : "Next ▶";
  };
  el.querySelector(".osi-prev").addEventListener("click", () => { step = Math.max(0, step - 1); draw(); });
  el.querySelector(".osi-next").addEventListener("click", () => { step = step === 13 ? 0 : step + 1; draw(); });
  stack.addEventListener("click", (e) => {
    const li = e.target.closest("li");
    if (li) { step = step < 7 ? 7 - +li.dataset.n : 6 + +li.dataset.n; draw(); }
  });
  draw();
}

// ---------- Hub vs switch ----------
const PCS = [
  { name: "A", mac: "00-1A-2B-00-00-0A", port: 1 },
  { name: "B", mac: "00-1A-2B-00-00-0B", port: 2 },
  { name: "C", mac: "00-1A-2B-00-00-0C", port: 3 },
  { name: "D", mac: "00-1A-2B-00-00-0D", port: 4 },
];
const BCAST = "FF-FF-FF-FF-FF-FF";

export function deliver(mode, table, src, dst) {
  // Returns which ports the frame goes out of, and updates the switch's MAC table.
  const s = PCS.find((p) => p.name === src);
  const others = PCS.filter((p) => p.name !== src).map((p) => p.port);
  if (mode === "hub") return { out: others, why: "A hub repeats every signal out of every other port. It doesn't read addresses." };
  const learned = table[s.mac] === undefined;
  table[s.mac] = s.port;
  const learnText = learned ? `It learns that ${s.mac} (PC ${src}) is on port ${s.port}. ` : "";
  if (dst === "ALL") return { out: others, why: learnText + "The destination is the broadcast address, so the switch floods it out of every other port." };
  const d = PCS.find((p) => p.name === dst);
  if (table[d.mac] !== undefined) return { out: [table[d.mac]], why: learnText + `${d.mac} is in its MAC table on port ${table[d.mac]}, so the frame goes out of that port only.` };
  return { out: others, why: learnText + `${d.mac} isn't in its table yet, so it floods the frame out of every other port (unknown unicast).` };
}

function switchingPlayground(el) {
  let mode = "switch";
  let table = {};
  let last = null;
  el.innerHTML = `
    <div class="pg-head">🔀 Hub vs switch: send frames and see who receives them</div>
    <div class="km-controls">
      <div class="km-seg" role="group" aria-label="Device"><button data-mode="hub">Hub</button><button data-mode="switch">Switch</button></div>
      <label class="sw-sel">From <select class="sw-src">${PCS.map((p) => `<option>${p.name}</option>`).join("")}</select></label>
      <label class="sw-sel">To <select class="sw-dst">${PCS.map((p, i) => `<option ${i === 2 ? "selected" : ""}>${p.name}</option>`).join("")}<option value="ALL">Everyone (broadcast)</option></select></label>
      <button class="btn btn-primary sw-send">Send frame</button>
      <button class="btn-link sw-clear">Reset</button>
    </div>
    <div class="sw-pcs"></div>
    <p class="sw-why"></p>
    <div class="sw-table"></div>`;
  const $ = (s) => el.querySelector(s);
  const draw = () => {
    el.querySelectorAll("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === mode)));
    $(".sw-pcs").innerHTML = `<div class="sw-dev">${mode === "hub" ? "HUB (layer 1)" : "SWITCH (layer 2)"}</div>` + PCS.map((p) => {
      let state = "", label = "idle";
      if (last) {
        if (p.name === last.src) { state = "src"; label = "sent it"; }
        else if (last.out.includes(p.port)) {
          const forMe = last.dst === "ALL" || last.dst === p.name;
          state = forMe ? "ok" : "drop";
          label = forMe ? "received ✓" : "received, discarded (not my MAC)";
        } else { label = "nothing arrives"; }
      }
      return `<div class="sw-pc ${state}"><strong>PC ${p.name}</strong><span>port ${p.port}</span><code>${p.mac}</code><em>${label}</em></div>`;
    }).join("");
    $(".sw-why").innerHTML = last ? last.why : "Choose who sends to whom, then press <strong>Send frame</strong>.";
    const rows = Object.entries(table);
    $(".sw-table").innerHTML = mode === "hub" ? `<p class="small muted">A hub has no MAC table: every PC shares one collision domain, and all bandwidth is shared.</p>`
      : `<p class="small"><strong>Switch MAC address table</strong> ${rows.length ? "" : "(empty: the switch hasn't learned anything yet)"}</p>${rows.length ? `<table class="tt"><tr><th>MAC address</th><th>Port</th></tr>${rows.map(([m, p]) => `<tr><td><code>${m}</code></td><td>${p}</td></tr>`).join("")}</table>` : ""}`;
  };
  el.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => { mode = b.dataset.mode; table = {}; last = null; draw(); }));
  $(".sw-send").addEventListener("click", () => {
    const src = $(".sw-src").value, dst = $(".sw-dst").value;
    if (src === dst) { $(".sw-why").textContent = "Pick a different destination: a PC doesn't send to itself."; return; }
    const r = deliver(mode, table, src, dst);
    const dstMac = dst === "ALL" ? BCAST : PCS.find((p) => p.name === dst).mac;
    last = { src, dst, out: r.out, why: `Frame from ${src} to <code>${dstMac}</code>: ${r.why}` };
    draw();
  });
  $(".sw-clear").addEventListener("click", () => { table = {}; last = null; draw(); });
  draw();
}

// ---------- Topology: break things and see what still works ----------
const TOPO = {
  bus: {
    nodes: { T1: [40, 110, "tap"], T2: [110, 110, "tap"], T3: [180, 110, "tap"], T4: [250, 110, "tap"], T5: [320, 110, "tap"],
      A: [40, 45, "pc"], B: [110, 175, "pc"], C: [180, 45, "pc"], D: [250, 175, "pc"], E: [320, 45, "pc"] },
    links: [["T1", "T2", "bb"], ["T2", "T3", "bb"], ["T3", "T4", "bb"], ["T4", "T5", "bb"], ["A", "T1"], ["B", "T2"], ["C", "T3"], ["D", "T4"], ["E", "T5"]],
    note: "One backbone cable with a terminator at each end. Click a backbone segment: a break leaves unterminated ends, signals bounce back, and the <strong>whole network</strong> fails.",
  },
  star: {
    nodes: { HUB: [180, 110, "hub"], A: [180, 25, "pc"], B: [265, 75, "pc"], C: [240, 185, "pc"], D: [120, 185, "pc"], E: [95, 75, "pc"] },
    links: [["HUB", "A"], ["HUB", "B"], ["HUB", "C"], ["HUB", "D"], ["HUB", "E"]],
    note: "Every PC has its own cable to a central switch or hub. Cut one cable and only that PC is cut off. But if the centre fails, everything fails.",
  },
  ring: {
    nodes: { A: [180, 25, "pc"], B: [265, 85, "pc"], C: [232, 185, "pc"], D: [128, 185, "pc"], E: [95, 85, "pc"] },
    links: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "E"], ["E", "A"]],
    note: "Data travels one way round the ring, passed from PC to PC. One broken cable or one failed PC breaks the ring for everyone, unless it's a dual ring.",
  },
  mesh: {
    nodes: { A: [180, 25, "pc"], B: [265, 85, "pc"], C: [232, 185, "pc"], D: [128, 185, "pc"], E: [95, 85, "pc"] },
    links: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "E"], ["E", "A"], ["A", "C"], ["A", "D"], ["B", "D"], ["B", "E"], ["C", "E"]],
    note: "A full mesh: every PC is wired to every other one, n(n−1)/2 = 10 cables for 5 PCs. Very reliable, because there's always another path, but expensive.",
  },
};

export function topologyStatus(kind, failedNodes, cutLinks) {
  const t = TOPO[kind];
  const pcs = Object.keys(t.nodes).filter((k) => t.nodes[k][2] === "pc" && !failedNodes.has(k));
  const allPcs = Object.keys(t.nodes).filter((k) => t.nodes[k][2] === "pc");
  const totalPairs = (allPcs.length * (allPcs.length - 1)) / 2;
  // Whole-network failures that a plain graph search wouldn't capture.
  const bbCut = kind === "bus" && t.links.some((l, i) => l[2] === "bb" && cutLinks.has(i));
  const ringBroken = kind === "ring" && (cutLinks.size > 0 || failedNodes.size > 0);
  if (bbCut || ringBroken) return { ok: 0, total: totalPairs };
  const adj = {};
  t.links.forEach(([a, b], i) => {
    if (cutLinks.has(i) || failedNodes.has(a) || failedNodes.has(b)) return;
    (adj[a] ||= []).push(b); (adj[b] ||= []).push(a);
  });
  const comp = {};
  let c = 0;
  for (const start of Object.keys(t.nodes)) {
    if (comp[start] !== undefined || failedNodes.has(start)) continue;
    const q = [start]; comp[start] = c;
    while (q.length) for (const n of adj[q.shift()] || []) if (comp[n] === undefined) { comp[n] = c; q.push(n); }
    c++;
  }
  let ok = 0;
  for (let i = 0; i < pcs.length; i++) for (let j = i + 1; j < pcs.length; j++) if (comp[pcs[i]] === comp[pcs[j]]) ok++;
  return { ok, total: totalPairs };
}

function topologyPlayground(el) {
  let kind = "star";
  let failed = new Set(), cut = new Set();
  el.innerHTML = `
    <div class="pg-head">🕸️ Topologies: click a cable to cut it, or a device to switch it off</div>
    <div class="km-seg" role="group" aria-label="Topology">${Object.keys(TOPO).map((k) => `<button data-k="${k}">${k[0].toUpperCase() + k.slice(1)}</button>`).join("")}</div>
    <svg class="topo-svg" viewBox="0 0 360 215" role="img" aria-label="Network diagram"></svg>
    <p class="km-answer topo-score"></p>
    <p class="small topo-note"></p>
    <button class="btn-link topo-fix">Repair everything</button>`;
  const svg = el.querySelector(".topo-svg");
  const draw = () => {
    const t = TOPO[kind];
    el.querySelectorAll("[data-k]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.k === kind)));
    const N = t.nodes;
    const lines = t.links.map(([a, b, type], i) => {
      const [x1, y1] = N[a], [x2, y2] = N[b];
      const isCut = cut.has(i);
      return `<g class="topo-link ${isCut ? "cut" : ""} ${type === "bb" ? "bb" : ""}" data-i="${i}">
        <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="hit"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="vis"/>
        ${isCut ? `<text x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 + 4}" class="topo-x">✕</text>` : ""}</g>`;
    }).join("");
    const terms = kind === "bus" ? `<rect x="14" y="104" width="10" height="12" class="topo-term"/><rect x="336" y="104" width="10" height="12" class="topo-term"/>` : "";
    const nodes = Object.entries(N).map(([k, [x, y, type]]) => {
      if (type === "tap") return `<circle cx="${x}" cy="${y}" r="3" class="topo-tap"/>`;
      const off = failed.has(k);
      const label = type === "hub" ? "Switch" : `PC ${k}`;
      return `<g class="topo-node ${type} ${off ? "off" : ""}" data-n="${k}"><rect x="${x - 24}" y="${y - 14}" width="48" height="28" rx="6"/><text x="${x}" y="${y + 4}">${off ? "OFF" : label}</text></g>`;
    }).join("");
    svg.innerHTML = lines + terms + nodes;
    const r = topologyStatus(kind, failed, cut);
    el.querySelector(".topo-score").innerHTML = `<strong>${r.ok} of ${r.total}</strong> pairs of computers can still communicate${r.ok === r.total ? " ✓" : r.ok === 0 ? " ✗ network down" : ""}`;
    el.querySelector(".topo-note").innerHTML = t.note;
    svg.querySelectorAll(".topo-link").forEach((g) => g.addEventListener("click", () => { const i = +g.dataset.i; cut.has(i) ? cut.delete(i) : cut.add(i); draw(); }));
    svg.querySelectorAll(".topo-node").forEach((g) => g.addEventListener("click", () => { const n = g.dataset.n; failed.has(n) ? failed.delete(n) : failed.add(n); draw(); }));
  };
  el.querySelectorAll("[data-k]").forEach((b) => b.addEventListener("click", () => { kind = b.dataset.k; failed = new Set(); cut = new Set(); draw(); }));
  el.querySelector(".topo-fix").addEventListener("click", () => { failed = new Set(); cut = new Set(); draw(); });
  draw();
}

export { subnetPlayground, osiPlayground, switchingPlayground, topologyPlayground };
