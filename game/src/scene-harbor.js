// scene-harbor.js — Level 4: Harbor at Dusk.
import { W, H, seeded, skyGrad, circ, ell, rr, poly, line, curve, glow, sparkle, starField, cloud, bird, lantern } from './paint.js';

function sailboat(c, x, y, s, sailCol, stripeCol, flagCol) {
  // hull
  poly(c, [[x - 44 * s, y], [x + 44 * s, y], [x + 30 * s, y + 20 * s], [x - 30 * s, y + 20 * s]], '#8a4a32');
  rr(c, x - 44 * s, y - 5 * s, 88 * s, 7 * s, 3 * s, '#a9713f');
  line(c, x, y - 4 * s, x, y - 96 * s, '#5d3f28', 4 * s);
  // sails
  poly(c, [[x + 4 * s, y - 94 * s], [x + 4 * s, y - 10 * s], [x + 40 * s, y - 10 * s]], sailCol);
  poly(c, [[x - 4 * s, y - 88 * s], [x - 4 * s, y - 10 * s], [x - 34 * s, y - 10 * s]], '#fdf0dc');
  // stripe across the big sail
  c.save();
  c.beginPath();
  c.moveTo(x + 4 * s, y - 94 * s); c.lineTo(x + 4 * s, y - 10 * s); c.lineTo(x + 40 * s, y - 10 * s);
  c.closePath(); c.clip();
  rr(c, x, y - 46 * s, 44 * s, 13 * s, 0, stripeCol);
  c.restore();
  if (flagCol) poly(c, [[x, y - 96 * s], [x + 20 * s, y - 90 * s], [x, y - 84 * s]], flagCol);
  circ(c, x - 16 * s, y + 8 * s, 4.4 * s, '#f7c948');
  circ(c, x + 2 * s, y + 8 * s, 4.4 * s, '#f7c948');
  circ(c, x + 20 * s, y + 8 * s, 4.4 * s, '#f7c948');
  ell(c, x, y + 26 * s, 46 * s, 5 * s, 'rgba(255,220,180,0.35)');
}

function house(c, x, y, w, h, wall, roof, litWindows, darkIndex = -1) {
  rr(c, x, y - h, w, h, 3, wall);
  poly(c, [[x - 6, y - h], [x + w / 2, y - h - 26], [x + w + 6, y - h]], roof);
  rr(c, x + w - 16, y - h - 22, 10, 20, 2, '#8a5a4a');
  for (let i = 0; i < litWindows; i++) {
    const wx = x + 10 + i * (w - 24) / Math.max(1, litWindows - 1 || 1);
    const lit = i !== darkIndex;
    if (lit) glow(c, wx + 6, y - h + 26, 20, 'rgba(255,205,110,0.9)', 0.5);
    rr(c, wx, y - h + 18, 12, 16, 2, lit ? '#ffd98a' : '#3a3a5e');
    line(c, wx + 6, y - h + 18, wx + 6, y - h + 34, '#8a5a33', 1.6);
  }
  rr(c, x + w / 2 - 8, y - 30, 16, 30, 6, '#6d4525');
  circ(c, x + w / 2 + 4, y - 15, 2, '#f7c948');
}

