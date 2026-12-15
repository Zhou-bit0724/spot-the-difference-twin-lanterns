// scene-windowsill.js — Level 2: The Cat's Sunny Windowsill.
import { W, H, seeded, circ, ell, rr, strokeRR, poly, line, curve, glow, sparkle, cloud, bird, flower, book, cat } from './paint.js';

function plantPot(c, x, y, s, potCol, flowers, skipFlower = -1) {
  poly(c, [[x - 17 * s, y - 26 * s], [x + 17 * s, y - 26 * s], [x + 13 * s, y], [x - 13 * s, y]], potCol);
  rr(c, x - 19 * s, y - 32 * s, 38 * s, 9 * s, 3 * s, potCol);
  const rnd = seeded(Math.floor(x * 3 + y));
  for (let i = 0; i < 11; i++) {
    const a = -Math.PI / 2 + (rnd() - 0.5) * 1.9;
    const len = (26 + rnd() * 24) * s;
    const ex = x + Math.cos(a) * len, ey = y - 30 * s + Math.sin(a) * len;
    curve(c, [[x, y - 30 * s], [(x + ex) / 2, (y - 30 * s + ey) / 2], [ex, ey]], '#4a7a3f', 2.2);
    ell(c, ex, ey, 8 * s, 4.6 * s, rnd() > 0.5 ? '#5a9a4a' : '#6fae57', a + 0.6);
  }
  flowers.forEach(([dx, dy, col], i) => {
    if (i === skipFlower) return;
    flower(c, x + dx * s, y + dy * s, 7.5 * s, col);
  });
}

function butterfly(c, x, y, s, col) {
  ell(c, x - 8 * s, y - 5 * s, 9 * s, 6 * s, col, -0.6);
  ell(c, x + 8 * s, y - 5 * s, 9 * s, 6 * s, col, 0.6);
  ell(c, x - 7 * s, y + 5 * s, 7 * s, 5 * s, col, 0.5);
  ell(c, x + 7 * s, y + 5 * s, 7 * s, 5 * s, col, -0.5);
  ell(c, x, y, 2.4 * s, 8 * s, '#3a2a3a');
  curve(c, [[x, y - 7 * s], [x - 5 * s, y - 14 * s], [x - 8 * s, y - 15 * s]], '#3a2a3a', 1.4);
  curve(c, [[x, y - 7 * s], [x + 5 * s, y - 14 * s], [x + 8 * s, y - 15 * s]], '#3a2a3a', 1.4);
}

