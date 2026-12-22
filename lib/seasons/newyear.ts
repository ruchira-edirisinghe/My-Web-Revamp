/* New Year: fireworks, in a few kinds (peony, ring, golden willow). */
import { type Scene, type View, glowSprite, pickOne, rand } from './stage';

interface P {
  x: number; y: number; vx: number; vy: number; life: number; max: number;
  col: number; size: number; drag: number; grav: number;
}
interface Rocket { x: number; y: number; vy: number; ty: number; col: number }

const COLORS = [
  'rgba(255, 214, 102, 1)', 'rgba(92, 224, 255, 1)', 'rgba(255, 107, 213, 1)',
  'rgba(188, 111, 255, 1)', 'rgba(109, 255, 138, 1)', 'rgba(255, 140, 90, 1)', 'rgba(255, 255, 255, 1)',
];

export default function newyear(): Scene {
  const sprites = COLORS.map((c) => glowSprite(c, 32));
  const ps: P[] = [];
  const rockets: Rocket[] = [];
  let nextRocket = 0.6;

  const burst = (v: View, r: Rocket) => {
    const kind = pickOne(['peony', 'ring', 'willow', 'peony'] as const);
    const n = v.small ? 46 : 80;
    const speed = rand(150, 240) * (v.small ? 0.7 : 1);
    const col2 = Math.random() < 0.4 ? (r.col + 2) % COLORS.length : r.col;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + rand(-0.05, 0.05);
      const s = kind === 'ring' ? speed : speed * Math.sqrt(Math.random());
      ps.push({
        x: r.x, y: r.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0,
        max: kind === 'willow' ? rand(2.2, 3) : rand(1.1, 1.8),
        col: kind === 'willow' ? 0 : i % 2 ? col2 : r.col, size: kind === 'willow' ? 6 : rand(6, 9),
        drag: kind === 'willow' ? 0.965 : 0.975, grav: kind === 'willow' ? 55 : 80,
      });
    }
  };

  return {
    frame(v, t, dt) {
      const c = v.ctx;
      if (v.still) { c.clearRect(0, 0, v.w, v.h); return; }
      // Fade the last frame instead of clearing it: that leaves the trails.
      c.globalCompositeOperation = 'destination-out';
      c.fillStyle = `rgba(0, 0, 0, ${Math.min(1, dt * 14)})`;
      c.fillRect(0, 0, v.w, v.h);
      c.globalCompositeOperation = 'lighter';

      if (t > nextRocket && ps.length < (v.small ? 700 : 1600)) {
        rockets.push({ x: v.w * rand(0.08, 0.92), y: v.h + 10, vy: -v.h * rand(0.75, 1.05), ty: v.h * rand(0.12, 0.45), col: (Math.random() * COLORS.length) | 0 });
        nextRocket = t + rand(0.7, 1.7) * (v.small ? 1.4 : 1);
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y += r.vy * dt;
        r.vy *= Math.pow(0.985, dt * 60);
        c.globalAlpha = 0.9;
        c.drawImage(sprites[0], r.x - 4, r.y - 4, 8, 8);
        if (Math.random() < 0.7) ps.push({ x: r.x + rand(-1, 1), y: r.y + 4, vx: rand(-8, 8), vy: rand(20, 50), life: 0, max: 0.45, col: 0, size: 4, drag: 0.9, grav: 20 });
        if (r.y <= r.ty || r.vy > -60) { burst(v, r); rockets.splice(i, 1); }
      }

      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i];
        p.life += dt;
        if (p.life > p.max) { ps.splice(i, 1); continue; }
        p.vx *= Math.pow(p.drag, dt * 60);
        p.vy = p.vy * Math.pow(p.drag, dt * 60) + p.grav * dt;
        p.x += p.vx * dt; p.y += p.vy * dt;
        c.globalAlpha = Math.max(0, 1 - p.life / p.max);
        c.drawImage(sprites[p.col], p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      }
      c.globalAlpha = 1;
      c.globalCompositeOperation = 'source-over';
    },
  };
}
