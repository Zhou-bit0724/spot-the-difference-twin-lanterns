// paint.js — shared storybook painting primitives for every Twin Lanterns scene.
// All scenes are drawn with code on a 560x420 logical canvas; nothing is loaded.

export const W = 560;
export const H = 420;

// Deterministic RNG so the left and right panels are pixel-identical
// except for the deliberate differences.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function skyGrad(c, stops) {
  const g = c.createLinearGradient(0, 0, 0, H);
  for (const [at, col] of stops) g.addColorStop(at, col);
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
}

export function circ(c, x, y, r, col) {
  c.fillStyle = col;
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
}

export function ell(c, x, y, rx, ry, col, rot = 0) {
  c.fillStyle = col;
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); c.fill();
}

export function rr(c, x, y, w, h, r, col) {
  c.fillStyle = col;
  c.beginPath(); c.roundRect(x, y, w, h, r); c.fill();
}

export function strokeRR(c, x, y, w, h, r, col, lw = 2) {
  c.strokeStyle = col; c.lineWidth = lw;
  c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke();
}

export function poly(c, pts, col) {
  c.fillStyle = col;
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); c.fill();
}

export function line(c, x1, y1, x2, y2, col, lw = 2) {
  c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}

export function curve(c, pts, col, lw = 2) {
  c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    c.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
  }
  c.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
  c.stroke();
}

// A soft radial glow, the heart of the lantern look.
export function glow(c, x, y, r, col, alpha = 0.5) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  c.save();
  c.globalAlpha = alpha;
  c.fillStyle = g;
  c.fillRect(x - r, y - r, r * 2, r * 2);
  c.restore();
}

export function star(c, x, y, r, col) {
  c.fillStyle = col;
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? r : r * 0.45;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.closePath(); c.fill();
}

export function sparkle(c, x, y, r, col) {
  c.fillStyle = col;
  c.beginPath();
  c.moveTo(x, y - r); c.quadraticCurveTo(x, y, x + r, y);
  c.quadraticCurveTo(x, y, x, y + r); c.quadraticCurveTo(x, y, x - r, y);
  c.quadraticCurveTo(x, y, x, y - r);
  c.fill();
}

export function starField(c, rnd, n, yMax, col = 'rgba(255,244,214,0.9)') {
  for (let i = 0; i < n; i++) {
    const x = rnd() * W, y = rnd() * yMax, r = 0.8 + rnd() * 1.7;
    circ(c, x, y, r, col);
    if (rnd() > 0.82) sparkle(c, x, y, r * 3.2, 'rgba(255,240,200,0.55)');
  }
}

export function moon(c, x, y, r, crescent = false) {
  glow(c, x, y, r * 3.4, 'rgba(255,236,180,0.8)', 0.55);
  circ(c, x, y, r, '#ffeec2');
  circ(c, x - r * 0.35, y - r * 0.2, r * 0.16, '#f3d894');
  circ(c, x + r * 0.3, y + r * 0.35, r * 0.12, '#f3d894');
  circ(c, x + r * 0.45, y - r * 0.4, r * 0.1, '#f3d894');
  if (crescent) circ(c, x + r * 0.55, y - r * 0.25, r * 0.86, 'rgba(38,34,84,0.92)');
}

// A round paper lantern with ribs, cap and tassel.
export function lantern(c, x, y, r, col, rib = 'rgba(120,40,20,0.35)') {
  glow(c, x, y, r * 2.6, 'rgba(255,190,90,0.85)', 0.5);
  const g = c.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.2, x, y, r * 1.15);
  g.addColorStop(0, '#fff3d0');
  g.addColorStop(0.45, col);
  g.addColorStop(1, col);
  c.fillStyle = g;
  c.beginPath(); c.ellipse(x, y, r, r * 0.88, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = rib; c.lineWidth = 1.2;
  for (const f of [-0.62, -0.32, 0, 0.32, 0.62]) {
    c.beginPath();
    c.ellipse(x, y, Math.abs(f) * r + 1.5, r * 0.88, 0, 0, Math.PI * 2);
    c.stroke();
  }
  rr(c, x - r * 0.34, y - r * 0.98, r * 0.68, r * 0.22, 2, '#7a3b22');
  rr(c, x - r * 0.34, y + r * 0.8, r * 0.68, r * 0.2, 2, '#7a3b22');
  line(c, x, y + r, x, y + r * 1.45, '#c0392b', 2);
  circ(c, x, y + r * 1.52, r * 0.13, '#e8b13c');
}

