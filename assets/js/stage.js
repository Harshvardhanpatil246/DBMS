/*
 * DBMS Visual Guide: drawing engine (Stage) and voice narration (Narrator).
 * Adapted from the CN Visual Guide engine (same author). A lesson = { build(stage), steps: [{ run(stage, animate) }] };
 * app.js replays earlier steps instantly and animates the current one.
 */
const SVGNS = 'http://www.w3.org/2000/svg';

function el(tag, attrs = {}, parent) {
  const e = document.createElementNS(SVGNS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
function txt(parent, x, y, s, attrs = {}) {
  const t = el('text', { x, y, 'text-anchor': 'middle', ...attrs }, parent);
  t.textContent = s;
  return t;
}

/* DBMS pronunciation rules: applied before the general rules in Narrator.speakable() */
const ORD = { 1: 'first', 2: 'second', 3: 'third', 4: 'fourth', 5: 'fifth' };
const DBMS_SAY = [
  [/\bRDBMSs?\b/g, m => m.endsWith('s') ? "R D B M S's" : 'R D B M S'],
  [/\bDBMSs?\b/g, m => m.endsWith('s') ? "D B M S's" : 'D B M S'],
  [/\bDBAs?\b/g, m => m.endsWith('s') ? "D B A's" : 'D B A'],
  [/\bB\+ ?trees?\b/gi, m => /s$/i.test(m) ? 'B plus trees' : 'B plus tree'],
  [/\bB-trees?\b/gi, m => /s$/i.test(m) ? 'B trees' : 'B tree'],
  [/\b([1-5])NF\b/g, (m, d) => ORD[d] + ' normal form'],
  [/\bBCNF\b/g, 'B C N F'],
  [/\bNoSQL\b/gi, 'No S Q L'],
  [/\bE-?R\b(?= (model|diagram|diagrams))/g, 'E R'],
  [/\bEER\b/g, 'E E R'],
  [/\bFDs\b/g, "F D's"], [/\bFD\b/g, 'F D'],
  [/\bPK\b/g, 'primary key'], [/\bFK\b/g, 'foreign key'],
  [/\bAVG\b/g, 'average'], [/COUNT\(\*\)/g, 'count star'],
  [/\b2PL\b/g, 'two-phase locking'], [/\bJSON\b/g, 'jason'],
  [/\bSQLite\b/g, 'S Q L lite'],
  [/\bSUM\b/g, 'sum'], [/\bMIN\b/g, 'min'], [/\bMAX\b/g, 'max'], [/\bIT\b/g, 'I T'], [/\bNULLs\b/g, 'NULL values'],
  [/\bVARCHAR2\b/g, 'var char 2'], [/\bN?VARCHAR\b/g, m => (m[0] === 'N' ? 'N ' : '') + 'var char'], [/\bInnoDB\b/g, 'inno D B'],
  [/\bNVL2\b/g, 'N V L 2'], [/\bNVL\b/g, 'N V L'], [/\bIFNULL\b/g, 'if null'], [/\bISNULL\b/g, 'is null'], [/\bNULLIF\b/g, 'null if'],
  [/\bUPSERTs?\b/gi, m => /s$/i.test(m) ? 'up-serts' : 'up-sert'],
  [/\bCTEs\b/g, "C T E's"], [/\bCTE\b/g, 'C T E'], [/\b([a-z])\.([a-z_]{2,})\b/g, '$1 dot $2'],
  [/\bAS\b/g, 'as'], [/\bDESC\b/g, 'descending'], [/\bASC\b/g, 'ascending'], [/\bILIKE\b/g, 'I like'], [/\b(IBPS|SBI) SO\b/g, (m, x) => x.split('').join(' ') + ' S O'], [/\bANSI[-/ ]SPARC\b/g, 'an-see spark'], [/\bANSI\b/g, 'an-see'],
  [/\bcs_students\b/g, 'C S students'], [/\bdept\b/g, 'department'], [/\bdept_id\b/g, 'department I D'], [/\bemp_id\b/g, 'employee I D'], [/\binst_id\b/g, 'instructor I D'], [/\bacc_no\b/g, 'account number'], [/\broll_no\b/g, 'roll number'], [/\b([a-z]+)_ids?\b/g, (m, w) => w + (m.endsWith('s') ? " I D's" : ' I D')], [/\b([a-z]+)_([a-z]+)\b/g, '$1 $2'],
  [/\b([1-3])-tier\b/gi, (m, d) => ['one', 'two', 'three'][d - 1] + ' tier'], [/\bOODBMS\b/g, 'O O D B M S'], [/\bORDBMS\b/g, 'O R D B M S'],
  [/π/g, ' pi '], [/σ/g, ' sigma '], [/⋈/g, ' join '], [/∪/g, ' union '], [/∩/g, ' intersect '], [/ρ/g, ' rho '],
];

class Stage {
  constructor(svg) {
    this.svg = svg;
    this.dead = false;
    this.speed = 1;
    this.items = {};
    svg.innerHTML = '';
    this.L = {};
    ['areas', 'links', 'nodes', 'tags', 'packets'].forEach(n => (this.L[n] = el('g', {}, svg)));
  }
  _reg(id, g, x, y) {
    g.classList.add('item');
    this.items[id] = { g, x, y };
    return g;
  }
  _fit(g, padX = 10, padY = 6) {
    const t = g.querySelector('text');
    const r = g.querySelector('rect');
    if (!t || !r) return;
    const b = t.getBBox();
    const w = Math.max(b.width + padX * 2, r.dataset.minw ? +r.dataset.minw : 0);
    const h = b.height + padY * 2;
    r.setAttribute('x', -w / 2);
    r.setAttribute('y', -h / 2);
    r.setAttribute('width', w);
    r.setAttribute('height', h);
  }
  p(ref) {
    if (Array.isArray(ref)) return ref;
    const it = this.items[ref];
    if (!it) throw new Error('Unknown item: ' + ref);
    return [it.x, it.y];
  }
  node(id, x, y, icon, label, o = {}) {
    const w = o.w || 96, h = o.h || 72;
    const g = el('g', { transform: `translate(${x},${y})`, class: 'node' }, this.L.nodes);
    el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 16, class: 'node-box' }, g);
    txt(g, 0, 2, icon, { class: 'node-icon', 'font-size': o.iconSize || 32 });
    if (label) label.split('\n').forEach((ln, i) => txt(g, 0, h / 2 + 20 + i * 17, ln, { class: 'node-label' }));
    return this._reg(id, g, x, y);
  }
  area(id, x, y, w, h, title, icons) {
    const g = el('g', { transform: `translate(${x},${y})` }, this.L.areas);
    el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 14, class: 'area-box' }, g);
    txt(g, 0, -h / 2 + 18, title, { class: 'area-title' });
    txt(g, 0, 14, icons, { 'font-size': 26, class: 'node-icon' });
    return this._reg(id, g, x, y);
  }
  /* Filled coloured bar with a centred label (used for layer stacks) */
  bar(id, x, y, w, h, label, color = '#334155') {
    const g = el('g', { transform: `translate(${x},${y})`, class: 'bar' }, this.L.areas);
    el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 9, fill: color }, g);
    txt(g, 0, 1, label, { class: 'bar-text' });
    return this._reg(id, g, x, y);
  }
  /* Dashed circle with a label on top (used for coverage areas / range) */
  ring(id, x, y, r, label, color = '#6366f1') {
    const g = el('g', { transform: `translate(${x},${y})` }, this.L.areas);
    el('circle', { cx: 0, cy: 0, r, fill: color, 'fill-opacity': 0.08, stroke: color, 'stroke-width': 2, 'stroke-dasharray': '7 6' }, g);
    if (label) txt(g, 0, -r + 18, label, { class: 'area-title', style: `fill:${color}` });
    return this._reg(id, g, x, y);
  }
  link(id, a, b, o = {}) {
    const A = this.p(a), B = this.p(b);
    const len = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const ln = el('line', { x1: A[0], y1: A[1], x2: B[0], y2: B[1], class: 'link' + (o.dashed ? ' dashed' : '') }, this.L.links);
    ln.style.setProperty('--len', len);
    this.items[id] = { g: ln, x: (A[0] + B[0]) / 2, y: (A[1] + B[1]) / 2 };
    return ln;
  }
  tag(id, x, y, text, cls = '') {
    const g = el('g', { transform: `translate(${x},${y})`, class: 'tag ' + cls }, this.L.tags);
    el('rect', { rx: 9, class: 'tag-bg' }, g);
    txt(g, 0, 1, text, { class: 'tag-text' });
    this._reg(id, g, x, y);
    this._fit(g);
    return g;
  }
  packet(id, label, color = '#38bdf8') {
    const g = el('g', { transform: 'translate(-200,-200)', class: 'packet' }, this.L.packets);
    const r = el('rect', { rx: 7, fill: color }, g);
    r.dataset.minw = 40;
    txt(g, 0, 1, label);
    this._reg(id, g, -200, -200);
    this._fit(g, 8, 6);
    return g;
  }
  show(id, on = true) { this.items[id].g.classList.toggle('on', on); }
  hide(id) { this.show(id, false); }
  hl(id, on = true) { this.items[id].g.classList.toggle('hl', on); }
  at(id, ref) {
    const [x, y] = this.p(ref);
    const it = this.items[id];
    it.x = x; it.y = y;
    it.g.setAttribute('transform', `translate(${x},${y})`);
  }
  setText(id, s) {
    const g = this.items[id].g;
    g.querySelector('text').textContent = s;
    this._fit(g, g.classList.contains('packet') ? 8 : 10, 6);
  }
  wait(ms, anim) {
    if (!anim || this.dead) return Promise.resolve();
    return new Promise(r => setTimeout(r, ms / this.speed));
  }
  /* Move an item along a path of points or item ids. */
  move(id, path, ms, anim) {
    const pts = path.map(r => this.p(r));
    if (!anim || this.dead) { this.at(id, pts[pts.length - 1]); return Promise.resolve(); }
    const segs = [];
    let total = 0;
    for (let i = 1; i < pts.length; i++) {
      const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      segs.push(d); total += d;
    }
    const dur = ms / this.speed;
    const start = performance.now();
    return new Promise(res => {
      const frame = now => {
        if (this.dead) return res();
        const t = Math.min(1, (now - start) / dur);
        const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        let d = e * total, i = 0;
        while (i < segs.length - 1 && d > segs[i]) { d -= segs[i]; i++; }
        const f = segs[i] ? d / segs[i] : 1;
        const a = pts[i], b = pts[i + 1] || a;
        this.at(id, [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]);
        if (t < 1) requestAnimationFrame(frame); else res();
      };
      requestAnimationFrame(frame);
    });
  }
}

