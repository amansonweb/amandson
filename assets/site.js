/* Numbers you will want to update. Change a value, save, upload. */
const AMSON = {
  downloads: "10K",
  active: "3K",         // active users
  rating: "4.3",      // App Store rating, checked December 22, 2026
  ratings: "26"       // number of App Store ratings
};

{
const root = document.documentElement;
const $ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const touch = matchMedia("(pointer: coarse)").matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const tint = g => { const v = .5 + .5 * Math.sin(g * 6.5); return rgb([45,104,232], [139,180,255], v * v); };
const rnd = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
root.classList.add("js");

/* Dashed "to fill in" notes appear in previews, never on an amandson domain. */
if (!/(^|\.)amandson(software)?\.com$/.test(location.hostname)) root.classList.add("drafts");
$("[data-num]").forEach(e => e.textContent = AMSON[e.dataset.num]);

/* ---------- products, from products.js ---------- */
$("[data-products]").forEach(box => PRODUCTS.forEach((p, i) => {
  const card = document.createElement("a"), pic = document.createElement("div"), add = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls; e.textContent = text; card.append(e); };
  card.className = "card rv"; card.href = p.page; card.style.setProperty("--i", i % 3);
  pic.className = "pic";
  if (p.image) { const m = new Image(); m.src = p.image; m.alt = ""; m.loading = "lazy"; pic.append(m); }
  else if (p.scene) { const c = document.createElement("canvas"); c.dataset.scene = p.scene; c.setAttribute("aria-hidden", "true"); pic.append(c); }
  else { const n = document.createElement("span"); n.textContent = p.name; n.setAttribute("aria-hidden", "true"); pic.append(n); }
  card.append(pic); add("span", "status", p.status); add("h3", "", p.name); add("p", "lead", p.text); box.append(card);
}));
$("a.next[data-after]").forEach(a => {
  const at = PRODUCTS.findIndex(p => p.page.replace(/^#|\.html.*$/g, "") === a.dataset.after), next = PRODUCTS[(at + 1) % PRODUCTS.length];
  a.href = next.page; a.querySelector("span").textContent = next.name;
});

/* ---------- scenes ---------- */
/* the logo's ampersand, sampled into points */
const B = [[[88,108],[70.3,87.7],[52.7,67.3],[35,47]],[[35,47],[22,32],[31,11],[51,11]],[[51,11],[71,11],[77,34],[59,46]],[[59,46],[50.3,51.3],[41.7,56.7],[33,62]],[[33,62],[11,76],[14,109],[45,109]],[[45,109],[68,109],[84,91],[87,67]]];
const STEP = 60;
const LINE = B.flatMap(q => Array.from({ length: STEP }, (_, k) => { const t = k / STEP, u = 1 - t; return [0, 1].map(d => u*u*u*q[0][d] + 3*u*u*t*q[1][d] + 3*u*t*t*q[2][d] + t*t*t*q[3][d]); })).concat([[87, 67]]);
const poly = (c, pts) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); };
const rgb = (a, b, t) => `rgb(${a.map((v, i) => Math.round(mix(v, b[i], t))).join()})`;

