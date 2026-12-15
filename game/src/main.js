// main.js — Twin Lanterns game state, input, HUD, screens and render loop.
// The two pictures are painted once per level onto offscreen canvases;
// each frame blits them and draws rings, sparkles and effects on top.
import { LEVELS, TOTAL_DIFFERENCES } from './scenes.js';
import { W, H } from './paint.js';
import { Effects, drawHintPulse } from './effects.js';
import { sfx } from './audio.js';

const $ = (id) => document.getElementById(id);
const canvasL = $('canvas-left');
const canvasR = $('canvas-right');
const ctxL = canvasL.getContext('2d');
const ctxR = canvasR.getContext('2d');
const fx = new Effects();

const PRAISE = [
  'Sharp eyes!', 'There it is!', 'The twin gives up another secret.',
  'Lovely spotting!', 'One lantern closer.', 'You saw right through it!',
  'Beautifully found.', 'The picture blushes — caught!',
];
const NUDGES = [
  'Not there — the twin keeps its secret. −5s',
  'Nope, that part is honestly identical. −5s',
  'A decoy! Wrong clicks cost 5 seconds.',
  'Close in spirit, wrong in pixels. −5s',
];

const game = {
  screen: 'start', // start | playing | paused | complete | timeup | reveal | finished
  levelIndex: 0,
  found: new Set(),
  score: 0,
  levelStartScore: 0,
  timeLeft: LEVELS[0].time,
  hintsLeft: LEVELS[0].hints,
  hintsUsed: 0,
  strikes: 0,
  combo: 0,
  lastFindAt: 0,
  hint: null, // { diff, startedAt, until }
  hover: null, // { x, y, panel }
  revealUntil: 0,
  lastTickSecond: -1,
  stars: LEVELS.map(() => 0),
  bestScore: 0,
  praiseAt: 0,
};

try {
  game.bestScore = Number(localStorage.getItem('twin-lanterns-best') || 0) || 0;
  const saved = JSON.parse(localStorage.getItem('twin-lanterns-stars') || '[]');
  if (Array.isArray(saved)) saved.forEach((s, i) => { if (i < game.stars.length) game.stars[i] = s | 0; });
} catch { /* private mode: play without saving */ }

function saveProgress() {
  try {
    localStorage.setItem('twin-lanterns-best', String(game.bestScore));
    localStorage.setItem('twin-lanterns-stars', JSON.stringify(game.stars));
  } catch { /* ignore */ }
}