// A sagging string with lanterns hung along it. `skip` drops one lantern,
// `recolor` maps an index to a different colour — both make differences.
export function lanternString(c, x1, y1, x2, y2, sag, n, colors, opts = {}) {
  const pts = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    pts.push([x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag]);
  }
  curve(c, pts, 'rgba(30,22,40,0.85)', 2);
  for (let i = 0; i < n; i++) {
    if (opts.skip === i) continue;
    const t = (i + 0.5) / n;
    const x = x1 + (x2 - x1) * t;
    const y = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag;
    line(c, x, y, x, y + 9, 'rgba(30,22,40,0.85)', 1.6);
    const col = (opts.recolor && opts.recolor[i]) || colors[i % colors.length];
    lantern(c, x, y + 9 + (opts.r || 13), opts.r || 13, col);
  }
}

export function bunting(c, x1, y1, x2, y2, sag, colors, opts = {}) {
  const pts = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    pts.push([x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag]);
  }
  curve(c, pts, 'rgba(40,30,30,0.7)', 1.6);
  const n = opts.n || 9;
  for (let i = 0; i < n; i++) {
    if (opts.skip === i) continue;
    const t0 = (i + 0.12) / n, t1 = (i + 0.88) / n;
    const px = (t) => x1 + (x2 - x1) * t;
    const py = (t) => y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag;
    const col = (opts.recolor && opts.recolor[i]) || colors[i % colors.length];
    poly(c, [[px(t0), py(t0)], [px(t1), py(t1)], [(px(t0) + px(t1)) / 2, py((t0 + t1) / 2) + 17]], col);
  }
}

export function flower(c, x, y, r, petal, center = '#f7c948') {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    ell(c, x + Math.cos(a) * r * 0.75, y + Math.sin(a) * r * 0.75, r * 0.62, r * 0.45, petal, a);
  }
  circ(c, x, y, r * 0.42, center);
}

export function leafyBranch(c, x, y, len, angle, colA, colB, rnd) {
  const ex = x + Math.cos(angle) * len, ey = y + Math.sin(angle) * len;
  curve(c, [[x, y], [(x + ex) / 2, (y + ey) / 2 - 8], [ex, ey]], '#4a3220', 5);
  for (let i = 0; i < 14; i++) {
    const t = rnd();
    const bx = x + (ex - x) * t + (rnd() - 0.5) * 44;
    const by = y + (ey - y) * t + (rnd() - 0.5) * 34;
    ell(c, bx, by, 13 + rnd() * 12, 9 + rnd() * 8, rnd() > 0.5 ? colA : colB, rnd() * 3);
  }
}

export function cloud(c, x, y, s, col) {
  ell(c, x, y, 34 * s, 15 * s, col);
  ell(c, x - 24 * s, y + 5 * s, 24 * s, 12 * s, col);
  ell(c, x + 26 * s, y + 5 * s, 26 * s, 12 * s, col);
  ell(c, x + 2 * s, y - 9 * s, 24 * s, 14 * s, col);
}

export function bird(c, x, y, s, col) {
  curve(c, [[x - 12 * s, y], [x - 4 * s, y - 7 * s], [x, y]], col, 2.4 * s);
  curve(c, [[x, y], [x + 5 * s, y - 7 * s], [x + 13 * s, y]], col, 2.4 * s);
}

export function book(c, x, y, w, h, col, band = '#f3d894') {
  rr(c, x, y, w, h, 2, col);
  rr(c, x + 2, y + 5, w - 4, 3, 1, band);
  rr(c, x + 2, y + h - 9, w - 4, 3, 1, band);
  line(c, x + 4, y + 2, x + 4, y + h - 2, 'rgba(0,0,0,0.25)', 1.4);
}

export function bottle(c, x, y, w, h, col, liquid) {
  rr(c, x - w / 2, y - h * 0.72, w, h * 0.72, w * 0.32, col);
  rr(c, x - w * 0.2, y - h, w * 0.4, h * 0.34, 2, col);
  rr(c, x - w * 0.24, y - h - 5, w * 0.48, 7, 2, '#a9713f');
  if (liquid) rr(c, x - w / 2 + 3, y - h * 0.48, w - 6, h * 0.42, w * 0.24, liquid);
  ell(c, x - w * 0.22, y - h * 0.55, w * 0.12, h * 0.2, 'rgba(255,255,255,0.45)', 0.2);
}

export function candle(c, x, y, h, flameCol = '#ffb347', lit = true) {
  rr(c, x - 7, y - h, 14, h, 3, '#f6ead2');
  ell(c, x, y - h, 7, 3, '#e8d5ae');
  ell(c, x - 5, y - h + 9, 2.6, 7, '#efe0c0');
  if (lit) {
    glow(c, x, y - h - 12, 42, 'rgba(255,180,80,0.9)', 0.55);
    ell(c, x, y - h - 12, 5.5, 11, flameCol);
    ell(c, x, y - h - 8, 2.6, 6, '#fff3c4');
  }
}