const scenes = {
  /* The ampersand from the logo: draws itself once when the page opens, then stays still. */
  mark(c, w, h, s) {
    const n = LINE.length - 1, done = ease(clamp(s.t / 2.2)) * n, S = Math.min(w / 128, h / 158), from = STEP * 3 + 4, to = STEP * 4 - 4;
    const at = i => { const k = Math.min(Math.floor(i), n - 1), f = i - k, p = LINE[k], q = LINE[k + 1]; return [w / 2 + (mix(p[0], q[0], f) - 54) * S, h * .52 + (mix(p[1], q[1], f) - 60) * S]; };
    const run = (i, j, col, wd, cap) => { c.strokeStyle = col; c.lineWidth = wd * S; c.lineCap = cap; c.lineJoin = "round"; c.beginPath(); c.moveTo(...at(i)); for (let k = Math.floor(i) + 1; k < j; k++) c.lineTo(...at(k)); c.lineTo(...at(j)); c.stroke(); };
    const paint = (i, j) => { for (let k = i; k < j; k++) run(k, Math.min(k + 1, j), tint(k / n), 15, "round"); };
    paint(0, Math.min(done, from));
    if (done > from) { run(from, Math.min(done, to), "#fff", 21, "butt"); paint(from - 12, done); }   /* one clean gap where the line passes over itself */
  },

  /* AMSON: a radar. The sweep passes over a blip and it lights up, then fades. */
  radar(c, w, h, s) {
    const R = Math.min(w, h) * .41, cx = w / 2, cy = h * .5, open = ease(clamp(s.t / 1.5)), a = s.t * .85 - 1.2, T = Math.PI * 2;
    c.fillStyle = "#e3edff"; c.beginPath(); c.arc(cx, cy, R * open, 0, T); c.fill();
    const g = c.createConicGradient(a, cx, cy); g.addColorStop(0, "rgba(45,104,232,0)"); g.addColorStop(.76, "rgba(45,104,232,0)"); g.addColorStop(1, "rgba(45,104,232,.62)");
    c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R * open, 0, T); c.fill();
    c.strokeStyle = "rgba(255,255,255,.95)"; c.lineWidth = Math.max(1.5, R * .011);
    for (const k of [.25, .5, .75]) { c.beginPath(); c.arc(cx, cy, R * k * open, 0, T); c.stroke(); }
    c.beginPath(); c.moveTo(cx - R * open, cy); c.lineTo(cx + R * open, cy); c.moveTo(cx, cy - R * open); c.lineTo(cx, cy + R * open); c.stroke();
    c.strokeStyle = "#2d68e8"; c.lineWidth = Math.max(2, R * .016); c.lineCap = "round"; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * R * open, cy + Math.sin(a) * R * open); c.stroke();
    for (const [ang, d, q, name] of [[.4,.62,1,"Insiders"],[1.25,.84,.7,"Forecasts"],[1.9,.4,.8],[2.7,.7,1.15,"Congress"],[3.5,.88,.75],[4.1,.56,1,"News"],[4.75,.78,.8],[5.5,.36,.7],[5.75,.72,1.1,"Big funds"]]) {
      const x = cx + Math.cos(ang) * R * d, y = cy + Math.sin(ang) * R * d, ago = (((a - ang) % T) + T) % T, lit = calm ? .7 : Math.exp(-ago * .55) * (a > ang - T || s.t > 6 ? 1 : 0);
      const near = clamp(1 - Math.hypot(x - s.px, y - s.py) / (R * .35)) * s.hot, on = Math.max(lit, near), z = R * .04 * q * open;
      if (ago < 1.5 && !calm) { c.strokeStyle = `rgba(45,104,232,${(1 - ago / 1.5) * .7})`; c.lineWidth = Math.max(1.5, R * .01); c.beginPath(); c.arc(x, y, z + ago * R * .09, 0, T); c.stroke(); }
      c.fillStyle = rgb([169,198,255], [14,25,48], on); c.beginPath(); c.arc(x, y, z * (.85 + on * .45), 0, T); c.fill();
      if (name && "labels" in s.data) { c.globalAlpha = calm ? 1 : clamp(.3 + on * 1.3) * open; c.font = `600 ${Math.max(14, R * .062)}px Instrument, sans-serif`; c.textAlign = "center"; c.fillStyle = "#0e1930"; c.fillText(name, x, y - z - R * .045); c.globalAlpha = 1; }
    }
    c.fillStyle = "#fff"; c.beginPath(); c.arc(cx, cy, R * .07 * open, 0, T); c.fill(); c.fillStyle = "#2d68e8"; c.beginPath(); c.arc(cx, cy, R * .042 * open, 0, T); c.fill();
  },

  /* Zomgloom: you are in the middle, zombies come from every side, each round is harder.
     It plays itself on the home page. On the game's own page, visitors aim and click (or tap) to shoot. */
  zombies(c, w, h, s) {
    const T = Math.PI * 2, play = "play" in s.data, R = Math.min(w, h) * (play ? .42 : .47), cx = w / 2, cy = h * (play ? .55 : .53), u = Math.max(R * (play ? .092 : .115), 13), dt = s.dt || 0;
    const z = s.z ??= { round: 0, foes: [], pops: [], aim: -.6, gun: 0, wait: 0, flash: 0, over: 0, mine: false };
    const start = n => { z.round = n; z.wait = 1.1; z.foes = Array.from({ length: Math.min(3 + n * 2, 17) }, (_, i, k = Math.min(3 + n * 2, 17)) => ({ a: (i * 2.4 + rnd(n * 7 + i)) % T, d: .9 + i * (.36 / Math.sqrt(k)), v: (.085 + n * .012) * (.85 + rnd(i + n) * .4), w: rnd(i) * 6 })); };
    if (!z.round) { start(1); z.foes.forEach((f, i) => { if (calm) f.d = .42 + i * .17; }); if (calm) z.wait = 0; }
    const pos = f => [cx + Math.cos(f.a) * R * f.d, cy + Math.sin(f.a) * R * f.d];
    const kill = f => { const [x, y] = pos(f); z.foes.splice(z.foes.indexOf(f), 1); z.pops.push({ x, y, t: 0 }); };
    const click = s.click; s.click = null;
    if (click) {
      if (z.over) { z.over = 0; start(1); }
      else { if (!z.mine) { z.mine = true; start(1); }
        z.aim = Math.atan2(click[1] - cy, click[0] - cx); z.flash = 1;
        const hit = z.foes.filter(f => f.d < 1.02).map(f => [f, Math.hypot(pos(f)[0] - click[0], pos(f)[1] - click[1])]).sort((a, b) => a[1] - b[1])[0];
        if (hit && hit[1] < Math.max(u * 1.9, 30)) kill(hit[0]); }
    }
    if (!z.over) {
      z.wait = Math.max(0, z.wait - dt);
      if (z.wait < .7) z.foes.forEach(f => f.d -= f.v * dt * (z.mine ? .85 : 1));
      if (z.mine && z.foes.some(f => f.d < .13)) z.over = z.round;
      if (z.mine) { if (s.want) z.aim = Math.atan2(s.py - cy, s.px - cx); }
      else {
        const f = z.foes.filter(f => f.d < .6).sort((a, b) => a.d - b.d)[0];
        if (f) { const da = ((f.a - z.aim + Math.PI * 3) % T) - Math.PI; z.aim += da * Math.min(1, dt * 9); z.gun += dt; if (Math.abs(da) < .09 && z.gun > Math.max(.28, .62 - z.round * .04)) { z.gun = 0; z.flash = 1; kill(f); } }
      }
      if (!z.foes.length && dt) start(!z.mine && z.round > 5 ? 1 : z.round + 1);
    }
    z.flash = Math.max(0, z.flash - dt * 7);
    /* ground */
    c.fillStyle = "#c9daff"; for (let i = 1; i < 6; i++) for (let k = 0; k < i * 8; k++) { const a = k / (i * 8) * T, q = R * i / 5.2; c.beginPath(); c.arc(cx + Math.cos(a) * q, cy + Math.sin(a) * q, Math.max(1.3, R * .007), 0, T); c.fill(); }
    /* light in front of you */
    const g = c.createRadialGradient(cx, cy, 0, cx, cy, R * .95); g.addColorStop(0, "rgba(45,104,232,.42)"); g.addColorStop(1, "rgba(45,104,232,0)");
    c.fillStyle = g; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, R * .95, z.aim - .3, z.aim + .3); c.closePath(); c.fill();
    if (z.flash) { c.strokeStyle = `rgba(45,104,232,${z.flash})`; c.lineWidth = Math.max(2, u * .22); c.lineCap = "round"; c.beginPath(); c.moveTo(cx + Math.cos(z.aim) * u * 1.7, cy + Math.sin(z.aim) * u * 1.7); c.lineTo(cx + Math.cos(z.aim) * R * .8, cy + Math.sin(z.aim) * R * .8); c.stroke(); }
    /* zombies, arms out, always facing you */
    z.foes.slice().sort((a, b) => pos(a)[1] - pos(b)[1]).forEach(f => {
      const vis = clamp((1.04 - f.d) * 7); if (!vis) return;
      const [x, y] = pos(f), face = Math.cos(f.a) > 0 ? -1 : 1, sway = Math.sin(s.t * 5 + f.w), k = u * .95;
      c.save(); c.globalAlpha = vis; c.translate(x, y); c.rotate(sway * .09); c.scale(face, 1);
      c.fillStyle = "#0e1930"; c.fillRect(-k * .5, k * .75, k * .38, k * (.7 + sway * .14)); c.fillRect(k * .14, k * .75, k * .38, k * (.7 - sway * .14));
      c.fillStyle = "#2d68e8"; c.beginPath(); c.roundRect(-k * .62, -k * .32, k * 1.24, k * 1.2, k * .2); c.fill();
      c.fillStyle = "#8bb4ff"; c.beginPath(); c.roundRect(k * .3, -k * .16 + sway * k * .06, k * 1.15, k * .3, k * .15); c.fill(); c.beginPath(); c.roundRect(k * .2, k * .24 - sway * k * .06, k * 1.1, k * .3, k * .15); c.fill();
      c.beginPath(); c.roundRect(-k * .55, -k * 1.5, k * 1.15, k * 1.12, k * .42); c.fill();
      c.fillStyle = "#fff"; c.beginPath(); c.arc(-k * .08, -k * 1, k * .19, 0, T); c.arc(k * .36, -k * 1, k * .15, 0, T); c.fill();
      c.fillStyle = "#0e1930"; c.beginPath(); c.arc(-k * .03, -k * 1, k * .08, 0, T); c.arc(k * .39, -k * 1, k * .07, 0, T); c.fill(); c.fillRect(-k * .12, -k * .68, k * .5, k * .1);
      c.restore();
    });
    z.pops = z.pops.filter(p => (p.t += dt * 2.2) < 1); z.pops.forEach(p => { c.fillStyle = `rgba(45,104,232,${1 - p.t})`; for (let i = 0; i < 9; i++) { const a = i / 9 * T + p.x, q = u * (.4 + p.t * 2.6); c.beginPath(); c.arc(p.x + Math.cos(a) * q, p.y + Math.sin(a) * q, u * .24 * (1 - p.t), 0, T); c.fill(); } });
    /* you */
    c.save(); c.translate(cx, cy); c.rotate(z.aim); c.fillStyle = "#0e1930"; c.beginPath(); c.roundRect(u * .4, -u * .2, u * 1.5, u * .4, u * .12); c.fill(); c.restore();
    c.fillStyle = "#fff"; c.beginPath(); c.arc(cx, cy, u * 1.02, 0, T); c.fill(); c.fillStyle = "#0e1930"; c.beginPath(); c.arc(cx, cy, u * .8, 0, T); c.fill();
    /* round number and hints */
    const say = (t, y, size, col) => { c.font = `600 ${size}px Instrument, sans-serif`; c.textAlign = "center"; c.lineJoin = "round"; c.lineWidth = size * .3; c.strokeStyle = "rgba(255,255,255,.92)"; c.strokeText(t, cx, y); c.fillStyle = col; c.fillText(t, cx, y); };
    if (z.over) { say(`You reached round ${z.over}`, cy - R * .3, Math.max(24, R * .13), "#0e1930"); say(touch ? "Tap to try again" : "Click to try again", cy + R * .36, Math.max(16, R * .06), "#2d68e8"); }
    else { say(`Round ${z.round}`, cy - R * (z.wait ? .34 : .93), Math.max(17, R * (z.wait ? .15 : .07)), "#0e1930"); if (play && !z.mine) say(touch ? "Tap a zombie to play" : "Click a zombie to play", cy + R * .97, Math.max(16, R * .058), "#2d68e8"); }
  },

  /* Consulting: two companies hit the same disruption. One was prepared. Draws once, then stays still. */
  curve(c, w, h, s) {
    const lab = "labels" in s.data, x0 = w * (lab ? .03 : .09), x1 = w * (lab ? .93 : .91), y0 = h * (lab ? .19 : .13), y1 = h * (lab ? .73 : .87), X = t => mix(x0, x1, t), Y = v => mix(y0, y1, v);
    const sm = t => t * t * (3 - 2 * t), k = clamp(s.t / 2.8), go = calm ? 1 : k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2, r = Math.min(w, h) * .05;
    const good = t => t < .33 ? mix(.6, .5, sm(t / .33)) : t < .46 ? mix(.5, .7, sm((t - .33) / .13)) : mix(.7, .12, Math.pow(sm((t - .46) / .54), .8));
    const bad = t => t < .47 ? mix(.5, .87, sm((t - .33) / .14)) : mix(.87, .81, (t - .47) / .53);
    c.save(); c.beginPath(); c.roundRect(x0, y0, x1 - x0, y1 - y0, r); c.clip();
    ["#eaf1ff", "#dbe7ff", "#eaf1ff"].forEach((f, i) => { c.fillStyle = f; c.fillRect(X(i / 3), y0, (x1 - x0) / 3 + 1, y1 - y0); });
    const line = (f, a, b) => { c.beginPath(); for (let i = 0; i <= 90; i++) { const t = mix(a, b, i / 90); i ? c.lineTo(X(t), Y(f(t))) : c.moveTo(X(t), Y(f(t))); } };
    line(good, 0, go); c.lineTo(X(go), y1); c.lineTo(x0, y1); c.closePath(); c.fillStyle = "rgba(45,104,232,.2)"; c.fill();
    const lw = Math.max(4, Math.min(w, h) * .014); c.lineCap = "round"; c.lineJoin = "round";
    if (go > .33) { c.setLineDash([lw * .6, lw * 2.1]); c.lineWidth = lw * .8; c.strokeStyle = "#0e1930"; line(bad, .33, go); c.stroke(); c.setLineDash([]); }
    c.lineWidth = lw; c.strokeStyle = "#2d68e8"; line(good, 0, go); c.stroke();
    c.restore();
    if (go > .33) { const p = ease(clamp((go - .33) * 9)), q = lw * 2 * p; c.fillStyle = "#fff"; c.strokeStyle = "#0e1930"; c.lineWidth = lw * .8; c.beginPath(); c.arc(X(.33), Y(.5), q, 0, 7); c.fill(); c.stroke(); }
    const z = Math.max(14, Math.min(w * .027, 20)), txt = (t, x, y, col, wt, al, on) => { c.globalAlpha = clamp(on); c.font = `${wt} ${z}px Instrument, sans-serif`; c.textAlign = al; c.fillStyle = col; c.fillText(t, x, y); c.globalAlpha = 1; };
    txt("Prepared", X(.77), Y(.19), "#1d4fc0", 600, "right", (go - .86) * 8); txt("Unprepared", X(.965), Y(.81) - z * .95, "#0e1930", 600, "right", (go - .86) * 8);
    if (lab) {
      txt("Disruption", X(.33), Y(.5) - lw * 4.5, "#0e1930", 600, "center", (go - .33) * 9);
      [["Prepare", "Risk"], ["Recover", "Continuity"], ["Improve", "Excellence"]].forEach(([a, b], i) => { const x = X((i + .5) / 3), on = go * 3.2 - i; txt(a, x, y1 + z * 2, "#0e1930", 600, "center", on); txt(b, x, y1 + z * 3.4, "#52617d", 400, "center", on); });
    }
  },

  /* Training: one person knows, then the row does, then everyone. The pointer starts it anywhere. */
  train(c, w, h, s) {
    const cols = 7, rows = 5, g = Math.min(w / (cols + .6), h / (rows + .5)), ox = (w - g * cols) / 2, oy = (h - g * rows) / 2;
    const cyc = s.t % 6.5, reach = ease(clamp(cyc / 3.6)) * 9.5, out = clamp((6.5 - cyc) / .9), sx = 3, sy = 2;
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const cx = ox + (x + .5) * g, cy = oy + (y + .5) * g, d = Math.hypot(x - sx, y - sy) * 1.9;
      const near = clamp(1.5 - Math.hypot(cx - s.px, cy - s.py) / (g * 1.7)) * s.hot, on = Math.max(clamp(reach - d) * out, near), hop = Math.sin(clamp(reach - d) * Math.PI) * g * .13;
      c.fillStyle = rgb([205,220,250], [45,104,232], on);
      c.beginPath(); c.arc(cx, cy - g * .15 - hop, g * .15, 0, 7); c.fill();
      c.beginPath(); c.roundRect(cx - g * .27, cy + g * .06 - hop, g * .54, g * .3, [g * .27, g * .27, g * .06, g * .06]); c.fill();
    }
  }
};