/* ---- Relation (table) drawing: header + rows, with row / column highlighting ----
 * s.grid(id, cx, top, { title, cols: [...], rows: [[...], ...], w: [colWidths] | 90, rh: 32, key: [colIdx], fk: [colIdx], hide: [rowIdx] })
 *   cx = centre x, top = y of the header's top edge. The whole table is one item (hidden until s.show(id)).
 *   Each row is also an item: '<id>.<rowIndex>' (rows listed in hide stay hidden until s.show).
 * s.cell(id, r, c, text)   change a cell (r = -1 for the header)
 * s.mark(ref, state)       state: 'hl' | 'good' | 'bad' | 'dim' | 'new' | null  (ref = a grid id or a row id)
 * s.col(id, c, state)      state: 'hl' | 'dim' | null  (highlights or dims a whole column)
 */
Stage.prototype.grid = function (id, cx, top, o) {
  const cols = o.cols, rows = o.rows || [], rh = o.rh || 32;
  const w = Array.isArray(o.w) ? o.w : cols.map(() => o.w || 90);
  const W = w.reduce((a, b) => a + b, 0);
  const g = el('g', { transform: `translate(${cx - W / 2},${top})`, class: 'grid' }, this.L.nodes);
  if (o.title) txt(g, W / 2, -10, o.title, { class: 'grid-title' });
  const xs = []; let x = 0; w.forEach(v => { xs.push(x); x += v; });
  const cellsOf = [];
  const drawRow = (vals, rowY, cls) => {
    const rg = el('g', { transform: `translate(0,${rowY})`, class: cls }, g);
    cellsOf.push(vals.map((v, c) => {
      const cg = el('g', { class: 'gcell c' + c }, rg);
      el('rect', { x: xs[c], y: 0, width: w[c], height: rh }, cg);
      const extra = cls === 'ghead' ? ((o.key || []).includes(c) ? ' gkey' : '') + ((o.fk || []).includes(c) ? ' gfk' : '') : '';
      return txt(cg, xs[c] + w[c] / 2, rh / 2 + 1, String(v ?? ''), { class: 'gtext' + extra });
    }));
    return rg;
  };
  drawRow(cols, 0, 'ghead');
  this._reg(id, g, cx, top + rh * (rows.length + 1) / 2);
  rows.forEach((r, i) => {
    const rg = drawRow(r, rh * (i + 1), 'grow');
    this.items[id + '.' + i] = { g: rg, x: cx, y: top + rh * (i + 1) + rh / 2 };
    if ((o.hide || []).includes(i)) rg.classList.add('item');
  });
  (this.cells || (this.cells = {}))[id] = cellsOf;
  Object.assign(this.items[id], { w: W, h: rh * (rows.length + 1), top });
  return g;
};
/* Re-measure every tag and packet box (call after the web font has loaded: text widths change) */
Stage.prototype.refit = function () {
  Object.values(this.items).forEach(it => {
    const g = it.g;
    if (g && g.classList && (g.classList.contains('tag') || g.classList.contains('packet'))) this._fit(g, g.classList.contains('packet') ? 8 : 10, 6);
  });
};
Stage.prototype.cell = function (id, r, c, s) { this.cells[id][r + 1][c].textContent = String(s); };
Stage.prototype.mark = function (ref, state) {
  const g = this.items[ref].g;
  ['hl', 'good', 'bad', 'dim', 'new'].forEach(k => g.classList.toggle('is-' + k, k === state));
};
Stage.prototype.col = function (id, c, state) {
  this.items[id].g.querySelectorAll('.gcell.c' + c).forEach(cg => {
    cg.classList.toggle('col-hl', state === 'hl');
    cg.classList.toggle('col-dim', state === 'dim');
  });
};

