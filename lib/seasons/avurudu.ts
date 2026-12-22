/* Sinhala & Tamil New Year (Aluth Avurudu): the new year's sun rising in the
   corner, red erabadu flowers drifting down, kokis turning slowly, a koha
   (the koel, whose call heralds the season) flying across singing. */
import { type Scene, type View, glowSprite, rand } from './stage';

interface Bloom { x: number; y: number; vy: number; rot: number; vr: number; sway: number; ph: number; s: number; k: number; a: number }
interface Kokis { x: number; y: number; vx: number; vy: number; rot: number; vr: number; s: number; a: number }
interface Note { x: number; y: number; life: number; ch: string; s: number }
interface Flight { t: number; dur: number; dir: 1 | -1; y: number; s: number }

/** An erabadu flower: sickle-shaped scarlet petals from a dark calyx. */
function bloomSprite(variant: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = c.height = 48;
  const g = c.getContext('2d')!;
  g.translate(24, 30);
  const petals = 3 + variant;
  for (let i = 0; i < petals; i++) {
    g.save();
    g.rotate(-1.1 + (i / (petals - 1)) * 2.2 + rand(-0.12, 0.12));
    const len = 17 + rand(-3, 4);
    const grad = g.createLinearGradient(0, 0, 0, -len);
    grad.addColorStop(0, '#9e0f1e');
    grad.addColorStop(0.5, '#ff2d3a');
    grad.addColorStop(1, '#ff6a4d');
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(-1.6, 0);
    g.quadraticCurveTo(-6, -len * 0.55, 1.5, -len);
    g.quadraticCurveTo(3.5, -len * 0.5, 1.8, 0);
    g.closePath();
    g.fill();
    g.restore();
  }
  g.fillStyle = '#5b2a10';
  g.beginPath(); g.ellipse(0, 1.5, 3.2, 4.2, 0, 0, Math.PI * 2); g.fill();
  return c;
}

/** A kokis: a crisp golden rosette with holes through it. */
function kokisSprite(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  g.translate(32, 32);
  const fill = g.createRadialGradient(0, 0, 4, 0, 0, 30);
  fill.addColorStop(0, '#f6cf7c');
  fill.addColorStop(1, '#c9822f');
  g.fillStyle = fill;
  g.beginPath(); g.arc(0, 0, 12, 0, Math.PI * 2); g.fill();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    g.beginPath(); g.arc(Math.cos(a) * 19, Math.sin(a) * 19, 9.5, 0, Math.PI * 2); g.fill();
  }
  g.globalCompositeOperation = 'destination-out';
  g.beginPath(); g.arc(0, 0, 5, 0, Math.PI * 2); g.fill();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    g.beginPath(); g.ellipse(Math.cos(a) * 19, Math.sin(a) * 19, 4.5, 3.2, a, 0, Math.PI * 2); g.fill();
    const b = a + Math.PI / 8;
    g.beginPath(); g.arc(Math.cos(b) * 11, Math.sin(b) * 11, 2.2, 0, Math.PI * 2); g.fill();
  }
  g.globalCompositeOperation = 'source-over';
  return c;
}

