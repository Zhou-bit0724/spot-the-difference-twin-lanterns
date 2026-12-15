// scene-forest.js — Level 3: Forest Tea Party.
import { W, H, seeded, skyGrad, circ, ell, rr, poly, line, curve, glow, sparkle, lantern, bunting, flower, mushroom, grassTufts } from './paint.js';

function bigTree(c, x, flip, rnd) {
  // trunk with roots and a hollow
  poly(c, [[x - 26, 420], [x - 15, 180], [x - 8, 90], [x + 12, 90], [x + 18, 200], [x + 30, 420]], '#5d3f28');
  poly(c, [[x - 26, 420], [x - 44, 420], [x - 20, 372]], '#4f3520');
  poly(c, [[x + 30, 420], [x + 50, 420], [x + 24, 368]], '#4f3520');
  for (let i = 0; i < 6; i++) {
    curve(c, [[x - 12 + i * 6, 400], [x - 16 + i * 7, 300], [x - 10 + i * 5, 190]], 'rgba(40,24,12,0.45)', 2.4);
  }
  ell(c, x + 2, 316, 13, 19, '#33200f');
  ell(c, x + 2, 316, 9, 14, '#1f1308');
  // branches reaching in
  curve(c, [[x, 130], [x + flip * 70, 104], [x + flip * 138, 96]], '#5d3f28', 13);
  curve(c, [[x, 180], [x + flip * 54, 164], [x + flip * 96, 168]], '#5d3f28', 9);
  // canopy blobs
  const cols = ['#2f6b3a', '#3a7d44', '#4a9152', '#5aa85e'];
  for (let i = 0; i < 26; i++) {
    const cx = x + (rnd() - 0.5) * 190 + flip * 26;
    const cy = 8 + rnd() * 104;
    circ(c, cx, cy, 24 + rnd() * 30, cols[Math.floor(rnd() * cols.length)]);
  }
  for (let i = 0; i < 20; i++) {
    ell(c, x + (rnd() - 0.5) * 200 + flip * 26, 16 + rnd() * 96, 10, 6, 'rgba(190,240,160,0.35)', rnd() * 3);
  }
}

function owl(c, x, y, awake) {
  ell(c, x, y, 17, 21, '#8a6238');
  ell(c, x, y + 7, 12, 13, '#e8d0a8');
  poly(c, [[x - 15, y - 16], [x - 17, y - 27], [x - 5, y - 19]], '#8a6238');
  poly(c, [[x + 15, y - 16], [x + 17, y - 27], [x + 5, y - 19]], '#8a6238');
  circ(c, x - 7, y - 8, 7.4, '#fdf6e3');
  circ(c, x + 7, y - 8, 7.4, '#fdf6e3');
  if (awake) {
    circ(c, x - 7, y - 8, 3.6, '#2c2226');
    circ(c, x + 7, y - 8, 3.6, '#2c2226');
    circ(c, x - 6, y - 9.4, 1.2, '#fff');
    circ(c, x + 8, y - 9.4, 1.2, '#fff');
  } else {
    curve(c, [[x - 12, y - 8], [x - 7, y - 5], [x - 2, y - 8]], '#4a3220', 2.2);
    curve(c, [[x + 2, y - 8], [x + 7, y - 5], [x + 12, y - 8]], '#4a3220', 2.2);
  }
  poly(c, [[x - 3.4, y - 1], [x + 3.4, y - 1], [x, y + 4]], '#e8a13c');
  for (const dx of [-6, 0, 6]) curve(c, [[x + dx - 3, y + 8], [x + dx, y + 11], [x + dx + 3, y + 8]], '#b8935e', 1.8);
  ell(c, x - 16, y + 4, 6, 13, '#75522e', 0.25);
  ell(c, x + 16, y + 4, 6, 13, '#75522e', -0.25);
}

function rabbit(c, x, y, bow) {
  ell(c, x, y - 12, 21, 17, '#e8e2d8');
  circ(c, x - 16, y - 26, 13, '#e8e2d8');
  ell(c, x - 21, y - 48, 5.4, 17, '#e8e2d8', -0.14);
  ell(c, x - 21, y - 48, 2.8, 12, '#f2b8c6', -0.14);
  ell(c, x - 9, y - 49, 5.4, 17, '#e8e2d8', 0.18);
  ell(c, x - 9, y - 49, 2.8, 12, '#f2b8c6', 0.18);
  if (bow) {
    poly(c, [[x - 15, y - 38], [x - 26, y - 45], [x - 25, y - 31]], '#e84a7a');
    poly(c, [[x - 15, y - 38], [x - 4, y - 45], [x - 5, y - 31]], '#e84a7a');
    circ(c, x - 15, y - 38, 3.6, '#c94f6b');
  }
  circ(c, x - 20, y - 27, 2.4, '#2c2226');
  circ(c, x - 28, y - 22, 2.2, '#e88ca0');
  ell(c, x + 20, y - 18, 8, 8, '#fdfaf2');
  ell(c, x - 12, y - 2, 11, 4.6, '#e8e2d8');
  ell(c, x + 8, y - 2, 11, 4.6, '#e8e2d8');
}

