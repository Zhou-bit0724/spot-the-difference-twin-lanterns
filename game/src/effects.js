// effects.js — find rings, sparkle bursts, floating score text, wrong-click
// crosses and hint pulses, drawn over both panels in scene coordinates.

export class Effects {
  constructor() {
    this.particles = [];
    this.floaters = [];
    this.crosses = [];
    this.ringPops = new Map(); // diff id -> start time (ms)
  }

  burst(x, y, now) {
    const cols = ['#ffd98a', '#fff3c4', '#f2a65a', '#ffffff', '#e88ca0'];
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 34 + Math.random() * 110;
      this.particles.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 42,
        born: now,
        life: 620 + Math.random() * 520,
        r: 1.8 + Math.random() * 3.2,
        col: cols[i % cols.length],
        star: i % 4 === 0,
      });
    }
  }

  floater(x, y, text, now, col = '#ffe9a8', panel = 1) {
    this.floaters.push({ x, y, text, born: now, col, panel });
  }

  cross(x, y, now, panel = 0) {
    this.crosses.push({ x, y, born: now, panel });
  }

  popRing(id, now) {
    this.ringPops.set(id, now);
  }

  update(now) {
    this.particles = this.particles.filter((p) => now - p.born < p.life);
    this.floaters = this.floaters.filter((f) => now - f.born < 1150);
    this.crosses = this.crosses.filter((f) => now - f.born < 650);
  }

  // The satisfying double ring stamped on a found difference.
  drawRing(c, x, y, r, now, id) {
    const born = this.ringPops.get(id);
    let scale = 1;
    if (born !== undefined) {
      const t = Math.min(1, (now - born) / 380);
      // overshoot ease-out: the ring slams in slightly too big, then settles
      scale = 1.9 - 0.9 * (1 - Math.pow(1 - t, 3)) + Math.sin(t * Math.PI) * 0.12;
      if (t >= 1) scale = 1;
    }
    const pulse = 1 + Math.sin(now / 620 + x * 0.05) * 0.025;
    const rad = r * scale * pulse;
    c.save();
    c.shadowColor = 'rgba(255,180,60,0.85)';
    c.shadowBlur = 10;
    c.strokeStyle = '#ffb43c';
    c.lineWidth = 4.6;
    c.beginPath(); c.arc(x, y, rad, 0, Math.PI * 2); c.stroke();
    c.shadowBlur = 0;
    c.strokeStyle = 'rgba(255,246,220,0.95)';
    c.lineWidth = 2;
    c.beginPath(); c.arc(x, y, rad - 3.6, 0, Math.PI * 2); c.stroke();
    // tick marks at the compass points, like a storybook stamp
    c.strokeStyle = '#ffb43c';
    c.lineWidth = 3.4;
    c.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      c.beginPath();
      c.moveTo(x + Math.cos(a) * (rad + 2), y + Math.sin(a) * (rad + 2));
      c.lineTo(x + Math.cos(a) * (rad + 8), y + Math.sin(a) * (rad + 8));
      c.stroke();
    }
    c.restore();
  }

  drawOverlays(c, now, panel = 0) {
    for (const p of this.particles) {
      const t = (now - p.born) / 1000;
      const px = p.x + p.vx * t;
      const py = p.y + p.vy * t + 130 * t * t;
      const fade = 1 - (now - p.born) / p.life;
      c.save();
      c.globalAlpha = Math.max(0, fade);
      c.fillStyle = p.col;
      if (p.star) {
        c.beginPath();
        const r = p.r * 2.1;
        c.moveTo(px, py - r);
        c.quadraticCurveTo(px, py, px + r, py);
        c.quadraticCurveTo(px, py, px, py + r);
        c.quadraticCurveTo(px, py, px - r, py);
        c.quadraticCurveTo(px, py, px, py - r);
        c.fill();
      } else {
        c.beginPath(); c.arc(px, py, p.r, 0, Math.PI * 2); c.fill();
      }
      c.restore();
    }
    for (const f of this.floaters) {
      if (f.panel !== panel) continue;
      const t = (now - f.born) / 1150;
      c.save();
      c.globalAlpha = t < 0.75 ? 1 : 1 - (t - 0.75) / 0.25;
      c.font = 'bold 21px Georgia, "Times New Roman", serif';
      c.textAlign = 'center';
      c.lineWidth = 4;
      c.strokeStyle = 'rgba(58,32,20,0.85)';
      const y = f.y - 34 - t * 40;
      c.strokeText(f.text, f.x, y);
      c.fillStyle = f.col;
      c.fillText(f.text, f.x, y);
      c.restore();
    }
    for (const f of this.crosses) {
      if (f.panel !== panel) continue;
      const t = (now - f.born) / 650;
      const shake = Math.sin(t * Math.PI * 5) * (1 - t) * 3;
      c.save();
      c.globalAlpha = 1 - t * 0.7;
      c.strokeStyle = '#e84a4a';
      c.lineWidth = 5;
      c.lineCap = 'round';
      const r = 13;
      c.beginPath();
      c.moveTo(f.x - r + shake, f.y - r); c.lineTo(f.x + r + shake, f.y + r);
      c.moveTo(f.x + r + shake, f.y - r); c.lineTo(f.x - r + shake, f.y + r);
      c.stroke();
      c.restore();
    }
  }
}

// A soft breathing circle that narrows the search without giving it away.
export function drawHintPulse(c, x, y, now, startedAt) {
  const t = (now - startedAt) / 1000;
  for (let i = 0; i < 3; i++) {
    const phase = ((t * 0.85 + i / 3) % 1);
    const rad = 26 + phase * 74;
    c.save();
    c.globalAlpha = (1 - phase) * 0.95;
    c.strokeStyle = '#19b8d8';
    c.lineWidth = 4.6;
    c.setLineDash([10, 8]);
    c.beginPath(); c.arc(x, y, rad, 0, Math.PI * 2); c.stroke();
    c.restore();
  }
  c.save();
  c.globalAlpha = 0.24 + Math.sin(now / 240) * 0.07;
  c.fillStyle = '#19b8d8';
  c.beginPath(); c.arc(x, y, 58, 0, Math.PI * 2); c.fill();
  c.restore();
}