export function drawHarbor(c, d) {
  const rnd = seeded(4404);
  skyGrad(c, [[0, '#3a3a72'], [0.32, '#8a4a7a'], [0.55, '#e86a6b'], [0.72, '#f7a65a'], [1, '#f7c46b']]);
  starField(c, rnd, 42, 110);
  if (d.has('evening-star')) { sparkle(c, 84, 52, 13, '#fff0c0'); circ(c, 84, 52, 3.4, '#fff8e0'); }
  // low sun and clouds
  glow(c, 280, 252, 150, 'rgba(255,190,100,0.95)', 0.8);
  circ(c, 280, 252, 44, '#ffd98a');
  circ(c, 280, 252, 36, '#ffeeb8');
  cloud(c, 120, 96, 1.0, 'rgba(122,74,122,0.75)');
  cloud(c, 440, 74, 0.85, 'rgba(90,58,110,0.8)');
  cloud(c, 330, 140, 0.7, 'rgba(232,140,140,0.65)');
  cloud(c, 96, 168, 0.62, 'rgba(247,166,110,0.6)');
  // gulls (one goes missing)
  bird(c, 150, 130, 1.1, '#3a2a4a');
  bird(c, 196, 106, 0.85, '#3a2a4a');
  if (!d.has('missing-gull')) bird(c, 404, 122, 1.0, '#3a2a4a');
  bird(c, 452, 152, 0.75, '#3a2a4a');

  // headland with houses on the left (one window goes dark)
  poly(c, [[0, 268], [0, 210], [70, 196], [150, 222], [196, 268]], '#4a3a5e');
  house(c, 14, 224, 56, 48, '#e8b48c', '#8a3b4a', 2);
  house(c, 82, 234, 62, 56, '#f2d3a8', '#6d3a5e', 3, d.has('dark-window') ? 1 : -1);
  house(c, 150, 250, 48, 40, '#d99a7a', '#8a3b4a', 2);

  // sea
  const sea = c.createLinearGradient(0, 262, 0, 420);
  sea.addColorStop(0, '#e88a6b'); sea.addColorStop(0.25, '#b85a7a'); sea.addColorStop(0.6, '#5e4a8a'); sea.addColorStop(1, '#3a3a72');
  c.fillStyle = sea;
  c.fillRect(0, 262, W, 158);
  // sun glitter path
  const grnd = seeded(17);
  for (let i = 0; i < 60; i++) {
    const y = 268 + grnd() * 130;
    const spread = 16 + (y - 262) * 0.55;
    const x = 280 + (grnd() - 0.5) * 2 * spread;
    rr(c, x - 8 - grnd() * 14, y, 16 + grnd() * 28, 3, 2, `rgba(255,${190 + Math.floor(grnd() * 40)},120,${0.35 + grnd() * 0.4})`);
  }
  // wave strokes
  const wrnd = seeded(23);
  for (let i = 0; i < 34; i++) {
    const x = wrnd() * W, y = 276 + wrnd() * 128, w = 14 + wrnd() * 30;
    curve(c, [[x, y], [x + w / 2, y - 3.4], [x + w, y]], 'rgba(255,230,210,0.35)', 2);
  }

  // sailboat left (sail stripe changes, flag vanishes)
  sailboat(c, 128, 302, 0.92, '#fdf6e3', d.has('sail-stripe') ? '#2e8b8b' : '#e86a5a', d.has('boat-flag') ? null : '#e84a7a');
  // little fishing boat centre-right with a lantern
  poly(c, [[330, 322], [414, 322], [398, 342], [346, 342]], '#2e6b6b');
  rr(c, 330, 316, 84, 8, 3, '#3a8a8a');
  line(c, 372, 316, 372, 272, '#5d3f28', 4);
  line(c, 372, 272, 402, 300, '#5d3f28', 3);
  lantern(c, 402, 308, 10, '#f2b04e');
  circ(c, 356, 304, 10, '#e8b48c');
  ell(c, 356, 296, 12, 5, '#e8b13c');
  poly(c, [[346, 314], [352, 292], [362, 292], [366, 314]], '#c94f4f');
  // nets and crates in the boat
  curve(c, [[382, 318], [392, 306], [402, 318]], 'rgba(240,230,200,0.8)', 2);
  curve(c, [[382, 318], [392, 312], [402, 318]], 'rgba(240,230,200,0.6)', 2);
  ell(c, 372, 350, 48, 5, 'rgba(255,220,180,0.3)');

  // buoy (changes colour)
  const buoyCol = d.has('buoy-colour') ? '#2ec4b6' : '#e84a4a';
  poly(c, [[238, 356], [252, 330], [266, 356]], buoyCol);
  rr(c, 240, 344, 24, 7, 2, '#fdf6e3');
  circ(c, 252, 326, 5, '#f7c948');
  glow(c, 252, 326, 20, 'rgba(255,220,130,0.9)', 0.55);
  ell(c, 252, 360, 22, 4.6, 'rgba(255,230,210,0.4)');

  // lighthouse on rocks, right (its lamp window goes dark / stripe shifts)
  poly(c, [[452, 420], [470, 330], [516, 318], [552, 344], [560, 420]], '#4a3a5e');
  poly(c, [[470, 420], [486, 344], [524, 336], [548, 420]], '#5e4a72');
  for (const [x, y] of [[492, 378], [524, 392], [506, 404]]) ell(c, x, y, 16, 9, 'rgba(255,230,210,0.18)');
  // tower
  poly(c, [[488, 330], [494, 196], [522, 196], [528, 330]], '#fdf0dc');
  c.save();
  c.beginPath();
  c.moveTo(488, 330); c.lineTo(494, 196); c.lineTo(522, 196); c.lineTo(528, 330); c.closePath(); c.clip();
  rr(c, 484, 216, 48, 26, 0, '#d94a4a');
  rr(c, 484, d.has('lighthouse-stripe') ? 268 : 282, 48, 26, 0, '#d94a4a');
  c.restore();
  rr(c, 502, 248, 12, 16, 5, '#3a3a5e');
  rr(c, 500, 300, 16, 30, 7, '#6d4525');
  // lamp room and beam
  if (!d.has('lighthouse-lamp')) {
    poly(c, [[508, 176], [330, 128], [330, 196]], 'rgba(255,238,170,0.20)');
    glow(c, 508, 178, 54, 'rgba(255,230,150,0.95)', 0.8);
  }
  rr(c, 492, 162, 32, 34, 4, '#3a3a5e');
  rr(c, 497, 167, 22, 24, 3, d.has('lighthouse-lamp') ? '#4a4a72' : '#ffe98a');
  line(c, 508, 167, 508, 191, '#3a3a5e', 3);
  poly(c, [[488, 164], [508, 140], [528, 164]], '#8a3b4a');
  circ(c, 508, 138, 4.4, '#f7c948');
  rr(c, 488, 194, 40, 7, 3, '#3a3a5e');

  // foreground dock with posts, barrels, crates and string lights
  poly(c, [[0, 420], [0, 382], [330, 366], [420, 420]], '#6d4a30');
  for (let i = 0; i < 7; i++) {
    line(c, 6 + i * 52, 384 - i * 2.4, 60 + i * 52, 420, 'rgba(50,30,16,0.5)', 2.4);
  }
  line(c, 0, 394, 352, 378, 'rgba(50,30,16,0.45)', 2.4);
  for (const [x, y] of [[36, 384], [150, 378], [268, 372]]) {
    rr(c, x - 7, y - 34, 14, 40, 4, '#5d3f28');
    ell(c, x, y - 34, 8, 4, '#7a5638');
    curve(c, [[x - 8, y - 24], [x, y - 18], [x + 8, y - 24]], '#c9a86a', 3.4);
  }
  // string of bulbs along the dock (one bulb goes out)
  curve(c, [[36, 352], [93, 366], [150, 346], [209, 360], [268, 340]], 'rgba(40,28,40,0.8)', 2);
  const bulbXs = [62, 93, 122, 180, 209, 238];
  bulbXs.forEach((x, i) => {
    const y = 358 - Math.abs(i - 2.5) * 3 + (i % 2) * 5;
    if (i === 3 && d.has('dock-bulb')) { circ(c, x, y, 5, '#6b5a6b'); return; }
    glow(c, x, y, 17, 'rgba(255,205,110,0.9)', 0.65);
    circ(c, x, y, 5, '#ffe0a0');
  });
  // barrels (one loses its painted star) and a crate of fish (a fish appears)
  const barrel = (x, y, starMark) => {
    rr(c, x - 20, y - 44, 40, 46, 9, '#8a5a33');
    ell(c, x, y - 44, 20, 6, '#a9713f');
    line(c, x - 20, y - 30, x + 20, y - 30, '#4a2c1a', 4);
    line(c, x - 20, y - 12, x + 20, y - 12, '#4a2c1a', 4);
    if (starMark) sparkle(c, x, y - 21, 8, '#f7c948');
  };
  barrel(66, 404, !d.has('barrel-star'));
  barrel(112, 408, false);
  rr(c, 176, 376, 62, 30, 4, '#96603a');
  for (let i = 0; i < 4; i++) line(c, 186 + i * 16, 378, 186 + i * 16, 404, 'rgba(60,32,16,0.5)', 2);
  const fish = (x, y, col) => {
    ell(c, x, y, 13, 6, col);
    poly(c, [[x + 12, y], [x + 20, y - 6], [x + 20, y + 6]], col);
    circ(c, x - 8, y - 1.6, 1.8, '#2c2c44');
  };
  fish(196, 374, '#b8d4e8');
  fish(220, 378, '#8fb8d8');
  if (d.has('extra-fish')) fish(208, 362, '#f2b04e');
  // coiled rope
  for (const r of [15, 10.5, 6]) {
    c.strokeStyle = '#c9a86a'; c.lineWidth = 3.4;
    c.beginPath(); c.ellipse(306, 398, r, r * 0.42, 0, 0, Math.PI * 2); c.stroke();
  }
  // a cat sitting on the dock watching the boats
  ell(c, 340, 386, 17, 15, '#3a3a52');
  circ(c, 340, 364, 11, '#3a3a52');
  poly(c, [[331, 358], [332, 348], [339, 355]], '#3a3a52');
  poly(c, [[341, 355], [348, 348], [349, 358]], '#3a3a52');
  curve(c, [[354, 392], [372, 394], [378, 382]], '#3a3a52', 6);
  circ(c, 336, 364, 1.9, '#f7c948');
  circ(c, 344, 364, 1.9, '#f7c948');
}
