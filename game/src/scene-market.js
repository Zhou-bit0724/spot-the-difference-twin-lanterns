// scene-market.js — Level 1: Lantern Night Market.
// drawMarket(c, d): d is the set of difference ids active on this panel
// (empty for the left picture, full for the right one).
import { W, H, seeded, skyGrad, circ, ell, rr, poly, line, curve, glow, star, sparkle, starField, moon, lantern, lanternString, bunting, flower, cat } from './paint.js';

function stall(c, x, awningA, awningB, signCol) {
  // posts and body
  rr(c, x + 6, 196, 10, 150, 3, '#5d3a24');
  rr(c, x + 174, 196, 10, 150, 3, '#5d3a24');
  rr(c, x, 286, 190, 58, 6, '#7a4a2b');
  rr(c, x, 286, 190, 14, 6, '#96603a');
  for (let i = 0; i < 6; i++) line(c, x + 14 + i * 32, 304, x + 14 + i * 32, 340, 'rgba(60,32,16,0.5)', 2);
  // warm interior glow behind the counter
  const g = c.createLinearGradient(0, 196, 0, 292);
  g.addColorStop(0, 'rgba(255,196,96,0.34)');
  g.addColorStop(1, 'rgba(255,150,70,0.10)');
  c.fillStyle = g;
  c.fillRect(x + 12, 200, 166, 88);
  // striped awning with scalloped edge
  for (let i = 0; i < 8; i++) {
    const sx = x - 8 + i * 26;
    poly(c, [[sx, 168], [sx + 26, 168], [sx + 30, 204], [sx - 4, 204]], i % 2 ? awningB : awningA);
    circ(c, sx + 13, 204, 13, i % 2 ? awningB : awningA);
  }
  rr(c, x - 10, 160, 210, 10, 5, '#4a2c1a');
  // a string of warm bulbs under the awning
  curve(c, [[x + 8, 212], [x + 95, 228], [x + 182, 212]], 'rgba(40,26,30,0.8)', 1.8);
  for (let i = 0; i < 7; i++) {
    const t = (i + 0.5) / 7;
    const bx = x + 8 + t * 174;
    const by = 212 + Math.sin(t * Math.PI) * 15;
    glow(c, bx, by + 6, 15, 'rgba(255,205,110,0.9)', 0.6);
    circ(c, bx, by + 6, 4.4, '#ffe0a0');
  }
  // hanging sign
  line(c, x + 95, 170, x + 95, 184, '#3a2618', 2);
  rr(c, x + 66, 184, 58, 26, 6, signCol);
  circ(c, x + 95, 197, 8, '#ffe9b8');
  sparkle(c, x + 95, 197, 5, signCol);
}

function jar(c, x, y, col, lid) {
  rr(c, x - 13, y - 30, 26, 30, 7, col);
  ell(c, x - 5, y - 20, 4, 9, 'rgba(255,255,255,0.4)', 0.2);
  rr(c, x - 14, y - 36, 28, 8, 3, lid);
  circ(c, x, y - 38, 4, lid);
}

function fruitCrate(c, x, y, fruits) {
  rr(c, x - 34, y - 6, 68, 26, 4, '#8a5a33');
  for (let i = 0; i < 4; i++) line(c, x - 30 + i * 20, y - 4, x - 30 + i * 20, y + 18, 'rgba(60,32,16,0.45)', 2);
  const pos = [[-22, -12], [-8, -14], [7, -14], [21, -12], [-15, -24], [0, -26], [15, -24]];
  pos.forEach(([dx, dy], i) => {
    circ(c, x + dx, y + dy, 9, fruits[i % fruits.length]);
    ell(c, x + dx - 3, y + dy - 3, 3, 2, 'rgba(255,255,255,0.5)', -0.5);
    line(c, x + dx, y + dy - 9, x + dx + 2, y + dy - 13, '#4a6b35', 1.6);
  });
}