export function drawForest(c, d) {
  const rnd = seeded(3303);
  skyGrad(c, [[0, '#bfe8c8'], [0.4, '#d8f2c0'], [0.75, '#f2ecc0'], [1, '#e8e0a8']]);
  glow(c, 280, 60, 230, 'rgba(255,246,190,0.95)', 0.75);
  // distant tree line
  for (let i = 0; i < 15; i++) {
    const x = 16 + i * 38 + rnd() * 14;
    circ(c, x, 196 + rnd() * 22, 30 + rnd() * 18, i % 2 ? '#7ab648' : '#8fce6e');
    rr(c, x - 4, 214, 8, 44, 3, '#6d8a4a');
  }
  // meadow
  ell(c, 280, 452, 360, 118, '#6fb857');
  ell(c, 280, 438, 320, 96, '#7fc465');
  poly(c, [[246, 420], [270, 336], [296, 336], [330, 420]], '#e8d9a8');
  for (let i = 0; i < 12; i++) ell(c, 258 + rnd() * 58, 344 + rnd() * 70, 9, 4, 'rgba(190,160,100,0.5)');

  bigTree(c, 44, 1, seeded(41));
  bigTree(c, 516, -1, seeded(42));

  // bunting and lanterns strung between the trees (one lantern vanishes)
  bunting(c, 92, 128, 468, 128, 44, ['#e86a5a', '#f2b04e', '#2e8b8b', '#e88ca0', '#7a5aa8'], { n: 11 });
  const lanternXs = [150, 226, 334, 410];
  lanternXs.forEach((x, i) => {
    if (i === 2 && d.has('missing-lantern')) return;
    const y = 150 + Math.sin((x - 92) / 376 * Math.PI) * 26;
    line(c, x, y - 22, x, y - 12, '#4a3a28', 1.8);
    lantern(c, x, y, 12, ['#f2762e', '#e88ca0', '#f2b04e', '#2ec4b6'][i]);
  });

  // owl on the right branch (wakes up on the right panel)
  owl(c, 448, 146, d.has('owl-awake'));
  line(c, 424, 168, 472, 168, '#5d3f28', 6);

  // ---- the tea table
  ell(c, 280, 372, 168, 17, 'rgba(40,80,40,0.3)');
  rr(c, 268, 318, 10, 48, 3, '#6d4525');
  rr(c, 372 - 84, 318, 10, 48, 3, '#6d4525');
  // tablecloth
  poly(c, [[128, 292], [432, 292], [446, 330], [114, 330]], '#fdf6e3');
  for (let i = 0; i < 9; i++) circ(c, 132 + i * 37, 330, 17, '#fdf6e3');
  rr(c, 128, 286, 304, 12, 5, '#f6e3c2');
  for (let i = 0; i < 12; i++) circ(c, 146 + i * 25, 312, 3.4, 'rgba(232,140,160,0.65)');
  // cake stand with a cherry-topped cake (cherry goes missing)
  rr(c, 196, 268, 7, 20, 2, '#b8c4cc');
  ell(c, 200, 290, 24, 5, '#b8c4cc');
  ell(c, 200, 268, 40, 8, '#e8eef2');
  rr(c, 168, 238, 64, 28, 7, '#f2b8c6');
  rr(c, 168, 238, 64, 10, 5, '#fdf0f4');
  for (let i = 0; i < 6; i++) circ(c, 176 + i * 10, 250, 4.6, '#fdf0f4');
  for (const dx of [-20, 20]) { circ(c, 200 + dx, 234, 6, '#c92a42'); line(c, 200 + dx, 229, 204 + dx, 222, '#4a6b35', 1.8); }
  if (!d.has('cake-cherry')) { circ(c, 200, 230, 7, '#c92a42'); line(c, 200, 224, 205, 216, '#4a6b35', 1.8); circ(c, 197, 227, 2, 'rgba(255,255,255,0.7)'); }
  // teapot (its stripe changes colour)
  ell(c, 300, 264, 30, 23, '#2e8b8b');
  rr(c, 272, 256, 56, 8, 4, d.has('teapot-stripe') ? '#e84a7a' : '#f7c948');
  ell(c, 300, 244, 14, 7, '#256b6b');
  circ(c, 300, 237, 6, '#f7c948');
  curve(c, [[272, 258], [252, 250], [248, 236]], '#256b6b', 9);
  curve(c, [[328, 252], [348, 258], [330, 276]], '#256b6b', 6);
  for (const dx of [-7, 6]) curve(c, [[300 + dx, 228], [295 + dx, 216], [304 + dx, 206]], 'rgba(255,255,255,0.7)', 3);
  // cups (one extra cup appears)
  const cup = (x, col) => {
    ell(c, x, 290, 15, 4, '#e8eef2');
    poly(c, [[x - 11, 272], [x + 11, 272], [x + 8, 288], [x - 8, 288]], '#fdf6e3');
    ell(c, x, 272, 11, 3.4, '#a9713f');
    rr(c, x - 10, 279, 20, 4.4, 2, col);
    curve(c, [[x + 11, 276], [x + 19, 280], [x + 9, 286]], '#e8d5ae', 3);
  };
  cup(150, '#e86a5a');
  cup(356, '#7a5aa8');
  if (d.has('extra-cup')) cup(404, '#2e8b8b');
  // honey pot and sandwiches
  rr(c, 238, 262, 26, 26, 8, '#e8a13c');
  ell(c, 251, 262, 13, 5, '#c9822a');
  line(c, 258, 252, 268, 240, '#8a5a33', 4);
  circ(c, 270, 238, 6, '#f2b04e');
  poly(c, [[382, 288], [398, 268], [414, 288]], '#f6e3c2');
  poly(c, [[386, 282], [398, 268], [410, 282]], '#a8d88a');
  // jam jars
  rr(c, 116, 264, 20, 24, 6, '#c92a42'); rr(c, 114, 258, 24, 8, 3, '#e8d5ae');
  rr(c, 420, 264, 20, 24, 6, '#7a4a9e'); rr(c, 418, 258, 24, 8, 3, '#e8d5ae');

  // stump stools, rabbit (bow appears), hedgehog with an apple
  for (const x of [148, 412]) {
    rr(c, x - 26, 330, 52, 34, 7, '#8a6238');
    ell(c, x, 332, 26, 8, '#dcb078');
    ell(c, x, 332, 16, 5, '#c99a5e');
    ell(c, x, 332, 7, 2.6, '#a9713f');
  }
  rabbit(c, 196, 412, d.has('rabbit-bow'));
  // hedgehog
  ell(c, 462, 392, 30, 20, '#8a6238');
  const hrnd = seeded(13);
  for (let i = 0; i < 26; i++) {
    const a = Math.PI + hrnd() * Math.PI;
    const x = 462 + Math.cos(a) * 26, y = 392 + Math.sin(a) * 17;
    line(c, x, y, x + Math.cos(a) * 9, y + Math.sin(a) * 9, '#6d4a26', 2.6);
  }
  ell(c, 436, 394, 12, 10, '#e8d0a8');
  circ(c, 430, 392, 2.6, '#2c2226');
  circ(c, 426, 398, 2.4, '#c96a86');
  circ(c, 468, 366, 9, '#c92a42');
  line(c, 468, 358, 472, 350, '#4a6b35', 2);
  ell(c, 476, 354, 6, 3.4, '#5a9a4a', -0.5);

  // mushrooms (the big one loses its spots), flowers, fireflies
  mushroom(c, 76, 392, 1.5, '#d94a4a', d.has('mushroom-spots') ? 0 : 6, seeded(21));
  mushroom(c, 112, 404, 0.9, '#e88ca0', 4, seeded(22));
  mushroom(c, 500, 356, 1.1, '#e8a13c', 5, seeded(23));
  mushroom(c, 530, 392, 0.8, '#d94a4a', 4, seeded(24));
  const frnd = seeded(55);
  for (let i = 0; i < 34; i++) {
    const x = 20 + frnd() * 520, y = 356 + frnd() * 58;
    if (Math.abs(x - 280) < 120 && y < 380) continue;
    flower(c, x, y, 5.4, ['#f28bb4', '#fff4e0', '#f7c948', '#b48ce8', '#f28c4e'][i % 5]);
  }
  // one special flower by the path changes colour
  line(c, 352, 402, 352, 384, '#4a7a3f', 2.6);
  flower(c, 352, 378, 10, d.has('path-flower') ? '#7a9ee8' : '#f28bb4');
  grassTufts(c, seeded(66), 42, 348, 418, ['#4a9152', '#5aa85e', '#3a7d44']);
  const ff = seeded(88);
  for (let i = 0; i < 22; i++) {
    const x = 30 + ff() * 500, y = 150 + ff() * 220;
    glow(c, x, y, 12, 'rgba(255,240,160,0.9)', 0.5);
    circ(c, x, y, 2.2, '#fff6c8');
  }
  // butterflies
  for (const [x, y, col] of [[196, 196, '#f28c4e'], [388, 210, '#b48ce8']]) {
    ell(c, x - 8, y - 4, 9, 6, col, -0.6); ell(c, x + 8, y - 4, 9, 6, col, 0.6);
    ell(c, x, y, 2.4, 8, '#3a2a3a');
  }
  // a carved heart on the left trunk appears
  if (d.has('trunk-heart')) {
    c.fillStyle = '#e86a8a';
    c.beginPath();
    c.moveTo(46, 262);
    c.bezierCurveTo(30, 246, 34, 228, 46, 238);
    c.bezierCurveTo(58, 228, 62, 246, 46, 262);
    c.fill();
  }
}
