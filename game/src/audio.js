// audio.js — tiny WebAudio synth: chimes, thuds, ticks and a soft music-box
// loop. No audio files, everything is oscillators.
let ctx = null;
let muted = false;
let musicTimer = null;
let musicStep = 0;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, { type = 'sine', gain = 0.16, when = 0, slide = null } = {}) {
  if (muted) return;
  const ac = ensure();
  if (!ac) return;
  const t0 = ac.currentTime + when;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slide) osc.frequency.exponentialRampToValueAtTime(slide, t0 + dur);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

// A pentatonic ladder: each find in a combo climbs one rung.
const LADDER = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.7, 1318.5, 1568, 1760, 2093];

export const sfx = {
  unlock() { ensure(); },
  find(combo = 0) {
    const f = LADDER[Math.min(combo, LADDER.length - 1)];
    tone(f, 0.5, { type: 'sine', gain: 0.2 });
    tone(f * 2, 0.34, { type: 'triangle', gain: 0.09, when: 0.02 });
    tone(f * 1.5, 0.42, { type: 'sine', gain: 0.07, when: 0.07 });
  },
  wrong() {
    tone(160, 0.28, { type: 'triangle', gain: 0.18, slide: 92 });
    tone(84, 0.3, { type: 'sine', gain: 0.14 });
  },
  hint() {
    tone(880, 0.4, { type: 'sine', gain: 0.1, slide: 1318.5 });
    tone(1318.5, 0.5, { type: 'sine', gain: 0.08, when: 0.14 });
  },
  tick() { tone(1174.7, 0.07, { type: 'square', gain: 0.035 }); },
  click() { tone(659.25, 0.12, { type: 'triangle', gain: 0.08 }); },
  complete() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) =>
      tone(f, 0.7, { type: 'triangle', gain: 0.14, when: i * 0.11 }));
    tone(2093, 1.0, { type: 'sine', gain: 0.07, when: 0.55 });
  },
  timeUp() {
    [392, 329.63, 261.63].forEach((f, i) =>
      tone(f, 0.55, { type: 'triangle', gain: 0.13, when: i * 0.2 }));
  },
  setMuted(m) { muted = m; if (m) this.stopMusic(); },
  isMuted() { return muted; },
  // Gentle music-box arpeggio in C major pentatonic, very quiet.
  startMusic() {
    if (muted || musicTimer) return;
    const notes = [523.25, 659.25, 783.99, 659.25, 587.33, 783.99, 880, 783.99,
      659.25, 587.33, 523.25, 587.33, 659.25, 783.99, 1046.5, 880];
    musicTimer = setInterval(() => {
      if (muted) return;
      tone(notes[musicStep % notes.length], 1.4, { type: 'sine', gain: 0.028 });
      if (musicStep % 4 === 0) tone(261.63, 2.2, { type: 'sine', gain: 0.02 });
      musicStep++;
    }, 620);
  },
  stopMusic() {
    if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
  },
};