/*
 * Voice narration using the browser's built-in speech (Web Speech API).
 * Prefers natural Indian-English voices (Edge: "Neerja" / "Prabhat"; Windows: "Heera" / "Ravi").
 */
const Narrator = {
  supported: typeof window !== 'undefined' && 'speechSynthesis' in window,
  on: localStorage.getItem('dbms-voice-on') !== '0',
  voiceName: localStorage.getItem('dbms-voice-name') || '',
  voices: [],
  owner: null,
  seq: 0,
  log: [],
  listeners: [],
  active() { return this.on && this.supported; },
  score(v) {
    let s = 0;
    if (v.lang === 'en-IN') s += 100;
    if (/natural|online/i.test(v.name)) s += 50;
    if (/neerja/i.test(v.name)) s += 10;
    if (/prabhat/i.test(v.name)) s += 8;
    if (/heera/i.test(v.name)) s += 4;
    if (/^en-GB/i.test(v.lang)) s += 20;
    return s;
  },
  load() {
    if (!this.supported) return;
    this.voices = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)).sort((a, b) => this.score(b) - this.score(a));
    this.listeners.forEach(f => f());
  },
  pick() { return this.voices.find(v => v.name === this.voiceName) || this.voices[0] || null; },
  setOn(v) {
    this.on = v;
    localStorage.setItem('dbms-voice-on', v ? '1' : '0');
    if (!v) this.stop();
    this.listeners.forEach(f => f());
  },
  setVoice(name) { this.voiceName = name; localStorage.setItem('dbms-voice-name', name); },
  /* Turn caption HTML into text that sounds right when spoken */
  speakable(html) {
    let t = html.replace(/<[^>]+>/g, '').replace(/&amp;/g, ' and ').replace(/&lt;/g, ' less than ').replace(/&gt;/g, ' greater than ');
    const rep = [
      ...DBMS_SAY,
      [/\b(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\b/g, '$1 dot $2 dot $3 dot $4'], [/\b169\.254\b/g, '169 dot 254'], [/\bA records?\b/g, m => m.endsWith('s') ? 'ay records' : 'ay record'], [/\bwww\./gi, 'W W W dot '], [/\bwww\b/gi, 'W W W'], [/\bQoS\b/g, 'Q O S'], [/\bD-?DoS\b/g, 'D doss'], [/\bDoS\b/g, 'doss'], [/\bDNSSEC\b/g, 'D N S sec'], [/\bOWASP\b/g, 'oh wasp'], [/\bDKIM\b/g, 'D kim'], [/\bDMARC\b/g, 'D marc'], [/\bPOP3S\b/g, 'POP 3 S'], [/\bSTARTTLS\b/g, 'start T L S'], [/\bsshd\b/g, 'S S H D'], [/\bnslookup\b/gi, 'N S lookup'], [/\bip a\b/g, 'I P A'], [/\bip (address|addr|neigh|link)\b/g, 'I P $1'], [/\bnc\b/g, 'N C'], [/\bgetmac\b/gi, 'get mac'], [/\bpathping\b/gi, 'path ping'], [/\bResolve-DnsName\b/g, 'Resolve DNS Name'], [/\btask(list|kill)\b/gi, 'task $1'], [/\bhostname\b/gi, 'host name'], [/\bGET\b/g, 'get'], [/\bPUT\b/g, 'put'], [/\bAPIs\b/g, "A P I's"], [/\bgRPC\b/g, 'G R P C'], [/\bGraphQL\b/g, 'graph Q L'], [/\bHTML5\b/g, 'H T M L 5'], [/\bssthresh\b/g, 'slow start threshold'], [/\bNewReno\b/g, 'New Reno'], [/\bkbps\b/gi, 'kilobits per second'], [/\bKB\b/g, 'kilobytes'], [/\bJWTs\b/g, "J W T's"], [/\bHttpOnly\b/gi, 'H T T P only'], [/\bSameSite\b/g, 'Same Site'], [/\bSHA-?(\d+)\b/g, 'shah $1'], [/\bSHA\b/g, 'shah'],  [/\b3DES\b/g, 'triple D E S'], [/\bbcrypt\b/gi, 'B crypt'], [/\bHMAC\b/g, 'H mac'], [/\bArgon2(id)?\b/g, (m, x) => x ? 'Argon 2 I D' : 'Argon 2'],
      [/\bDHCPv6\b/g, 'D H C P v 6'], [/\bNginx\b/gi, 'engine x'], [/\bDDoS\b/g, 'D doss'], [/\bETags?\b/g, m => m.endsWith('s') ? 'E tags' : 'E tag'], [/\btrace(rt|route)\b/gi, 'trace route'], [/\bASes\b/g, "A S's"], [/\bAS\b/g, 'A S'], [/\bQUIC\b/g, 'quick'], [/\bHTTP\/(\d)\b/g, 'H T T P $1'], [/\bSYN-ACK\b/g, 'sin ack'], [/\bSYNs\b/g, 'sins'], [/\bSYN\b/g, 'sin'], [/\bFIN-WAIT-(\d)\b/g, 'fin wait $1'], [/\bFIN\b/g, 'fin'], [/\bRST\b/g, 'reset'], [/\bTIME[-_]WAIT\b/g, 'time wait'], [/\bCLOSE[-_]WAIT\b/g, 'close wait'], [/\bCSMA\/CD\b/g, 'C S M A C D'], [/\bCSMA\/CA\b/g, 'C S M A C A'], [/\bCSMA\b/g, 'C S M A'], [/\b802\.(\d+)\b/g, 'eight oh two dot $1'], [/\bACKs?\b/g, m => m.length > 3 ? 'acks' : 'ack'], [/\bMbps\b/g, 'megabits per second'], [/\bGbps\b/g, 'gigabits per second'], [/\backed\b/gi, 'acknowledged'], [/\bNAK\b/g, 'nak'], [/\bSACK\b/g, 'sack'], [/\brwnd\b/g, 'receive window'], [/\bcwnd\b/g, 'congestion window'], [/\bRIP\b/g, 'rip'], [/\bip route\b/g, 'I P route'], [/\bXOR(ed)?\b/g, 'ex-or$1'], [/\bVLANs?\b/g, m => m.endsWith('s') ? "V LAN's" : 'V LAN'], [/\bNAT64\b/g, 'N A T 64'], [/\bVoIP\b/g, 'voice over I P'], [/\bnetstat\b/gi, 'net stat'], [/\blsof\b/gi, 'L S O F'], [/\bss\b/g, 'S S'], [/\blocalhost\b/gi, 'local host'], [/\bPostgreSQL\b/g, 'Postgres Q L'], [/\bVite\b/g, 'veet'], [/\bRJ-?(\d+)\b/g, 'R J $1'], [/\bCat ?(\d)([ae])\b/g, 'Cat $1 $2'], [/\bAPNIC\b/g, 'A P NIC'], [/\bCIDR\b/g, 'cider'], [/\bSLAAC\b/g, 'slack'],
      [/\bIPv4\b/g, 'I P v 4'], [/\bIPv6\b/g, 'I P v 6'], [/\bipconfig\b/gi, 'I P config'], [/\bifconfig\b/gi, 'I F config'],
      [/\be\.g\./gi, 'for example'], [/\bi\.e\./gi, 'that is'], [/\bvs\.?(?=\s)/gi, 'versus'], [/\betc\./gi, 'etcetera'],
      [/→/g, ' to '], [/↔/g, ' and '], [/⬆/g, ' goes up'], [/⬇/g, ' goes down'], [/\bP-L-M-W\b/g, 'P, L, M, W'],
      [/#(\d)/g, 'number $1'], [/\bIEEE\b/g, 'I triple E'], [/\bPCs\b/g, "P C's"], [/\bATMs\b/g, "A T M's"], [/\bLANs\b/g, "L A N's"],
      [/\bTCP\/IP\b/g, 'T C P I P'], [/\bPDUs?\b/g, 'P D U'], [/\bCRC\b/g, 'C R C'], [/\bUTF-8\b/g, 'U T F 8'], [/\bPOP3\b/g, 'POP 3'], [/\bRFCs\b/g, "R F C's"],
      [/\bFDDI\b/g, 'F D D I'], [/\bIPsec\b/g, 'I P sec'], [/\bVPNs\b/g, "V P N's"], [/×/g, ' times '], [/−/g, ' minus '],
      [/\bP2P\b/g, 'peer to peer'], [/\bWebRTC\b/g, 'Web R T C'], [/\bISO\b/g, 'I S O'], [/\bMySQL\b/g, 'My S Q L'],
      [/\bWANs\b/g, "W A N's"], [/\bMANs\b/g, "M A N's"], [/\bISPs\b/g, "I S P's"], [/\bBSNL\b/g, 'B S N L'],
      [/ = /g, ' is '], [/ \+ /g, ' plus '], [/ \/ /g, ' or '], [/(\d+) m\b/g, '$1 metres'],
    ];
    rep.forEach(([a, b]) => { t = t.replace(a, b); });
    ['WLAN', 'LAN', 'WAN', 'MAN', 'PAN', 'CAN', 'SAN', 'GAN', 'ISP', 'ATM', 'HTTPS', 'HTTP', 'TCP', 'UDP', 'IP', 'DNS', 'OSI', 'UPI', 'HR', 'PC', 'USB', 'VPN', 'CDN', 'API', 'SMTP', 'IMAP', 'FTP', 'SSH', 'DHCP', 'ICMP', 'ARP', 'IETF', 'RFC', 'SNMP', 'TLS', 'SSL', 'FCS', 'MTU', 'TTL', 'MSS', 'NAT', 'VPC', 'AWS', 'VLSM', 'OUI', 'NIC', 'NDP', 'IANA', 'APIPA', 'UTP', 'STP', 'LED', 'NAPT', 'CGNAT', 'CGN', 'PAT', 'ONT', 'ONU', 'DSL', 'AP', 'BGP', 'OSPF', 'CPU', 'IGP', 'EGP', 'ARQ', 'DIFS', 'SIFS', 'RTS', 'CTS', 'SFD', 'EIGRP', 'LSA', 'SPF', 'ASN', 'RTT', 'MX', 'NS', 'TXT', 'PTR', 'TC', 'AES', 'RSA', 'MD5', 'DES', 'CSRF', 'JWT', 'XSS', 'AIMD', 'BBR', 'ECN', 'ECE', 'CWR', 'HTML', 'AI', 'SFTP', 'SCP', 'TFTP', 'FTPS', 'SMTPS', 'IMAPS', 'MUA', 'MTA', 'HSTS', 'ID', 'CSSOM', 'CSS', 'URL', 'URLs', 'DMZ', 'ESP', 'AH', 'IKE', 'SQL', 'NIST', 'NGFW', 'WAF', 'OTP', 'MITM', 'DDL', 'DML', 'DCL', 'TCL', 'DQL', 'ER', 'ORM', 'JDBC', 'ODBC', 'CAP', 'OLTP', 'OLAP', 'WAL', 'MVCC', 'ISAM', 'IDs', 'CSV', 'UI', 'PDF', 'XML', 'IMS', 'CGPA', 'UGC', 'IBPS', 'NTA', 'HDFS', 'SSD', 'HDD', 'TCS', 'IFSC', 'LMRC']
      .forEach(a => { t = t.replace(new RegExp('\\b' + a + '\\b', 'g'), a.split('').join(' ')); });
    t = t.replace(/\b[A-Z]{4,}\b/g, w => w.toLowerCase());                 // "GOOD MORNING" → "good morning"
    t = t.replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu, ''); // drop emoji
    return t.replace(/\s+/g, ' ').trim();
  },
  /* Speak; resolves when finished (or stopped / failed) */
  say(html, rate = 1, owner = null) {
    if (!this.active()) return Promise.resolve('off');
    this.owner = owner;
    const my = ++this.seq;
    const text = this.speakable(html);
    speechSynthesis.cancel();
    return new Promise(res => {
      let done = false;
      // resolves with 'end' (finished), 'cancel' (stopped by us) or 'fail' (browser could not speak)
      const fin = kind => { if (!done) { done = true; clearTimeout(safety); this.log.push(kind); if (this.log.length > 20) this.log.shift(); res(kind); } };
      const safety = setTimeout(() => fin('end'), (5000 + text.length * 110) / rate); // in case "end" never fires
      setTimeout(() => {               // small gap after cancel(): Chrome can drop an utterance spoken immediately
        if (done) return;
        if (my !== this.seq) return fin('cancel');   // a newer say() or stop() came first
        const speakWith = (v, retry) => {
          const u = new SpeechSynthesisUtterance(text);
          if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-IN';
          u.rate = Math.max(0.5, Math.min(2, rate * 0.95));
          u.onend = () => fin('end');
          u.onerror = e => {
            if (e.error === 'interrupted' || e.error === 'canceled') return fin('cancel');
            // Online (natural) voice failed, e.g. network hiccup → retry once with the best offline voice
            const local = this.voices.find(x => x.localService);
            if (retry && v && !v.localService && local && my === this.seq) { this.log.push('retry-local'); return speakWith(local, false); }
            fin('fail:' + e.error);
          };
          speechSynthesis.speak(u);
        };
        speakWith(this.pick(), true);
      }, 60);
    });
  },
  stop() { this.seq++; if (this.supported) speechSynthesis.cancel(); this.owner = null; },
};
if (Narrator.supported) {
  Narrator.load();
  speechSynthesis.addEventListener('voiceschanged', () => Narrator.load());
  window.addEventListener('pagehide', () => speechSynthesis.cancel());
}
