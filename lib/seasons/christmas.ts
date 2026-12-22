/* Christmas: snow in three depths, and now and then Santa's sleigh crosses
   the sky behind its reindeer (Rudolph in front), leaving gold sparkles. */
import { type Scene, type View, glowSprite, rand } from './stage';

interface Flake { x: number; y: number; r: number; vy: number; sway: number; ph: number; a: number }
interface Spark { x: number; y: number; vx: number; vy: number; life: number; max: number; r: number }
interface Ride { t: number; dur: number; dir: 1 | -1; y: number; s: number }

// Solid, so overlapping parts don't show seams.
const MOON = '#d9e3f7';

/** One reindeer, facing right, centred on its body. `p` is the gallop phase. */
function reindeer(c: CanvasRenderingContext2D, p: number, nose: boolean) {
  const f = Math.sin(p);
  c.fillStyle = MOON;
  c.strokeStyle = MOON;
  c.lineCap = 'round';
  c.lineJoin = 'round';
  // Body, neck, head.
  c.beginPath(); c.ellipse(0, 0, 13, 5.2, -0.06, 0, Math.PI * 2); c.fill();
  c.lineWidth = 4.2;
  c.beginPath(); c.moveTo(9, -1.5); c.quadraticCurveTo(13, -6, 15.5, -10); c.stroke();
  c.beginPath(); c.ellipse(18, -11, 4.4, 2.6, 0.28, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(14.6, -13.4, 1.6, 0.8, -0.9, 0, Math.PI * 2); c.fill();
  // Antlers.
  c.lineWidth = 1.1;
  c.beginPath();
  c.moveTo(16, -13); c.lineTo(13.5, -19.5); c.lineTo(10.5, -21);
  c.moveTo(14.8, -16.6); c.lineTo(17.4, -21.5);
  c.moveTo(14, -18.6); c.lineTo(11.2, -18.4);
  c.moveTo(17.2, -13.2); c.lineTo(16.8, -19); c.lineTo(19.2, -21.6);
  c.moveTo(16.9, -16.6); c.lineTo(14.6, -18.6);
  c.stroke();
  // Legs: front pair reaching forward, back pair kicking back, both swinging.
  c.lineWidth = 1.8;
  const leg = (x: number, y: number, a1: number, a2: number) => {
    const kx = x + Math.cos(a1) * 6, ky = y + Math.sin(a1) * 6;
    c.beginPath(); c.moveTo(x, y); c.lineTo(kx, ky); c.lineTo(kx + Math.cos(a2) * 5.5, ky + Math.sin(a2) * 5.5); c.stroke();
  };
  leg(8, 2.5, 0.55 - f * 0.55, 1.7 - f * 0.5);
  leg(6, 3, 0.85 - f * 0.45, 2.1 - f * 0.4);
  leg(-8, 2.5, 2.4 + f * 0.5, 1.4 + f * 0.6);
  leg(-10, 2, 2.7 + f * 0.4, 1.7 + f * 0.5);
  // Tail.
  c.beginPath(); c.ellipse(-13.5, -2.5, 2.4, 1.2, -0.6, 0, Math.PI * 2); c.fill();
  if (nose) {
    c.fillStyle = '#ff3b3b';
    c.beginPath(); c.arc(22.2, -9.9, 1.5, 0, Math.PI * 2); c.fill();
  }
}

/** Santa in his sleigh, facing right, centred on the sleigh. */
function sleigh(c: CanvasRenderingContext2D) {
  c.fillStyle = MOON;
  c.strokeStyle = MOON;
  c.lineCap = 'round';
  // Runner with its front curl, and the struts.
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(-30, 13); c.lineTo(24, 13); c.quadraticCurveTo(33, 13, 33, 6); c.quadraticCurveTo(33, 1, 29, 2.5);
  c.moveTo(-16, 13); c.lineTo(-16, 7); c.moveTo(12, 13); c.lineTo(12, 7);
  c.stroke();
  // Body: tall curled back, low front.
  c.beginPath();
  c.moveTo(-27, 8); c.lineTo(20, 8); c.quadraticCurveTo(28, 8, 28, 0); c.lineTo(28, -3);
  c.quadraticCurveTo(22, -2, 16, -2); c.lineTo(-12, -2);
  c.quadraticCurveTo(-17, -17, -27, -16); c.quadraticCurveTo(-34, -14, -31, -8); c.quadraticCurveTo(-28, -5, -30, 0);
  c.closePath(); c.fill();
  // Sack.
  c.beginPath(); c.ellipse(-19, -9, 7.5, 8, 0.2, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.moveTo(-22, -16); c.lineTo(-17, -21); c.lineTo(-15, -16); c.fill();
  // Santa: body, head, hat with its pompom, arm out to the reins.
  c.beginPath(); c.ellipse(-3, -8, 8, 9, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(-1, -20, 4.6, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.moveTo(-6, -22); c.quadraticCurveTo(-2, -32, 6, -29); c.lineTo(3, -22); c.closePath(); c.fill();
  c.beginPath(); c.arc(7.2, -28.4, 1.9, 0, Math.PI * 2); c.fill();
  c.lineWidth = 3;
  c.beginPath(); c.moveTo(0, -11); c.lineTo(9, -8); c.stroke();
}

export default function christmas(): Scene {
  let flakes: Flake[] = [];
  const sparks: Spark[] = [];
  const glow = glowSprite('rgba(255, 255, 255, 0.9)', 48);
  const gold = glowSprite('rgba(255, 214, 120, 0.95)', 32);
  const red = glowSprite('rgba(255, 60, 60, 0.95)', 32);
  const halo = glowSprite('rgba(170, 200, 255, 0.5)', 128);
  let ride: Ride | null = null;
  let nextRide = 3.5;

  const flake = (v: View, top: boolean): Flake => {
    const depth = Math.random();
    const r = 0.9 + depth * depth * 3.2;
    return {
      x: rand(0, v.w), y: top ? rand(-40, -4) : rand(0, v.h), r,
      vy: 14 + r * 13 + rand(0, 10), sway: rand(8, 26), ph: rand(0, Math.PI * 2), a: 0.5 + depth * 0.5,
    };
  };

  return {
    resize(v) {
      const n = Math.round(Math.min(v.small ? 90 : 230, (v.w * v.h) / (v.small ? 4200 : 7000)));
      while (flakes.length < n) flakes.push(flake(v, false));
      flakes.length = n;
    },
    frame(v, t, dt) {
      const c = v.ctx;
      c.clearRect(0, 0, v.w, v.h);

      // The sleigh flies first, so the nearest snow falls in front of it.
      if (!v.still && !ride && t > nextRide) {
        const s = v.small ? 1 : v.w < 1100 ? 1.35 : 1.6;
        ride = { t: 0, dur: v.small ? 9 : 13, dir: Math.random() < 0.6 ? 1 : -1, y: rand(0.1, 0.26) * v.h + 30, s };
      }
      if (ride) {
        ride.t += dt;
        const k = ride.t / ride.dur;
        const span = v.w + 420 * ride.s;
        const x0 = ride.dir === 1 ? -260 * ride.s + k * span : v.w + 260 * ride.s - k * span;
        const y0 = ride.y + Math.sin(k * Math.PI * 2.2) * 16 - k * 40;
        // Moonlight around the whole team.
        c.globalCompositeOperation = 'lighter';
        c.globalAlpha = 0.35;
        c.drawImage(halo, ride.dir === 1 ? x0 - 40 * ride.s : x0 - 190 * ride.s, y0 - 70 * ride.s, 230 * ride.s, 110 * ride.s);
        c.globalAlpha = 1;
        c.globalCompositeOperation = 'source-over';
        c.save();
        c.translate(x0, y0);
        c.scale(ride.dir * ride.s, ride.s);
        c.rotate(-0.05);
        // Reins from Santa's hands to the lead pair.
        c.strokeStyle = 'rgba(226, 236, 255, 0.55)';
        c.lineWidth = 0.7;
        c.beginPath(); c.moveTo(9, -8); c.quadraticCurveTo(70, -2, 128, -10); c.stroke();
        sleigh(c);
        for (let i = 0; i < 3; i++) {
          c.save();
          c.translate(58 + i * 38, -6 - i * 3 + Math.sin(t * 6 + i) * 1.5);
          reindeer(c, t * 9 + i * 1.3, i === 2);
          if (i === 2) {
            c.globalCompositeOperation = 'lighter';
            c.drawImage(red, 22.2 - 9, -9.9 - 9, 18, 18);
            c.globalCompositeOperation = 'source-over';
          }
          c.restore();
        }
        c.restore();
        // Gold dust falling from the runner.
        for (let i = 0; i < (v.small ? 1 : 2); i++) {
          sparks.push({ x: x0 - ride.dir * 24 * ride.s + rand(-6, 6), y: y0 + 13 * ride.s, vx: rand(-14, 14) - ride.dir * 20, vy: rand(4, 26), life: 0, max: rand(0.8, 1.8), r: rand(0.6, 1.8) });
        }
        if (ride.t > ride.dur) { ride = null; nextRide = t + rand(16, 26); }
      }
      c.globalCompositeOperation = 'lighter';
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life += dt;
        if (s.life > s.max) { sparks.splice(i, 1); continue; }
        s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 10 * dt;
        const a = 1 - s.life / s.max;
        c.globalAlpha = a * (0.6 + 0.4 * Math.sin(s.life * 30));
        const d = s.r * 7;
        c.drawImage(gold, s.x - d / 2, s.y - d / 2, d, d);
      }
      c.globalAlpha = 1;
      c.globalCompositeOperation = 'source-over';

      // Snow.
      c.fillStyle = '#fff';
      for (const f of flakes) {
        if (!v.still) {
          f.y += f.vy * dt;
          f.x += Math.sin(t * 0.8 + f.ph) * f.sway * dt;
          if (f.y > v.h + 6) Object.assign(f, flake(v, true));
          if (f.x < -10) f.x = v.w + 8; else if (f.x > v.w + 10) f.x = -8;
        }
        c.globalAlpha = f.a;
        if (f.r > 2.2) {
          const d = f.r * 5.5;
          c.drawImage(glow, f.x - d / 2, f.y - d / 2, d, d);
        } else {
          c.beginPath(); c.arc(f.x, f.y, f.r, 0, Math.PI * 2); c.fill();
        }
      }
      c.globalAlpha = 1;
    },
  };
}