/** The koha in flight, facing right: glossy blue-black, long tail, red eye. */
function koha(c: CanvasRenderingContext2D, flap: number) {
  const w = Math.sin(flap);
  c.fillStyle = '#141829';
  // Tail.
  c.beginPath(); c.moveTo(-8, -1); c.lineTo(-30, 2 + w * 1.5); c.lineTo(-29, 6 + w * 1.5); c.lineTo(-7, 3); c.closePath(); c.fill();
  // Far wing.
  c.fillStyle = '#0d1020';
  c.beginPath(); c.moveTo(2, -2); c.quadraticCurveTo(-4, -10 - w * 12, -12, -14 - w * 16); c.quadraticCurveTo(-6, -4, -4, 0); c.closePath(); c.fill();
  // Body and head.
  c.fillStyle = '#1b2036';
  c.beginPath(); c.ellipse(0, 0, 11, 5, -0.08, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(10, -3, 4.6, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#b9c58c';
  c.beginPath(); c.moveTo(14, -4); c.lineTo(19.5, -2.6); c.lineTo(14, -1.2); c.closePath(); c.fill();
  c.fillStyle = '#ff2b2b';
  c.beginPath(); c.arc(11.6, -4, 1.2, 0, Math.PI * 2); c.fill();
  // Near wing, with a little sheen.
  const sheen = c.createLinearGradient(0, -20, 0, 4);
  sheen.addColorStop(0, '#2f3b66');
  sheen.addColorStop(1, '#141829');
  c.fillStyle = sheen;
  c.beginPath(); c.moveTo(4, -1); c.quadraticCurveTo(-2, -12 - w * 14, -14, -17 - w * 20); c.quadraticCurveTo(-8, -3, -6, 2); c.closePath(); c.fill();
}

export default function avurudu(): Scene {
  const blooms = [0, 1, 2].map(bloomSprite);
  const kokisImg = kokisSprite();
  const sun = glowSprite('rgba(255, 176, 64, 0.55)', 256);
  let fl: Bloom[] = [];
  let ks: Kokis[] = [];
  const notes: Note[] = [];
  let flight: Flight | null = null;
  let nextFlight = 2.5;

  const bloom = (v: View, top: boolean): Bloom => ({
    x: rand(0, v.w), y: top ? rand(-60, -20) : rand(0, v.h), vy: rand(18, 40), rot: rand(0, 6.28), vr: rand(-0.8, 0.8),
    sway: rand(10, 30), ph: rand(0, 6.28), s: rand(0.55, 1) * (v.small ? 0.8 : 1), k: (Math.random() * 3) | 0, a: rand(0.55, 0.9),
  });
  const kokis = (v: View): Kokis => ({
    x: rand(0, v.w), y: rand(v.h * 0.15, v.h), vx: rand(-8, 8), vy: rand(-10, -4), rot: rand(0, 6.28), vr: rand(-0.25, 0.25),
    s: rand(0.5, 0.9) * (v.small ? 0.7 : 1), a: rand(0.18, 0.32),
  });

  return {
    resize(v) {
      const n = v.small ? 14 : 30;
      while (fl.length < n) fl.push(bloom(v, false));
      fl.length = n;
      const m = v.small ? 4 : 8;
      while (ks.length < m) ks.push(kokis(v));
      ks.length = m;
    },
    frame(v, t, dt) {
      const c = v.ctx;
      c.clearRect(0, 0, v.w, v.h);

      // The new year's sun, breathing slowly in the corner.
      const r = (v.small ? 260 : 520) * (1 + Math.sin(t * 0.5) * 0.04);
      c.globalCompositeOperation = 'lighter';
      c.globalAlpha = 0.55;
      c.drawImage(sun, v.w - r * 0.62, -r * 0.42, r, r);
      c.globalAlpha = 1;
      c.globalCompositeOperation = 'source-over';

      // Kokis, far back and faint.
      for (const k of ks) {
        if (!v.still) {
          k.x += k.vx * dt; k.y += k.vy * dt; k.rot += k.vr * dt;
          if (k.y < -50) { Object.assign(k, kokis(v)); k.y = v.h + 40; }
        }
        c.save();
        c.globalAlpha = k.a;
        c.translate(k.x, k.y); c.rotate(k.rot);
        const d = 64 * k.s;
        c.drawImage(kokisImg, -d / 2, -d / 2, d, d);
        c.restore();
      }

      // The koha crosses now and then, notes trailing behind.
      if (!v.still && !flight && t > nextFlight) {
        flight = { t: 0, dur: v.small ? 7 : 10, dir: Math.random() < 0.5 ? 1 : -1, y: v.h * rand(0.16, 0.34), s: v.small ? 1.1 : 1.5 };
      }
      if (flight) {
        flight.t += dt;
        const k = flight.t / flight.dur;
        const x = flight.dir === 1 ? -60 + k * (v.w + 120) : v.w + 60 - k * (v.w + 120);
        const y = flight.y + Math.sin(k * Math.PI * 3) * 22;
        c.save();
        c.translate(x, y); c.scale(flight.dir * flight.s, flight.s);
        koha(c, t * 13);
        c.restore();
        if (Math.random() < dt * 2.2) notes.push({ x: x - flight.dir * 20, y: y - 10, life: 0, ch: Math.random() < 0.5 ? '♪' : '♫', s: rand(14, 20) * flight.s * 0.8 });
        if (flight.t > flight.dur) { flight = null; nextFlight = t + rand(14, 22); }
      }
      c.textAlign = 'center';
      for (let i = notes.length - 1; i >= 0; i--) {
        const n = notes[i];
        n.life += dt;
        if (n.life > 2.4) { notes.splice(i, 1); continue; }
        n.y -= 18 * dt;
        n.x += Math.sin(n.life * 4) * 10 * dt;
        c.globalAlpha = Math.min(1, n.life * 4) * (1 - n.life / 2.4);
        c.fillStyle = '#ffd27a';
        c.font = `600 ${n.s}px serif`;
        c.fillText(n.ch, n.x, n.y);
      }
      c.globalAlpha = 1;

      // Erabadu flowers drifting down.
      for (const b of fl) {
        if (!v.still) {
          b.y += b.vy * dt;
          b.x += Math.sin(t * 0.9 + b.ph) * b.sway * dt;
          b.rot += b.vr * dt;
          if (b.y > v.h + 40) Object.assign(b, bloom(v, true));
        }
        c.save();
        c.globalAlpha = b.a;
        c.translate(b.x, b.y); c.rotate(b.rot);
        const d = 48 * b.s;
        c.drawImage(blooms[b.k], -d / 2, -d / 2, d, d);
        c.restore();
      }
    },
  };
}