const live = new Set();
const seen = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? live.add(e.target) : live.delete(e.target)));
$("canvas[data-scene]").forEach(cv => {
  const s = cv.s = { t: calm ? 5 : 0, x: 0, y: 0, tx: 0, ty: 0, px: 0, py: 0, hot: 0, want: 0, data: cv.dataset };
  const host = cv.parentElement;
  host.addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); s.mx = e.clientX - r.left; s.my = e.clientY - r.top; s.tx = s.mx / r.width - .5; s.ty = s.my / r.height - .5; if (!s.want) { s.px = s.mx; s.py = s.my; } s.want = 1; });
  if ("play" in cv.dataset) { cv.style.cursor = "crosshair"; cv.addEventListener("pointerdown", e => { const r = cv.getBoundingClientRect(); s.click = [e.clientX - r.left, e.clientY - r.top]; }); }
  host.addEventListener("pointerleave", () => s.want = 0);
  seen.observe(cv);
});
let last = 0;
const frame = now => {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  for (const cv of live) {
    const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) continue;
    const s = cv.s, d = Math.min(devicePixelRatio || 1, 2), k = 1 - Math.pow(.002, dt);
    if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
    s.dt = calm ? 0 : dt; if (!calm) { s.t += dt; s.x += (s.tx - s.x) * k; s.y += (s.ty - s.y) * k; s.px += ((s.mx ?? 0) - s.px) * k * 1.6; s.py += ((s.my ?? 0) - s.py) * k * 1.6; s.hot += (s.want - s.hot) * k; }
    const c = cv.getContext("2d"); c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h); scenes[cv.dataset.scene](c, w, h, s);
  }
  if (!calm) requestAnimationFrame(frame);
};
if (calm) { addEventListener("load", () => setTimeout(frame, 60)); addEventListener("resize", frame); addEventListener("scroll", frame, { passive: true }); addEventListener("pageshown", () => setTimeout(frame, 60)); }
else requestAnimationFrame(frame);