export function drawWindowsill(c, d) {
  const rnd = seeded(2202);
  // warm plaster wall, wainscot and floorboards
  const wg = c.createLinearGradient(0, 0, 0, H);
  wg.addColorStop(0, '#f7e3c2'); wg.addColorStop(0.7, '#f2d3a8'); wg.addColorStop(1, '#e8bf92');
  c.fillStyle = wg; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) circ(c, rnd() * W, rnd() * 320, 1.6, 'rgba(190,140,90,0.25)');
  rr(c, 0, 322, W, 10, 0, '#c98f5e');
  rr(c, 0, 332, W, 88, 0, '#b07a4a');
  for (let i = 0; i < 9; i++) line(c, 0, 342 + i * 10, W, 342 + i * 10, 'rgba(90,55,28,0.35)', 1.6);
  for (let i = 0; i < 7; i++) line(c, 30 + i * 84, 332, 10 + i * 84, 420, 'rgba(90,55,28,0.3)', 1.6);
  ell(c, 300, 394, 210, 30, '#b8544f');
  ell(c, 300, 394, 186, 24, '#c96a5e');
  ell(c, 300, 394, 150, 17, '#e0a184');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circ(c, 300 + Math.cos(a) * 168, 394 + Math.sin(a) * 20, 3, '#f6e3c2');
  }

  // ---- the big arched window and the garden beyond
  c.save();
  c.beginPath();
  c.moveTo(78, 296); c.lineTo(78, 120);
  c.quadraticCurveTo(78, 38, 196, 38);
  c.quadraticCurveTo(314, 38, 314, 120);
  c.lineTo(314, 296); c.closePath();
  c.clip();
  const sg = c.createLinearGradient(0, 30, 0, 300);
  sg.addColorStop(0, '#8fd4f2'); sg.addColorStop(0.55, '#c4ecf7'); sg.addColorStop(1, '#fdf3cf');
  c.fillStyle = sg; c.fillRect(70, 30, 252, 272);
  glow(c, 262, 82, 70, 'rgba(255,230,150,0.95)', 0.8);
  circ(c, 262, 82, 26, '#ffdf7a');
  circ(c, 262, 82, 20, '#ffeeb0');
  cloud(c, 140, 84, 0.85, 'rgba(255,255,255,0.95)');
  cloud(c, 232, 130, 0.6, 'rgba(255,255,255,0.85)');
  bird(c, 168, 128, 0.9, '#4a6b8a');
  bird(c, 202, 108, 0.7, '#4a6b8a');
  // rolling hills, a tree, garden flowers
  ell(c, 110, 318, 150, 66, '#8fce6e');
  ell(c, 300, 326, 150, 74, '#6fb857');
  rr(c, 118, 196, 13, 66, 5, '#7a4a2b');
  for (const [x, y, r, col] of [[124, 168, 42, '#5a9a4a'], [94, 190, 30, '#6fae57'], [156, 188, 32, '#4a8a42'], [124, 142, 30, '#7ab648']]) circ(c, x, y, r, col);
  for (let i = 0; i < 14; i++) circ(c, 92 + rnd() * 70, 138 + rnd() * 66, 3.4, '#e86a5a');
  const frnd = seeded(31);
  for (let i = 0; i < 26; i++) {
    const x = 84 + frnd() * 224, y = 258 + frnd() * 36;
    flower(c, x, y, 4.6, ['#f28bb4', '#fff4e0', '#f7c948', '#b48ce8'][i % 4]);
  }
  butterfly(c, 150, 168, 0.85, '#f28c4e');
  if (d.has('extra-butterfly')) butterfly(c, 252, 176, 0.85, '#7a9ee8');
  c.restore();
  // frame and muntins
  c.strokeStyle = '#8a5a33'; c.lineWidth = 10;
  c.beginPath();
  c.moveTo(78, 296); c.lineTo(78, 120);
  c.quadraticCurveTo(78, 38, 196, 38);
  c.quadraticCurveTo(314, 38, 314, 120);
  c.lineTo(314, 296); c.stroke();
  line(c, 196, 40, 196, 296, '#8a5a33', 6);
  line(c, 80, 168, 312, 168, '#8a5a33', 6);
  line(c, 80, 234, 312, 234, '#8a5a33', 5);
  // sunlight spilling in
  poly(c, [[96, 300], [300, 300], [380, 420], [150, 420]], 'rgba(255,236,170,0.20)');

  // curtains with polka dots and tiebacks (left tie changes colour)
  for (const side of [0, 1]) {
    const x0 = side ? 300 : 52;
    const dir = side ? 1 : -1;
    c.fillStyle = '#e88ca0';
    c.beginPath();
    c.moveTo(x0, 30);
    c.quadraticCurveTo(x0 + dir * 34, 130, x0 + dir * 16, 196);
    c.quadraticCurveTo(x0 + dir * 30, 262, x0 + dir * 24, 306);
    c.lineTo(x0 - dir * 6, 306);
    c.quadraticCurveTo(x0 - dir * 2, 160, x0, 30);
    c.fill();
    const crnd = seeded(side ? 5 : 4);
    for (let i = 0; i < 16; i++) {
      circ(c, x0 + dir * (2 + crnd() * 22), 48 + crnd() * 244, 3.2, 'rgba(255,244,230,0.75)');
    }
    const tieCol = side === 0 && d.has('curtain-tie') ? '#2e8b8b' : '#c94f6b';
    ell(c, x0 + dir * 13, 198, 13, 8, tieCol, dir * 0.5);
    circ(c, x0 + dir * 22, 206, 5, '#f7c948');
  }
  rr(c, 38, 22, 316, 9, 4, '#8a5a33');
  circ(c, 36, 26, 8, '#c98f3c'); circ(c, 356, 26, 8, '#c98f3c');

  // sill with plants (one pink bloom goes missing) and a watering can
  rr(c, 58, 296, 276, 14, 4, '#a9713f');
  rr(c, 58, 296, 276, 5, 3, '#c98f5e');
  plantPot(c, 112, 298, 0.92, '#c96a4a', [[-20, -58, '#f28bb4'], [16, -64, '#f7c948']]);
  plantPot(c, 198, 298, 1.05, '#2e8b8b', [[-24, -66, '#f28bb4'], [2, -80, '#f28bb4'], [26, -62, '#fff4e0']],
    d.has('missing-bloom') ? 1 : -1);
  plantPot(c, 282, 298, 0.85, '#e8a13c', [[-14, -56, '#b48ce8'], [18, -60, '#f28bb4']]);
  // watering can
  ell(c, 330, 322, 17, 14, '#7ab648');
  curve(c, [[318, 314], [300, 302], [292, 296]], '#5a8a3a', 5);
  circ(c, 290, 295, 6, '#5a8a3a');
  curve(c, [[344, 310], [358, 300], [346, 292]], '#5a8a3a', 4);

  // wall clock (its hands jump on the right)
  glow(c, 388, 76, 44, 'rgba(255,220,160,0.8)', 0.35);
  circ(c, 388, 76, 30, '#8a5a33');
  circ(c, 388, 76, 25, '#fdf6e3');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circ(c, 388 + Math.cos(a) * 20, 76 + Math.sin(a) * 20, i % 3 === 0 ? 2.6 : 1.4, '#8a5a33');
  }
  const hourA = d.has('clock-hands') ? -0.4 : -2.2;
  const minA = d.has('clock-hands') ? 2.6 : 0.9;
  line(c, 388, 76, 388 + Math.cos(hourA) * 13, 76 + Math.sin(hourA) * 13, '#4a3220', 4);
  line(c, 388, 76, 388 + Math.cos(minA) * 19, 76 + Math.sin(minA) * 19, '#4a3220', 2.6);
  circ(c, 388, 76, 3.4, '#c94f4f');

  // bookshelf (one spine changes colour)
  rr(c, 430, 44, 112, 176, 6, '#8a5a33');
  rr(c, 438, 52, 96, 160, 4, '#6d4525');
  const spineCols = ['#c94f4f', '#2e8b8b', '#e8a13c', '#7a5aa8', '#5a9a4a', '#e88ca0', '#3f6b8a', '#d96a4a'];
  for (let shelf = 0; shelf < 3; shelf++) {
    const baseY = 104 + shelf * 54;
    let x = 444;
    const brnd = seeded(60 + shelf);
    for (let i = 0; i < 6; i++) {
      const w = 10 + brnd() * 4.5, h = 34 + brnd() * 10;
      let col = spineCols[(i + shelf * 3) % spineCols.length];
      if (shelf === 1 && i === 3 && d.has('book-spine')) col = '#f2f0e6';
      if (shelf === 2 && i === 5) { // a leaning book
        c.save(); c.translate(x + 6, baseY); c.rotate(0.28); book(c, -6, -h, w, h, col); c.restore();
      } else book(c, x, baseY - h, w, h, col);
      x += w + 2.5;
    }
    rr(c, 438, baseY, 96, 7, 2, '#8a5a33');
  }
  // tiny plant and photo frame on the shelf top row gap
  circ(c, 516, 84, 9, '#f2b04e');
  sparkle(c, 516, 84, 5, '#fff4e0');

  // hanging plant, top-right corner (a flower appears on the right)
  line(c, 512, 0, 512, 34, '#8a6b3a', 2.4);
  poly(c, [[492, 34], [532, 34], [524, 58], [500, 58]], '#c96a4a');
  const hrnd = seeded(9);
  for (let i = 0; i < 9; i++) {
    const x = 494 + hrnd() * 36, len = 34 + hrnd() * 52;
    curve(c, [[x, 40], [x + (hrnd() - 0.5) * 22, 40 + len * 0.6], [x + (hrnd() - 0.5) * 28, 40 + len]], '#4a7a3f', 2);
    for (let j = 0; j < 4; j++) ell(c, x + (hrnd() - 0.5) * 20, 52 + hrnd() * len * 0.8, 7, 4, '#5a9a4a', hrnd() * 3);
  }
  if (d.has('hanging-flower')) flower(c, 498, 96, 9, '#f28bb4');

  // little tea table (the cup loses its stripe)
  ell(c, 108, 404, 62, 9, 'rgba(90,55,28,0.3)');
  rr(c, 102, 352, 9, 50, 3, '#7a4a2b');
  rr(c, 52, 344, 112, 11, 5, '#96603a');
  ell(c, 108, 346, 56, 7, '#b07a4a');
  // teapot
  ell(c, 84, 328, 24, 18, '#2e8b8b');
  ell(c, 84, 314, 12, 6, '#256b6b');
  circ(c, 84, 308, 5, '#f7c948');
  curve(c, [[62, 324], [48, 318], [44, 308]], '#256b6b', 7);
  curve(c, [[106, 318], [120, 322], [106, 336]], '#256b6b', 5);
  for (const dx of [-6, 5]) curve(c, [[84 + dx, 300], [80 + dx, 290], [88 + dx, 282]], 'rgba(255,255,255,0.65)', 2.6);
  // cup and saucer
  ell(c, 140, 344, 17, 4.6, '#fdf6e3');
  poly(c, [[128, 322], [152, 322], [148, 342], [132, 342]], '#fdf6e3');
  ell(c, 140, 322, 12, 3.6, '#a9713f');
  if (!d.has('cup-stripe')) rr(c, 129, 330, 22, 5, 2, '#c94f6b');
  curve(c, [[152, 326], [162, 330], [150, 338]], '#e8d5ae', 3.4);
  // biscuits
  ell(c, 62, 342, 13, 4, '#fdf6e3');
  circ(c, 58, 338, 7, '#dcb078'); circ(c, 68, 339, 7, '#c99a5e');
  circ(c, 56, 336, 1.8, '#6d4525'); circ(c, 66, 337, 1.8, '#6d4525'); circ(c, 70, 341, 1.8, '#6d4525');

  // the cat asleep on a cushion (her bell goes missing)
  ell(c, 452, 398, 86, 14, 'rgba(90,55,28,0.3)');
  ell(c, 452, 372, 82, 30, '#7a5aa8');
  ell(c, 452, 364, 76, 26, '#8a6ab8');
  for (let i = 0; i < 9; i++) circ(c, 396 + i * 14, 380 + Math.sin(i * 1.4) * 5, 3, 'rgba(246,227,194,0.7)');
  for (const dx of [-78, 78]) { line(c, 452 + dx, 372, 452 + dx * 1.06, 388, '#f7c948', 3); circ(c, 452 + dx * 1.06, 391, 4, '#f7c948'); }
  cat(c, 458, 366, 1.08, '#e8e2d4', { sleeping: true, collar: '#c94f6b', bell: !d.has('cat-bell'), stripes: true });
  // sleepy Zzz
  c.fillStyle = 'rgba(122,90,168,0.85)';
  c.font = 'bold 17px Georgia, serif';
  c.fillText('z', 398, 306);
  c.font = 'bold 23px Georgia, serif';
  c.fillText('z', 384, 286);
  c.font = 'bold 30px Georgia, serif';
  c.fillText('Z', 364, 260);
  // ball of yarn with a trailing strand
  circ(c, 356, 388, 15, '#e88ca0');
  for (const a of [0.4, 1.2, 2.1, 2.9]) {
    c.strokeStyle = '#c96a86'; c.lineWidth = 2;
    c.beginPath(); c.ellipse(356, 388, 14, 6, a, 0, Math.PI * 2); c.stroke();
  }
  curve(c, [[368, 396], [396, 404], [428, 398], [452, 406]], '#e88ca0', 2.4);
}