const level = () => LEVELS[game.levelIndex];
const remaining = () => level().differences.length - game.found.size;
const fmtTime = (s) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.floor(Math.max(0, s) % 60)).padStart(2, '0')}`;

// ---- paint the twin pictures for a level
let panelL = null;
let panelR = null;
function paintPanels() {
  const make = (diffIds) => {
    const cv = document.createElement('canvas');
    cv.width = W * 2; cv.height = H * 2;
    const c = cv.getContext('2d');
    c.scale(2, 2);
    level().paint(c, diffIds);
    return cv;
  };
  panelL = make(new Set());
  panelR = make(new Set(level().differences.map((d) => d.id)));
}

function loadLevel(index, { keepScore = false } = {}) {
  game.levelIndex = index;
  if (!keepScore) game.score = 0;
  game.levelStartScore = game.score;
  game.found = new Set();
  game.timeLeft = level().time;
  game.hintsLeft = level().hints;
  game.hintsUsed = 0;
  game.strikes = 0;
  game.combo = 0;
  game.hint = null;
  game.hover = null;
  game.lastTickSecond = -1;
  fx.particles = []; fx.floaters = []; fx.crosses = []; fx.ringPops.clear();
  paintPanels();
  $('level-name').textContent = `Level ${index + 1} · ${level().name}`;
  buildPips();
  setMessage(`${level().subtitle}. Find ${level().differences.length} differences.`);
  syncHud();
}

function buildPips() {
  const pips = $('pips');
  pips.innerHTML = '';
  level().differences.forEach((d) => {
    const pip = document.createElement('span');
    pip.className = 'pip';
    pip.dataset.id = d.id;
    pip.title = 'A difference waiting to be found';
    pips.appendChild(pip);
  });
}

function setMessage(text, kind = '') {
  const el = $('message');
  el.textContent = text;
  el.className = kind;
}

function bump(id) {
  const el = $(id);
  el.classList.remove('bump');
  void el.offsetWidth;
  el.classList.add('bump');
}

function syncHud() {
  $('found-value').textContent = `${game.found.size} / ${level().differences.length}`;
  $('remaining-value').textContent = String(remaining());
  $('score-value').textContent = String(game.score);
  $('time-value').textContent = fmtTime(game.timeLeft);
  $('hint-count').textContent = String(game.hintsLeft);
  $('btn-hint').disabled = game.screen !== 'playing' || game.hintsLeft <= 0;
  $('btn-pause').textContent = game.screen === 'paused' ? 'Resume' : 'Pause';
  $('btn-sound').textContent = sfx.isMuted() ? 'Sound off' : 'Sound on';
  const frac = Math.max(0, Math.min(1, game.timeLeft / level().time));
  $('timer-bar').style.width = `${frac * 100}%`;
  $('timer-bar').classList.toggle('low', game.timeLeft <= 30);
  $('stat-time').classList.toggle('danger', game.screen === 'playing' && game.timeLeft <= 15);
  $('combo').textContent = game.combo >= 2 ? `Combo ×${game.combo}` : '';
  $('strikes').textContent = game.strikes ? '✕'.repeat(Math.min(game.strikes, 8)) : '';
  document.querySelectorAll('.pip').forEach((pip) => {
    const isFound = game.found.has(pip.dataset.id);
    pip.classList.toggle('found', isFound);
    if (isFound) {
      const d = level().differences.find((x) => x.id === pip.dataset.id);
      if (d) pip.title = d.label;
    }
  });
}

// ---- core actions
function startLevel(index, keepScore = false) {
  sfx.unlock();
  sfx.click();
  sfx.startMusic();
  loadLevel(index, { keepScore });
  game.screen = 'playing';
  hideOverlay();
  syncHud();
}

function onFind(diff, now, panel = 1) {
  game.found.add(diff.id);
  const chained = now - game.lastFindAt < 9000;
  game.combo = chained ? game.combo + 1 : 1;
  game.lastFindAt = now;
  const points = 100 + (game.combo - 1) * 25;
  game.score += points;
  fx.popRing(diff.id, now);
  fx.burst(diff.x, diff.y, now);
  fx.floater(diff.x, diff.y, `+${points}`, now, '#ffe9a8', panel);
  if (game.hint && game.hint.diff.id === diff.id) game.hint = null;
  sfx.find(game.combo - 1);
  bump('stat-remaining');
  bump('stat-score');
  if (remaining() === 0) {
    completeLevel(now);
  } else {
    setMessage(`${PRAISE[game.praiseAt++ % PRAISE.length]} ${diff.label}. ${remaining()} to go.`, 'good');
  }
  syncHud();
}

function onWrong(x, y, now, panel = 0) {
  game.strikes++;
  game.combo = 0;
  game.timeLeft = Math.max(0, game.timeLeft - 5);
  game.score = Math.max(game.levelStartScore, game.score - 25);
  fx.cross(x, y, now, panel);
  fx.floater(x, y, '−5s', now, '#ffa294', panel);
  sfx.wrong();
  setMessage(NUDGES[(game.strikes - 1) % NUDGES.length], 'bad');
  syncHud();
  if (game.timeLeft <= 0) timeUp();
}

function handleClick(panel, evt) {
  if (game.screen !== 'playing') return;
  sfx.unlock();
  const rect = (panel === 0 ? canvasL : canvasR).getBoundingClientRect();
  const x = ((evt.clientX - rect.left) / rect.width) * W;
  const y = ((evt.clientY - rect.top) / rect.height) * H;
  const now = performance.now();
  let best = null;
  let bestDist = Infinity;
  for (const d of level().differences) {
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist < bestDist) { bestDist = dist; best = d; }
  }
  if (best && bestDist <= best.r + 8) {
    if (game.found.has(best.id)) {
      setMessage('Already found — that ring is earned. Keep hunting!');
      sfx.click();
      return;
    }
    onFind(best, now, panel);
  } else {
    onWrong(x, y, now, panel);
  }
}

function useHint() {
  if (game.screen !== 'playing' || game.hintsLeft <= 0) return;
  const unfound = level().differences.filter((d) => !game.found.has(d.id));
  if (!unfound.length) return;
  const diff = unfound[Math.floor(Math.random() * unfound.length)];
  game.hintsLeft--;
  game.hintsUsed++;
  game.score = Math.max(game.levelStartScore, game.score - 40);
  const now = performance.now();
  game.hint = { diff, startedAt: now, until: now + 4200 };
  sfx.hint();
  setMessage('A lantern spirit circles somewhere worth a second look… (−40)', '');
  syncHud();
}

function starsForLevel() {
  const frac = game.timeLeft / level().time;
  if (frac > 0.34 && game.strikes <= 1 && game.hintsUsed === 0) return 3;
  if (frac > 0.14 && game.strikes <= 4) return 2;
  return 1;
}

function completeLevel(now) {
  const timeBonus = Math.round(game.timeLeft) * 5;
  game.score += timeBonus;
  const stars = starsForLevel();
  game.stars[game.levelIndex] = Math.max(game.stars[game.levelIndex], stars);
  game.bestScore = Math.max(game.bestScore, game.score);
  saveProgress();
  game.screen = 'complete';
  sfx.complete();
  for (const d of level().differences) fx.burst(d.x, d.y, now + Math.random() * 350);
  setMessage(`Every difference found! Time bonus +${timeBonus}.`, 'good');
  syncHud();
  const isLast = game.levelIndex === LEVELS.length - 1;
  setTimeout(() => { if (game.screen === 'complete') showComplete(stars, timeBonus, isLast); }, 1150);
}

function timeUp() {
  if (game.screen !== 'playing') return;
  game.screen = 'timeup';
  game.combo = 0;
  sfx.timeUp();
  setMessage('The lanterns dimmed… but the differences are still there.', 'bad');
  syncHud();
  showTimeUp();
}

function togglePause() {
  if (game.screen === 'playing') {
    game.screen = 'paused';
    showPause();
  } else if (game.screen === 'paused') {
    game.screen = 'playing';
    hideOverlay();
  } else return;
  sfx.click();
  syncHud();
}

// ---- overlay screens
function showOverlay(html) {
  $('overlay-card').innerHTML = html;
  $('overlay').classList.remove('hidden');
}
function hideOverlay() {
  $('overlay').classList.add('hidden');
}
const starRow = (n) => `<div class="ov-stars">${[1, 2, 3].map((i) => `<span class="${i <= n ? 'lit' : ''}">★</span>`).join('')}</div>`;
const statBox = (v, k) => `<div class="ov-stat"><div class="v">${v}</div><div class="k">${k}</div></div>`;

function showStart() {
  game.screen = 'start';
  const totalStars = game.stars.reduce((a, b) => a + b, 0);
  const cards = LEVELS.map((l, i) => `
    <button class="level-card" data-level="${i}" style="--accent:${l.accent}" type="button">
      <div class="lv-num">Level ${i + 1}</div>
      <div class="lv-name">${l.name}</div>
      <div class="lv-meta">${l.differences.length} differences · ${fmtTime(l.time)}</div>
      <div class="lv-stars">${[1, 2, 3].map((s) => `<span class="${s <= game.stars[i] ? '' : 'dim'}">★</span>`).join('')}</div>
    </button>`).join('');
  showOverlay(`
    <div class="ov-kicker">A spot-the-difference hunt</div>
    <h1 class="ov-title">Twin Lanterns</h1>
    <p class="ov-sub">Every scene was painted twice — but the twin picture hides a few
      charming changes. Find them all before the lanterns dim.</p>
    <div class="howto">
      <div class="howto-step"><b>1 · Compare the twins</b>Study the Original and the Twin side by side. A colour, a missing jar, an extra butterfly…</div>
      <div class="howto-step"><b>2 · Click either picture</b>A golden ring stamps both panels. Wrong clicks cost 5 seconds, so trust your eyes.</div>
      <div class="howto-step"><b>3 · Chain your finds</b>Quick finds build a combo and climb the chime ladder. Stuck? A hint spirit will circle the area.</div>
    </div>
    <div class="level-grid">${cards}</div>
    <div class="ov-buttons">
      <button class="big-btn" id="ov-start" type="button">Start Level 1 — Night Market</button>
    </div>
    <p class="ov-note">${TOTAL_DIFFERENCES} differences across 5 scenes · stars earned ${totalStars} / 15${game.bestScore ? ` · best score ${game.bestScore}` : ''} · mouse or touch, keys H / P / R / M</p>
  `);
  $('ov-start').addEventListener('click', () => startLevel(0));
  document.querySelectorAll('.level-card').forEach((card) => {
    card.addEventListener('click', () => startLevel(Number(card.dataset.level)));
  });
  syncHud();
}

function showComplete(stars, timeBonus, isLast) {
  if (isLast) {
    game.screen = 'finished';
    const totalStars = game.stars.reduce((a, b) => a + b, 0);
    showOverlay(`
      <div class="ov-kicker">The last twin confesses</div>
      <h1 class="ov-title small">Every Lantern Lit!</h1>
      ${starRow(Math.min(3, Math.round(totalStars / LEVELS.length)))}
      <p class="ov-sub">You found all ${TOTAL_DIFFERENCES} differences across the five scenes.
        The market cat, the owl and the wizard are quietly impressed.</p>
      <div class="ov-stats">
        ${statBox(game.score, 'Final score')}
        ${statBox(`${totalStars} / 15`, 'Stars')}
        ${statBox(game.bestScore, 'Best score')}
      </div>
      <div class="ov-buttons">
        <button class="big-btn" id="ov-again" type="button">Play again from Level 1</button>
        <button class="ghost-btn" id="ov-menu" type="button">Choose a scene</button>
      </div>
    `);
    $('ov-again').addEventListener('click', () => startLevel(0));
    $('ov-menu').addEventListener('click', showStart);
    return;
  }
  const foundList = level().differences.map((d) => `<li>${d.label}</li>`).join('');
  showOverlay(`
    <div class="ov-kicker">Level ${game.levelIndex + 1} complete</div>
    <h1 class="ov-title small">${level().name}</h1>
    ${starRow(stars)}
    <div class="ov-stats">
      ${statBox(fmtTime(game.timeLeft), 'Time left')}
      ${statBox(`+${timeBonus}`, 'Time bonus')}
      ${statBox(game.score, 'Score')}
      ${statBox(game.strikes, 'Wrong clicks')}
    </div>
    <ul class="found-list">${foundList}</ul>
    <div class="ov-buttons">
      <button class="big-btn" id="ov-next" type="button">Next: ${LEVELS[game.levelIndex + 1].name}</button>
      <button class="ghost-btn" id="ov-replay" type="button">Replay for 3 stars</button>
      <button class="ghost-btn" id="ov-menu" type="button">Scenes</button>
    </div>
  `);
  $('ov-next').addEventListener('click', () => startLevel(game.levelIndex + 1, true));
  $('ov-replay').addEventListener('click', () => { game.score = game.levelStartScore; startLevel(game.levelIndex, true); });
  $('ov-menu').addEventListener('click', showStart);
}

function showTimeUp() {
  const list = level().differences.map((d) =>
    `<li class="${game.found.has(d.id) ? '' : 'missed'}">${d.label}${game.found.has(d.id) ? '' : ' — still hiding'}</li>`).join('');
  showOverlay(`
    <div class="ov-kicker">Time's up</div>
    <h1 class="ov-title small">The Lanterns Dimmed</h1>
    <p class="ov-sub">You found ${game.found.size} of ${level().differences.length} in ${level().name}.
      ${remaining()} ${remaining() === 1 ? 'difference is' : 'differences are'} still hiding in the twin.</p>
    <ul class="found-list">${list}</ul>
    <div class="ov-buttons">
      <button class="big-btn" id="ov-retry" type="button">Try again</button>
      <button class="ghost-btn" id="ov-reveal" type="button">Peek at the hiding places</button>
      <button class="ghost-btn" id="ov-menu" type="button">Scenes</button>
    </div>
  `);
  $('ov-retry').addEventListener('click', () => { game.score = game.levelStartScore; startLevel(game.levelIndex, true); });
  $('ov-reveal').addEventListener('click', () => {
    hideOverlay();
    game.screen = 'reveal';
    game.revealUntil = performance.now() + 5200;
    setMessage('There they are — cyan rings mark what was hiding. Remember them for the retry!');
    sfx.hint();
  });
  $('ov-menu').addEventListener('click', showStart);
}

function showPause() {
  showOverlay(`
    <div class="ov-kicker">Paused</div>
    <h1 class="ov-title small">Lanterns Held Still</h1>
    <p class="ov-sub">${level().name} · ${remaining()} differences still hiding · ${fmtTime(game.timeLeft)} on the clock.</p>
    <div class="ov-buttons">
      <button class="big-btn" id="ov-resume" type="button">Keep hunting</button>
      <button class="ghost-btn" id="ov-restart" type="button">Restart level</button>
      <button class="ghost-btn" id="ov-menu" type="button">Scenes</button>
    </div>
  `);
  $('ov-resume').addEventListener('click', togglePause);
  $('ov-restart').addEventListener('click', () => { game.score = game.levelStartScore; startLevel(game.levelIndex, true); });
  $('ov-menu').addEventListener('click', showStart);
}

// ---- rendering
function drawPanel(ctx, image, panelIndex, now) {
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  ctx.clearRect(0, 0, W, H);
  if (image) ctx.drawImage(image, 0, 0, W, H);

  // drifting lantern motes, identical on both panels so they never
  // masquerade as a difference
  ctx.save();
  for (let i = 0; i < 24; i++) {
    const seedX = ((i * 173) % 540) + 10;
    const seedY = ((i * 97) % 390) + 14;
    const x = seedX + Math.sin(now / 2600 + i * 1.7) * 13;
    const y = seedY + Math.cos(now / 3200 + i * 2.3) * 9;
    const tw = 0.35 + 0.3 * Math.sin(now / 700 + i * 2.1);
    ctx.globalAlpha = Math.max(0.08, tw);
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath(); ctx.arc(x, y, 1.9, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();

  if (game.hint && now < game.hint.until) {
    drawHintPulse(ctx, game.hint.diff.x, game.hint.diff.y, now, game.hint.startedAt);
  }

  for (const d of level().differences) {
    if (game.found.has(d.id)) fx.drawRing(ctx, d.x, d.y, Math.max(21, d.r - 5), now, d.id);
  }

  if (game.screen === 'reveal' || (game.screen === 'timeup' && now < game.revealUntil)) {
    for (const d of level().differences) {
      if (game.found.has(d.id)) continue;
      ctx.save();
      ctx.strokeStyle = '#7ae8ff';
      ctx.lineWidth = 3.6;
      ctx.setLineDash([9, 7]);
      ctx.lineDashOffset = -now / 40;
      ctx.beginPath(); ctx.arc(d.x, d.y, Math.max(23, d.r - 3), 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
  }

  // mirrored hover ring: your cursor's twin on the other picture
  if (game.hover && game.screen === 'playing') {
    const mine = game.hover.panel === panelIndex;
    ctx.save();
    ctx.strokeStyle = mine ? 'rgba(255,233,184,0.95)' : 'rgba(122,232,255,0.8)';
    ctx.lineWidth = mine ? 2.4 : 2;
    if (!mine) ctx.setLineDash([6, 6]);
    ctx.beginPath(); ctx.arc(game.hover.x, game.hover.y, 17, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(game.hover.x - 24, game.hover.y); ctx.lineTo(game.hover.x - 10, game.hover.y);
    ctx.moveTo(game.hover.x + 10, game.hover.y); ctx.lineTo(game.hover.x + 24, game.hover.y);
    ctx.moveTo(game.hover.x, game.hover.y - 24); ctx.lineTo(game.hover.x, game.hover.y - 10);
    ctx.moveTo(game.hover.x, game.hover.y + 10); ctx.lineTo(game.hover.x, game.hover.y + 24);
    ctx.stroke();
    ctx.restore();
  }

  fx.drawOverlays(ctx, now, panelIndex);
}

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (game.screen === 'playing') {
    game.timeLeft -= dt;
    const whole = Math.ceil(game.timeLeft);
    if (whole <= 10 && whole >= 1 && whole !== game.lastTickSecond) {
      game.lastTickSecond = whole;
      sfx.tick();
    }
    if (game.combo > 0 && now - game.lastFindAt > 9000) game.combo = 0;
    if (game.timeLeft <= 0) {
      game.timeLeft = 0;
      timeUp();
    }
    syncHud();
  }
  if (game.screen === 'reveal' && now > game.revealUntil) {
    game.screen = 'timeup';
    showTimeUp();
  }
  if (game.hint && now > game.hint.until) game.hint = null;
  fx.update(now);
  drawPanel(ctxL, panelL, 0, now);
  drawPanel(ctxR, panelR, 1, now);
  requestAnimationFrame(frame);
}

// ---- wiring
canvasL.addEventListener('click', (e) => handleClick(0, e));
canvasR.addEventListener('click', (e) => handleClick(1, e));
for (const [canvas, panel] of [[canvasL, 0], [canvasR, 1]]) {
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    game.hover = {
      x: ((e.clientX - rect.left) / rect.width) * W,
      y: ((e.clientY - rect.top) / rect.height) * H,
      panel,
    };
  });
  canvas.addEventListener('mouseleave', () => { game.hover = null; });
}
$('btn-hint').addEventListener('click', useHint);
$('btn-pause').addEventListener('click', togglePause);
$('btn-restart').addEventListener('click', () => {
  if (game.screen === 'start') return;
  game.score = game.levelStartScore;
  startLevel(game.levelIndex, true);
});
$('btn-sound').addEventListener('click', () => {
  sfx.setMuted(!sfx.isMuted());
  if (!sfx.isMuted()) { sfx.unlock(); sfx.startMusic(); sfx.click(); }
  syncHud();
});

window.addEventListener('keydown', (e) => {
  const key = e.key.toLowerCase();
  if (key === 'h') useHint();
  else if (key === 'p' || key === 'escape') togglePause();
  else if (key === 'r' && game.screen !== 'start') { game.score = game.levelStartScore; startLevel(game.levelIndex, true); }
  else if (key === 'm') $('btn-sound').click();
  else if (game.screen === 'start' && key >= '1' && key <= '5') startLevel(Number(key) - 1);
  else if (key === 'enter') {
    const primary = document.querySelector('#overlay-card .big-btn');
    if (primary && !$('overlay').classList.contains('hidden')) primary.click();
  }
});

// Small harmless hook so automated checks can drive real game states.
window.__game = {
  game,
  levels: LEVELS,
  startLevel,
  useHint,
  level: () => level(),
  setTime: (s) => { game.timeLeft = s; syncHud(); },
  setScore: (s) => { game.score = s; syncHud(); },
};

loadLevel(0);
showStart();
requestAnimationFrame(frame);