function shopper(c, x, y, s, coat, hat) {
  ell(c, x, y + 2, 20 * s, 5 * s, 'rgba(20,14,34,0.35)');
  poly(c, [[x - 15 * s, y], [x - 10 * s, y - 52 * s], [x + 10 * s, y - 52 * s], [x + 15 * s, y]], coat);
  circ(c, x, y - 62 * s, 11 * s, '#e8b48c');
  ell(c, x, y - 70 * s, 17 * s, 5 * s, hat);
  rr(c, x - 10 * s, y - 82 * s, 20 * s, 13 * s, 5 * s, hat);
  // shopping bag
  rr(c, x + 14 * s, y - 34 * s, 15 * s, 19 * s, 2, '#e8d9b0');
  curve(c, [[x + 17 * s, y - 34 * s], [x + 21 * s, y - 42 * s], [x + 26 * s, y - 34 * s]], '#8a6b3a', 2);
}

export function drawMarket(c, d) {
  const rnd = seeded(1101);
  skyGrad(c, [[0, '#1d1b4b'], [0.45, '#3b2a63'], [0.75, '#6d3a63'], [1, '#8a4a52']]);
  starField(c, rnd, 70, 150);
  moon(c, 496, 50, 23);
  if (d.has('shooting-star')) {
    line(c, 402, 38, 446, 62, 'rgba(255,244,200,0.95)', 3);
    line(c, 402, 38, 432, 56, 'rgba(255,220,150,0.5)', 6);
    sparkle(c, 448, 63, 9, '#fff0c0');
  }
  // distant rooftops
  c.fillStyle = '#2a2148';
  const roofs = [[-10, 168, 90], [70, 150, 80], [140, 172, 96], [300, 158, 88], [380, 176, 92], [462, 152, 108]];
  for (const [x, y, w] of roofs) {
    c.fillRect(x, y, w, 90);
    poly(c, [[x - 6, y], [x + w / 2, y - 30], [x + w + 6, y]], '#241c40');
  }
  for (let i = 0; i < 26; i++) {
    const x = rnd() * W, y = 158 + rnd() * 62;
    if (rnd() > 0.35) rr(c, x, y, 7, 9, 1, 'rgba(255,205,110,0.85)');
  }
  // ground and cobbled lane
  rr(c, 0, 336, W, 84, 0, '#4a3350');
  poly(c, [[218, 336], [342, 336], [420, 420], [140, 420]], '#5d4060');
  const rnd2 = seeded(77);
  for (let i = 0; i < 46; i++) {
    const t = rnd2();
    const y = 342 + t * 74;
    const spread = 56 + t * 78;
    const x = 280 + (rnd2() - 0.5) * 2 * spread;
    ell(c, x, y, 11 + t * 9, 4.5 + t * 3, rnd2() > 0.5 ? 'rgba(255,210,160,0.16)' : 'rgba(30,20,48,0.25)');
  }
  glow(c, 280, 360, 190, 'rgba(255,170,90,0.7)', 0.28);

  stall(c, 26, '#c94f4f', '#f6e3c2', '#8a3b3b');
  stall(c, 344, '#2e8b8b', '#f6e3c2', '#256b6b');

  // left stall goods: three sweet jars (middle one vanishes on the right)
  jar(c, 66, 288, '#e88ca0', '#b84a68');
  if (!d.has('missing-jar')) jar(c, 104, 288, '#f2b04e', '#b8732a');
  jar(c, 142, 288, '#8fd0c2', '#3f8a7a');
  // steamer baskets with steam
  for (let i = 0; i < 3; i++) ell(c, 186, 282 - i * 11, 22, 8, i % 2 ? '#c99a5e' : '#dcb078');
  for (const dx of [-10, 2, 12]) {
    curve(c, [[186 + dx, 244], [180 + dx, 230], [190 + dx, 218], [184 + dx, 205]], 'rgba(255,240,220,0.55)', 3);
  }
  // vendor peeking over the left counter
  circ(c, 104, 238, 15, '#e8b48c');
  ell(c, 104, 226, 17, 7, '#c94f4f');
  circ(c, 99, 238, 2, '#33241e'); circ(c, 109, 238, 2, '#33241e');
  curve(c, [[99, 245], [104, 248], [109, 245]], '#8a4a3a', 2);

  // right stall goods: fruit crates (one orange turns plum-purple)
  fruitCrate(c, 396, 288, ['#e86a5a', '#f28c4e', '#e86a5a']);
  const oranges = ['#f28c2e', '#f59e3c', '#f28c2e', '#f59e3c', '#f28c2e', '#f59e3c', '#f28c2e'];
  if (d.has('plum-fruit')) oranges[5] = '#7a4a9e';
  fruitCrate(c, 468, 288, oranges);
  // hanging dried goods + vendor
  for (let i = 0; i < 4; i++) {
    const x = 368 + i * 18;
    line(c, x, 206, x, 222, '#3a2618', 1.6);
    ell(c, x, 232, 6, 11, i % 2 ? '#d96a4a' : '#e8a13c');
  }
  circ(c, 500, 240, 15, '#c98a5e');
  ell(c, 500, 228, 17, 7, '#2e8b8b');
  circ(c, 495, 240, 2, '#33241e'); circ(c, 505, 240, 2, '#33241e');
  curve(c, [[495, 247], [500, 250], [505, 247]], '#6b3a2a', 2);

  // centre arch sign — its emblem swaps a lantern for a star
  rr(c, 224, 196, 9, 146, 3, '#4a2c1a');
  rr(c, 327, 196, 9, 146, 3, '#4a2c1a');
  rr(c, 214, 132, 132, 52, 10, '#6d3a2a');
  rr(c, 220, 138, 120, 40, 8, '#8a4a32');
  glow(c, 280, 158, 52, 'rgba(255,190,90,0.9)', 0.4);
  if (d.has('sign-emblem')) star(c, 280, 158, 17, '#ffe9a8');
  else lantern(c, 280, 158, 15, '#f2762e');
  for (const sx of [238, 322]) sparkle(c, sx, 158, 7, '#ffd98a');
  bunting(c, 233, 214, 327, 214, 20, ['#e86a5a', '#f2b04e', '#2e8b8b', '#e88ca0', '#7ab648'], { n: 5 });

  // shoppers strolling the lane
  shopper(c, 262, 392, 0.92, '#3f6b8a', '#e8b13c');
  shopper(c, 316, 398, 0.8, '#a04a6b', '#f6e3c2');

  // crates, barrel and the market cat
  rr(c, 30, 352, 74, 44, 4, '#8a5a33');
  for (let i = 0; i < 4; i++) line(c, 42 + i * 18, 356, 42 + i * 18, 392, 'rgba(60,32,16,0.5)', 2);
  rr(c, 30, 352, 74, 9, 4, '#a9713f');
  cat(c, 66, 354, 0.82, '#e8913c', { stripes: true, collar: '#c94f4f', bell: true, tailTip: d.has('cat-tail') ? '#fff4e0' : null });
  ell(c, 492, 392, 30, 8, 'rgba(20,14,34,0.35)');
  rr(c, 466, 344, 52, 52, 10, '#7a4a2b');
  ell(c, 492, 346, 26, 8, '#96603a');
  line(c, 466, 362, 518, 362, '#4a2c1a', 4);
  line(c, 466, 382, 518, 382, '#4a2c1a', 4);
  lantern(c, 492, 322, 14, '#e88ca0');

  if (d.has('lane-flower')) {
    line(c, 238, 398, 238, 382, '#5a8a4a', 2.4);
    flower(c, 238, 376, 9, '#f2f0ff', '#f7c948');
    ell(c, 230, 390, 7, 3.4, '#5a8a4a', -0.5);
  }

  // two strings of lanterns overhead (one changes colour)
  lanternString(c, -14, 26, 574, 14, 30, 7, ['#f2762e', '#e84a4a', '#f2b04e', '#e88ca0', '#2e8b8b', '#f2762e', '#e84a4a'],
    { r: 13, recolor: d.has('lantern-colour') ? { 1: '#2ec4b6' } : null });
  lanternString(c, -14, 96, 574, 86, 34, 6, ['#e88ca0', '#f2b04e', '#2e8b8b', '#e84a4a', '#f2762e', '#e88ca0'], { r: 11 });
}