export function mushroom(c, x, y, s, capCol, spots = 4, rnd = null) {
  rr(c, x - 5 * s, y - 16 * s, 10 * s, 16 * s, 4 * s, '#f2e3c8');
  c.fillStyle = capCol;
  c.beginPath(); c.ellipse(x, y - 15 * s, 17 * s, 12 * s, 0, Math.PI, 0); c.fill();
  rr(c, x - 17 * s, y - 17 * s, 34 * s, 4 * s, 2 * s, capCol);
  const r = rnd || seeded(7);
  for (let i = 0; i < spots; i++) {
    circ(c, x + (r() - 0.5) * 24 * s, y - 15 * s - r() * 8 * s, (2 + r() * 1.8) * s, 'rgba(255,246,224,0.92)');
  }
}

export function grassTufts(c, rnd, n, y0, y1, cols) {
  for (let i = 0; i < n; i++) {
    const x = rnd() * W, y = y0 + rnd() * (y1 - y0), s = 0.7 + rnd() * 0.9;
    const col = cols[Math.floor(rnd() * cols.length)];
    for (const dx of [-5, 0, 5]) {
      curve(c, [[x + dx * s, y], [x + dx * 1.5 * s, y - 9 * s], [x + dx * 2.1 * s, y - 15 * s]], col, 2);
    }
  }
}

// A sleeping / sitting cat, drawn simply but with character.
export function cat(c, x, y, s, fur, opts = {}) {
  // tail
  curve(c, [[x + 34 * s, y - 4 * s], [x + 52 * s, y - 10 * s], [x + 50 * s, y - 30 * s]], fur, 9 * s);
  if (opts.tailTip) circ(c, x + 50 * s, y - 32 * s, 6 * s, opts.tailTip);
  // body
  ell(c, x, y - 16 * s, 38 * s, 24 * s, fur);
  ell(c, x - 6 * s, y - 10 * s, 26 * s, 15 * s, 'rgba(255,255,255,0.18)');
  // head
  circ(c, x - 30 * s, y - 34 * s, 19 * s, fur);
  poly(c, [[x - 46 * s, y - 44 * s], [x - 42 * s, y - 60 * s], [x - 30 * s, y - 50 * s]], fur);
  poly(c, [[x - 26 * s, y - 51 * s], [x - 16 * s, y - 61 * s], [x - 13 * s, y - 44 * s]], fur);
  poly(c, [[x - 43 * s, y - 47 * s], [x - 41 * s, y - 56 * s], [x - 34 * s, y - 49 * s]], '#f2a7a7');
  poly(c, [[x - 23 * s, y - 50 * s], [x - 17 * s, y - 57 * s], [x - 16 * s, y - 47 * s]], '#f2a7a7');
  // face
  if (opts.sleeping) {
    curve(c, [[x - 42 * s, y - 34 * s], [x - 37 * s, y - 31 * s], [x - 32 * s, y - 34 * s]], '#3a2a28', 2 * s);
    curve(c, [[x - 26 * s, y - 34 * s], [x - 21 * s, y - 31 * s], [x - 16 * s, y - 34 * s]], '#3a2a28', 2 * s);
  } else {
    circ(c, x - 37 * s, y - 35 * s, 2.6 * s, '#2c2226');
    circ(c, x - 21 * s, y - 35 * s, 2.6 * s, '#2c2226');
    circ(c, x - 36 * s, y - 36 * s, 0.9 * s, '#fff');
    circ(c, x - 20 * s, y - 36 * s, 0.9 * s, '#fff');
  }
  poly(c, [[x - 31 * s, y - 28 * s], [x - 27 * s, y - 28 * s], [x - 29 * s, y - 25 * s]], '#e07a7a');
  for (const dy of [-2, 1.5]) {
    line(c, x - 46 * s, y + (dy - 26) * s, x - 56 * s, y + (dy - 27) * s, 'rgba(60,40,40,0.55)', 1.2 * s);
    line(c, x - 12 * s, y + (dy - 26) * s, x - 2 * s, y + (dy - 27) * s, 'rgba(60,40,40,0.55)', 1.2 * s);
  }
  if (opts.collar) {
    curve(c, [[x - 44 * s, y - 20 * s], [x - 29 * s, y - 13 * s], [x - 14 * s, y - 20 * s]], opts.collar, 5 * s);
    if (opts.bell) circ(c, x - 29 * s, y - 13 * s, 4.4 * s, '#f7c948');
  }
  if (opts.stripes) {
    for (const dx of [-8, 6, 20]) curve(c, [[x + dx * s, y - 38 * s], [x + (dx + 3) * s, y - 28 * s], [x + dx * s, y - 18 * s]], 'rgba(60,35,25,0.35)', 4 * s);
  }
  // front paws
  ell(c, x - 26 * s, y - 3 * s, 11 * s, 5 * s, fur);
  ell(c, x - 6 * s, y - 3 * s, 11 * s, 5 * s, fur);
}