/* ---------- reveals ---------- */
const show = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); show.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
$(".rv").forEach(e => show.observe(e));

/* ---------- AMSON: figures count up ---------- */
if (!calm) {
  const count = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; count.unobserve(e.target);
    const el = e.target, full = el.textContent, n = parseFloat(full), tail = full.replace(/^[\d.]+/, ""), dec = (full.match(/\.(\d+)/)?.[1] || "").length, t0 = performance.now();
    const step = now => { const k = clamp((now - t0) / 1500), v = 1 - Math.pow(1 - k, 4); el.textContent = k < 1 ? (n * v).toFixed(dec) + tail : full; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .6 });
  $(".huge b").forEach(b => count.observe(b));
}
/* ---------- consulting: 20-question self-assessment ----------
   Each line: area, how much it counts (1 to 3), the question, what to do if the answer is no. */
const QUIZ = [
  ["Risk", 3, "Do you keep a written list of your main risks?", "Write down your main risks in one shared list."],
  ["Risk", 3, "Does every main risk have a named owner?", "Give every main risk one named owner."],
  ["Risk", 2, "Do you review your risks at least twice a year?", "Set a fixed date to review your risks, at least twice a year."],
  ["Risk", 2, "Do you test whether your key controls really work?", "Test your key controls instead of assuming they work."],
  ["Risk", 2, "Do you track warning signs, such as rising errors or complaints?", "Pick a few warning signs and track them every month."],
  ["Risk", 2, "Are incidents and near misses reported and looked into?", "Make it easy to report incidents, and find the cause each time."],
  ["Risk", 3, "Do payments need approval from a second person?", "Require a second person to approve payments."],
  ["Risk", 3, "Do you limit who can reach sensitive systems and data?", "Limit access to sensitive systems and remove it when people leave."],
  ["Continuity", 3, "Do you know which services must be back first after a disruption?", "Decide which services must come back first, and how fast."],
  ["Continuity", 3, "Do you have a written plan for a major outage or crisis?", "Write a short plan for a major outage or crisis."],
  ["Continuity", 2, "Have you tested that plan in the last 12 months?", "Run a practice exercise to test your plan."],
  ["Continuity", 3, "Are your data backups tested by restoring them?", "Test your backups by actually restoring from them."],
  ["Continuity", 2, "Do you have a backup for your most important supplier?", "Line up a second option for your most important supplier."],
  ["Continuity", 2, "Could someone else step in if a key person left tomorrow?", "Write down key jobs and train a backup for each."],
  ["Continuity", 2, "Does your team know who leads and who speaks in a crisis?", "Name who leads and who speaks in a crisis."],
  ["Excellence", 2, "Are your main processes written down and followed?", "Write down your main processes in a form people will use."],
  ["Excellence", 1, "Do you measure performance against clear targets?", "Set a few clear targets and measure against them."],
  ["Excellence", 2, "Are your policies up to date and easy to find?", "Update your policies and keep them in one place."],
  ["Excellence", 2, "Are audit findings tracked until they are fixed?", "Track every audit finding until it is closed."],
  ["Excellence", 2, "Have staff had risk or compliance training in the last year?", "Train your staff on risk and compliance every year."]
];
$("[data-quiz]").forEach(box => {
  const first = box.innerHTML, KEY = "amandson-check", el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  let ans = [];
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(ans)); } catch {} };
  const put = (...n) => { const d = el("div", "qi"); d.append(...n); box.replaceChildren(d); return d; };
  const btn = (t, cls, fn) => { const b = el("button", cls, t); b.type = "button"; b.onclick = fn; return b; };
  const start = () => { box.innerHTML = first; $("[data-start]", box)[0].onclick = () => ask(0, true); };
  const ask = (i, focus) => {
    if (i >= QUIZ.length) return result(focus);
    const q = el("h3", "ask", QUIZ[i][2]), bar = el("div", "bar"), fill = el("i"), opts = el("div", "opts"), foot = el("p", "qn", `Question ${i + 1} of ${QUIZ.length}`);
    q.tabIndex = -1; bar.setAttribute("aria-hidden", "true"); bar.append(fill); fill.style.width = i / QUIZ.length * 100 + "%";
    ["Yes", "Partly", "No or not sure"].forEach((t, v) => opts.append(btn(t, "opt" + (ans[i] === v ? " on" : ""), () => { ans[i] = v; save(); ask(i + 1, true); })));
    const back = btn(i ? "Back" : "Cancel", "link", () => i ? ask(i - 1, true) : (ans = [], save(), start()));
    put(foot, bar, q, opts, back); requestAnimationFrame(() => fill.style.width = (i + 1) / QUIZ.length * 100 + "%"); if (focus) q.focus({ preventScroll: true });
  };
  const share = list => Math.round(list.reduce((n, i) => n + ans[i] * QUIZ[i][1], 0) / list.reduce((n, i) => n + 2 * QUIZ[i][1], 0) * 100);
  const result = focus => {
    const all = QUIZ.map((_, i) => i), score = share(all), band = score < 25 ? "Low exposure" : score < 55 ? "Some exposure" : "High exposure";
    const top = all.filter(i => ans[i]).sort((a, b) => ans[b] * QUIZ[b][1] - ans[a] * QUIZ[a][1] || a - b).slice(0, 3);
    const big = el("p", "score"), num = el("b", "", String(score)); big.append(num, el("span", "", " out of 100")); big.tabIndex = -1;
    const left = el("div"), right = el("div"); left.append(big, el("h3", "", band), el("p", "", "0 means well protected. 100 means very exposed."));
    const areas = el("div", "lean");
    ["Risk", "Continuity", "Excellence"].forEach(a => { const v = share(all.filter(i => QUIZ[i][0] === a)), row = el("div"), sp = el("span"), f = el("i"); row.append(el("small", "", a), sp, el("small", "", String(v))); sp.append(f); requestAnimationFrame(() => requestAnimationFrame(() => f.style.width = v + "%")); areas.append(row); });
    left.append(areas); right.append(el("h3", "", top.length ? "Fix these first" : "Nothing stood out"));
    if (top.length) { const ol = el("ol", "fixes"); top.forEach(i => ol.append(el("li", "", QUIZ[i][3]))); right.append(ol); } else right.append(el("p", "", "You answered yes to everything. A review can confirm it holds up in practice."));
    const mail = el("a", "btn", "Talk it through with us"), body = `My self-assessment score: ${score} out of 100 (${band}).\n\nPriorities:\n${top.map(i => "- " + QUIZ[i][3]).join("\n")}\n\nMy company: `;
    mail.href = `mailto:support@amandson.com?subject=${encodeURIComponent("Free discovery call")}&body=${encodeURIComponent(body)}`;
    const acts = el("div", "acts"); acts.append(mail, btn("Start again", "btn ghost", () => { ans = []; save(); ask(0, true); })); right.append(acts);
    const grid = el("div", "res"); grid.append(left, right); put(grid, el("p", "qn", "This is a quick guide, not an audit. Your answers stay in your browser unless you email them.")); if (focus) big.focus({ preventScroll: true });
  };
  try { ans = JSON.parse(sessionStorage.getItem(KEY)) || []; } catch {}
  if (!Array.isArray(ans) || ans.length > QUIZ.length || ans.some(v => ![0, 1, 2].includes(v))) ans = [];
  ans.length ? ask(ans.length) : start();
});
}
