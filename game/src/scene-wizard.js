// scene-wizard.js — Level 5: The Wizard's Desk.
import { W, H, seeded, circ, ell, rr, poly, line, curve, glow, star, sparkle, starField, moon, book, bottle, candle, mushroom } from './paint.js';

export function drawWizard(c, d) {
  const rnd = seeded(5505);
  // deep teal-plum wall with faint painted stars
  const wg = c.createLinearGradient(0, 0, 0, H);
  wg.addColorStop(0, '#24304e'); wg.addColorStop(0.6, '#2e2a52'); wg.addColorStop(1, '#3a2a4e');
  c.fillStyle = wg; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 46; i++) {
    const x = rnd() * W, y = rnd() * 300;
    sparkle(c, x, y, 3 + rnd() * 4, 'rgba(247,201,72,0.28)');
  }
  rr(c, 0, 356, W, 64, 0, '#2a1f3a');
  for (let i = 0; i < 8; i++) line(c, i * 78, 356, i * 78 - 22, 420, 'rgba(16,10,28,0.6)', 2.4);
  ell(c, 280, 404, 220, 26, '#5e2a4a');
  ell(c, 280, 404, 196, 20, '#6d3456');
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    star(c, 280 + Math.cos(a) * 176, 404 + Math.sin(a) * 16, 5, 'rgba(247,201,72,0.7)');
  }

  // ---- arched window, moonlit hills (one constellation star vanishes)
  c.save();
  c.beginPath();
  c.moveTo(44, 252); c.lineTo(44, 108);
  c.quadraticCurveTo(44, 34, 122, 34);
  c.quadraticCurveTo(200, 34, 200, 108);
  c.lineTo(200, 252); c.closePath();
  c.clip();
  const sg = c.createLinearGradient(0, 30, 0, 260);
  sg.addColorStop(0, '#141a3e'); sg.addColorStop(0.7, '#2e2a63'); sg.addColorStop(1, '#4a3a72');
  c.fillStyle = sg; c.fillRect(40, 30, 166, 226);
  starField(c, seeded(71), 44, 200);
  moon(c, 158, 82, 24, true);
  // a little constellation, joined by faint lines
  const cons = [[66, 70], [88, 56], [106, 76], [92, 98], [70, 104]];
  c.strokeStyle = 'rgba(200,220,255,0.4)'; c.lineWidth = 1.2;
  c.beginPath();
  cons.forEach(([x, y], i) => { if (i === 0) c.moveTo(x, y); else c.lineTo(x, y); });
  c.stroke();
  cons.forEach(([x, y], i) => {
    if (i === 2 && d.has('constellation-star')) return;
    sparkle(c, x, y, 7, '#e8f0ff');
    circ(c, x, y, 2.4, '#fff');
  });
  ell(c, 70, 268, 110, 44, '#23204a');
  ell(c, 190, 276, 110, 48, '#2c2860');
  for (const [x, y] of [[76, 222], [104, 234], [160, 226]]) {
    poly(c, [[x - 13, y + 22], [x, y - 16], [x + 13, y + 22]], '#1a2a3e');
    poly(c, [[x - 10, y + 8], [x, y - 24], [x + 10, y + 8]], '#22384e');
  }
  c.restore();
  c.strokeStyle = '#5d3f28'; c.lineWidth = 10;
  c.beginPath();
  c.moveTo(44, 252); c.lineTo(44, 108);
  c.quadraticCurveTo(44, 34, 122, 34);
  c.quadraticCurveTo(200, 34, 200, 108);
  c.lineTo(200, 252); c.stroke();
  line(c, 122, 36, 122, 252, '#5d3f28', 6);
  line(c, 46, 152, 198, 152, '#5d3f28', 6);
  rr(c, 32, 250, 180, 12, 4, '#6d4a30');
  // plant and tiny skull-ish jar on the sill
  poly(c, [[62, 250], [92, 250], [86, 228], [68, 228]], '#8a4a6b');
  for (let i = 0; i < 8; i++) {
    const a = -Math.PI / 2 + (i - 3.5) * 0.34;
    ell(c, 77 + Math.cos(a) * 22, 226 + Math.sin(a) * 22, 11, 5, i % 2 ? '#3a7d5e' : '#4a9a72', a);
  }
  bottle(c, 168, 252, 26, 44, 'rgba(150,200,230,0.5)', '#7a4a9e');

  // ---- shelves of books and jars (a spine and a jar change)
  const spineCols = ['#8a3b4a', '#2e6b6b', '#c9822a', '#5e3a8a', '#3a6b4a', '#a04a6b', '#3f5a8a', '#b85a32'];
  for (let shelf = 0; shelf < 2; shelf++) {
    const baseY = 128 + shelf * 92;
    rr(c, 352, baseY, 190, 10, 3, '#5d3f28');
    rr(c, 352, baseY, 190, 4, 2, '#7a5638');
    let x = 360;
    const brnd = seeded(90 + shelf);
    for (let i = 0; i < 5; i++) {
      const w = 15 + brnd() * 7, h = 48 + brnd() * 16;
      let col = spineCols[(i + shelf * 4) % spineCols.length];
      if (shelf === 0 && i === 2 && d.has('shelf-book')) col = '#e8e0c8';
      book(c, x, baseY - h, w, h, col);
      if (i % 2 === 0) star(c, x + w / 2, baseY - h / 2, 4.6, 'rgba(247,201,72,0.85)');
      x += w + 3;
    }
    // jars at the shelf end
    bottle(c, 492, baseY, 30, 52, 'rgba(170,220,200,0.45)', shelf === 0 ? (d.has('jar-contents') ? '#e84a7a' : '#3ec4a0') : '#f2b04e');
    bottle(c, 524, baseY, 24, 40, 'rgba(220,190,240,0.45)', shelf === 0 ? '#7a4a9e' : '#e86a5a');
    if (shelf === 1) mushroom(c, 468, baseY, 0.85, '#7a5aa8', 4, seeded(31));
  }
  // stacked books under the shelves
  book(c, 452, 250, 74, 15, '#8a3b4a');
  book(c, 458, 236, 62, 14, '#2e6b6b');
  book(c, 466, 223, 48, 13, '#c9822a');

  // hanging herbs and a brass key (the key vanishes)
  for (const [x, col] of [[248, '#4a7a3f'], [282, '#6b8a3a']]) {
    line(c, x, 0, x, 44, '#8a6b3a', 2);
    for (let i = 0; i < 9; i++) {
      const a = Math.PI / 2 + (i - 4) * 0.3;
      ell(c, x + Math.cos(a) * 20, 52 + Math.sin(a) * 26, 13, 5.4, col, a);
    }
    rr(c, x - 6, 40, 12, 8, 2, '#a9713f');
  }
  if (!d.has('brass-key')) {
    line(c, 322, 0, 322, 52, '#8a6b3a', 2);
    c.strokeStyle = '#e8b13c'; c.lineWidth = 5;
    c.beginPath(); c.arc(322, 64, 11, 0, Math.PI * 2); c.stroke();
    line(c, 322, 75, 322, 102, '#e8b13c', 5.4);
    line(c, 322, 92, 334, 92, '#e8b13c', 5);
    line(c, 322, 102, 331, 102, '#e8b13c', 5);
    sparkle(c, 336, 58, 6, 'rgba(255,240,190,0.9)');
  }
  // wall tapestry with a moon-and-stars motif
  rr(c, 226, 108, 96, 118, 4, '#4a2a5e');
  rr(c, 232, 114, 84, 106, 3, '#5e346e');
  moon(c, 274, 152, 20, true);
  for (const [x, y] of [[248, 132], [302, 126], [254, 196], [298, 202], [274, 214]]) star(c, x, y, 6, '#f7c948');
  for (let i = 0; i < 7; i++) line(c, 234 + i * 13, 226, 234 + i * 13, 240, '#c9822a', 2.6);
  line(c, 220, 104, 328, 104, '#8a5a33', 6);

  // owl familiar on a perch
  line(c, 356, 268, 414, 268, '#5d3f28', 7);
  line(c, 385, 268, 385, 300, '#5d3f28', 6);
  ell(c, 385, 238, 20, 25, '#5e4a72');
  ell(c, 385, 247, 13, 15, '#cbb8e0');
  poly(c, [[368, 220], [366, 207], [379, 216]], '#5e4a72');
  poly(c, [[402, 220], [404, 207], [391, 216]], '#5e4a72');
  circ(c, 377, 230, 8.4, '#fdf6e3');
  circ(c, 393, 230, 8.4, '#fdf6e3');
  circ(c, 377, 230, 4, '#2c2226');
  circ(c, 393, 230, 4, '#2c2226');
  circ(c, 378.4, 228.6, 1.3, '#fff');
  circ(c, 394.4, 228.6, 1.3, '#fff');
  poly(c, [[381, 238], [389, 238], [385, 244]], '#e8a13c');
  // tiny wizard hat on the owl
  poly(c, [[364, 214], [392, 168], [404, 214]], '#3a2a6b');
  ell(c, 385, 215, 27, 7, '#4a3684');
  star(c, 388, 194, 6, '#f7c948');
  circ(c, 392, 168, 5, '#f7c948');

  // ---- the desk
  poly(c, [[24, 420], [44, 312], [516, 312], [540, 420]], '#6d4a30');
  poly(c, [[44, 312], [516, 312], [540, 420], [24, 420]], '#7a5638');
  for (let i = 0; i < 6; i++) line(c, 60 + i * 84, 316, 44 + i * 88, 418, 'rgba(50,30,16,0.4)', 2.2);
  rr(c, 44, 306, 472, 12, 5, '#8a6238');
  glow(c, 280, 330, 240, 'rgba(255,190,100,0.55)', 0.3);

  // potion bottles, back-left (the big flask changes colour)
  bottle(c, 84, 312, 34, 62, 'rgba(170,230,200,0.4)', d.has('potion-colour') ? '#b04ae8' : '#2ec47a');
  for (const [x, y, r] of [[78, 288, 3.4], [90, 278, 2.6], [84, 296, 2.2]]) circ(c, x, y, r, 'rgba(255,255,255,0.65)');
  bottle(c, 124, 312, 26, 48, 'rgba(240,200,220,0.4)', '#e84a7a');
  bottle(c, 52, 312, 22, 40, 'rgba(190,220,250,0.4)', '#3a8ae8');
  // round flask on a stand
  line(c, 158, 312, 158, 292, '#4a3a4a', 4);
  circ(c, 158, 272, 21, 'rgba(200,240,230,0.35)');
  c.save();
  c.beginPath(); c.arc(158, 272, 21, 0, Math.PI * 2); c.clip();
  rr(c, 136, 276, 44, 20, 0, '#f28c2e');
  c.restore();
  rr(c, 152, 240, 12, 16, 3, 'rgba(200,240,230,0.5)');
  for (const dx of [-6, 4]) curve(c, [[158 + dx, 234], [154 + dx, 224], [162 + dx, 216]], 'rgba(220,240,255,0.6)', 2.6);

  // open spellbook (its rune changes from star to moon)
  poly(c, [[188, 352], [262, 338], [262, 392], [188, 404]], '#fdf0d8');
  poly(c, [[336, 352], [262, 338], [262, 392], [336, 404]], '#f6e3c2');
  poly(c, [[182, 356], [262, 340], [262, 398], [182, 410]], '#8a3b4a');
  poly(c, [[342, 356], [262, 340], [262, 398], [342, 410]], '#7a3242');
  poly(c, [[190, 354], [260, 341], [260, 390], [190, 401]], '#fdf0d8');
  poly(c, [[334, 354], [264, 341], [264, 390], [334, 401]], '#f9e8c8');
  line(c, 262, 340, 262, 392, '#c9b088', 2.4);
  for (let i = 0; i < 5; i++) {
    line(c, 200, 362 + i * 7, 248, 354 + i * 7, 'rgba(122,90,60,0.65)', 2.2);
    line(c, 278, 354 + i * 7, 326, 362 + i * 7, 'rgba(122,90,60,0.65)', 2.2);
  }
  glow(c, 225, 352, 30, 'rgba(160,120,255,0.8)', 0.45);
  if (d.has('book-rune')) {
    circ(c, 225, 352, 11, '#c9822a');
    circ(c, 231, 348, 9.4, '#fdf0d8');
  } else star(c, 225, 352, 13, '#7a4a9e');
  sparkle(c, 300, 350, 8, '#c9822a');

  // candles (one flame turns blue)
  candle(c, 366, 360, 52, d.has('candle-flame') ? '#5ab8ff' : '#ffb347');
  candle(c, 392, 364, 36);
  ell(c, 379, 364, 30, 6, '#8a6238');
  // crystal ball (the star inside vanishes)
  poly(c, [[428, 372], [482, 372], [472, 392], [438, 392]], '#4a2a5e');
  ell(c, 455, 372, 28, 7, '#6d3a7a');
  glow(c, 455, 332, 62, 'rgba(150,140,255,0.85)', 0.55);
  const bg = c.createRadialGradient(440, 316, 6, 455, 334, 40);
  bg.addColorStop(0, 'rgba(230,235,255,0.95)');
  bg.addColorStop(0.55, 'rgba(150,150,240,0.75)');
  bg.addColorStop(1, 'rgba(90,70,180,0.9)');
  c.fillStyle = bg;
  c.beginPath(); c.arc(455, 334, 38, 0, Math.PI * 2); c.fill();
  if (!d.has('crystal-star')) star(c, 455, 336, 13, '#fff3c4');
  sparkle(c, 436, 318, 8, 'rgba(255,255,255,0.9)');
  for (const [x, y] of [[470, 352], [442, 356], [464, 316]]) sparkle(c, x, y, 5, 'rgba(255,244,200,0.85)');

  // hourglass (the sand runs through)
  rr(c, 502, 306, 34, 7, 3, '#8a6238');
  rr(c, 502, 356, 34, 7, 3, '#8a6238');
  line(c, 506, 313, 506, 356, '#8a6238', 4);
  line(c, 532, 313, 532, 356, '#8a6238', 4);
  poly(c, [[509, 313], [529, 313], [519, 334]], 'rgba(210,230,245,0.5)');
  poly(c, [[509, 356], [529, 356], [519, 335]], 'rgba(210,230,245,0.5)');
  if (d.has('hourglass-sand')) {
    poly(c, [[512, 356], [526, 356], [519, 342]], '#f2b04e');
  } else {
    poly(c, [[511, 314], [527, 314], [519, 330]], '#f2b04e');
    poly(c, [[515, 356], [523, 356], [519, 349]], '#f2b04e');
  }

  // scrolls (one ribbon changes colour), quill and ink (quill changes colour)
  const scroll = (x, y, w, ribbon) => {
    rr(c, x, y, w, 17, 8, '#f2e3c0');
    ell(c, x + 3, y + 8.5, 5, 8.5, '#e0c898');
    ell(c, x + w - 3, y + 8.5, 5, 8.5, '#e8d5ae');
    rr(c, x + w / 2 - 4, y - 1, 8, 19, 2, ribbon);
  };
  scroll(58, 376, 96, d.has('scroll-ribbon') ? '#2e8b8b' : '#c94f4f');
  scroll(74, 396, 82, '#7a5aa8');
  // ink pot and quill
  rr(c, 356, 388, 26, 22, 5, '#2c2c44');
  ell(c, 369, 388, 13, 4.6, '#1a1a2e');
  const quillCol = d.has('quill-colour') ? '#2ec4b6' : '#fdf6e3';
  ell(c, 404, 360, 27, 9.5, quillCol, -0.72);
  ell(c, 398, 368, 20, 7, quillCol, -0.72);
  curve(c, [[368, 392], [394, 364], [424, 342]], '#c9b088', 2.8);
  for (let i = 0; i < 5; i++) {
    const t = 0.25 + i * 0.16;
    const bx = 368 + (424 - 368) * t, by = 392 + (342 - 392) * t;
    line(c, bx, by, bx + 9, by - 3, 'rgba(140,110,70,0.5)', 1.4);
  }
  // scattered gems and coins
  for (const [x, y, col] of [[160, 402, '#e84a7a'], [178, 410, '#2ec4a0'], [346, 406, '#7a9ee8'], [500, 402, '#b04ae8']]) {
    poly(c, [[x, y - 8], [x + 7, y], [x, y + 8], [x - 7, y]], col);
    sparkle(c, x - 3, y - 4, 4, 'rgba(255,255,255,0.85)');
  }
  for (const [x, y] of [[196, 412], [212, 414], [330, 414], [484, 412]]) {
    ell(c, x, y, 9, 4.6, '#e8b13c');
    ell(c, x, y - 1.6, 9, 4.6, '#f7c948');
  }
  // mortar with glowing powder
  poly(c, [[104, 348], [148, 348], [140, 372], [112, 372]], '#5e5a72');
  ell(c, 126, 348, 22, 6, '#7a7690');
  ell(c, 126, 347, 16, 4.4, '#3ec4a0');
  glow(c, 126, 344, 30, 'rgba(80,230,190,0.8)', 0.4);
  line(c, 138, 344, 156, 326, '#8a8aa0', 7);
}
