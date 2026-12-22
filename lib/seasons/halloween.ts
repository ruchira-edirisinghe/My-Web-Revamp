/* Halloween: a low orange moon with clouds sliding over it, bats crossing in
   little flocks, fog along the ground, cobwebs in the top corners with a
   spider letting itself down, two jack-o'-lanterns flickering in the fog,
   and now and then a far-off flash of lightning. */
import { type Scene, type View, glowSprite, rand } from './stage';

interface Bat { x: number; y: number; vx: number; ph: number; fs: number; s: number; wob: number; a: number }
interface Fog { x: number; y: number; vx: number; s: number; a: number; tint: number }

function bat(c: CanvasRenderingContext2D, flap: number) {
  const f = Math.sin(flap);
  c.beginPath();
  for (const m of [1, -1]) {
    c.moveTo(0, 0);
    c.lineTo(m * 3, -1.5);
    c.quadraticCurveTo(m * 8, -7 - f * 7, m * 15, -3 - f * 9);
    c.lineTo(m * 13, 1 - f * 2);
    c.quadraticCurveTo(m * 11, -0.5, m * 9.5, 2 - f);
    c.quadraticCurveTo(m * 7.5, 0.5, m * 6, 2.8 - f * 0.4);
    c.quadraticCurveTo(m * 4, 1, m * 2, 2.6);
    c.closePath();
  }
  c.fill();
  c.beginPath(); c.ellipse(0, 0.5, 2.4, 3.2, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.moveTo(-2, -2); c.lineTo(-1.6, -4.6); c.lineTo(-0.6, -2.6); c.lineTo(0.6, -2.6); c.lineTo(1.6, -4.6); c.lineTo(2, -2); c.fill();
}

/** A corner web hung from (0, 0) into the screen. */
function webSprite(size: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d')!;
  g.strokeStyle = 'rgba(225, 215, 255, 0.32)';
  g.lineWidth = 0.9;
  const spokes = 7;
  const ang = (i: number) => 0.06 + (i / (spokes - 1)) * (Math.PI / 2 - 0.12);
  for (let i = 0; i < spokes; i++) {
    g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(ang(i)) * size, Math.sin(ang(i)) * size); g.stroke();
  }
  for (let r = size * 0.14; r < size * 0.95; r *= 1.24) {
    g.beginPath();
    for (let i = 0; i < spokes - 1; i++) {
      const a0 = ang(i), a1 = ang(i + 1);
      const x0 = Math.cos(a0) * r, y0 = Math.sin(a0) * r;
      const x1 = Math.cos(a1) * r, y1 = Math.sin(a1) * r;
      const mid = (a0 + a1) / 2, sag = r * 0.86;
      if (i === 0) g.moveTo(x0, y0);
      g.quadraticCurveTo(Math.cos(mid) * sag, Math.sin(mid) * sag, x1, y1);
    }
    g.stroke();
  }
  return c;
}

function pumpkin(c: CanvasRenderingContext2D, s: number, flick: number) {
  c.save();
  c.scale(s, s);
  // Body: overlapping ribs.
  const ribs: [number, number][] = [[-15, 13], [15, 13], [-7, 16], [7, 16], [0, 17]];
  for (const [x, rx] of ribs) {
    const g = c.createRadialGradient(x - 3, -6, 2, x, 0, 26);
    g.addColorStop(0, '#ffa23a');
    g.addColorStop(1, '#b8460c');
    c.fillStyle = g;
    c.beginPath(); c.ellipse(x, 0, rx, 19, 0, 0, Math.PI * 2); c.fill();
  }
  // Stem.
  c.fillStyle = '#4f6b2a';
  c.beginPath(); c.moveTo(-3, -17); c.quadraticCurveTo(-2, -26, 4, -28); c.lineTo(5, -25); c.quadraticCurveTo(1, -23, 3, -17); c.closePath(); c.fill();
  // The carved face, lit from inside.
  c.fillStyle = `rgba(255, ${200 + Math.round(flick * 40)}, 90, ${0.85 + flick * 0.15})`;
  c.shadowColor = 'rgba(255, 170, 40, 0.9)';
  c.shadowBlur = 10 + flick * 8;
  c.beginPath(); c.moveTo(-12, -4); c.lineTo(-4, -4); c.lineTo(-8, -11); c.closePath();
  c.moveTo(12, -4); c.lineTo(4, -4); c.lineTo(8, -11); c.closePath();
  c.moveTo(-1.5, 0); c.lineTo(1.5, 0); c.lineTo(0, -3.5); c.closePath();
  c.fill();
  c.beginPath();
  c.moveTo(-13, 4); c.quadraticCurveTo(0, 16, 13, 4);
  c.lineTo(9, 5.5); c.lineTo(7, 3.5); c.lineTo(4, 6.5); c.lineTo(0, 4.5); c.lineTo(-4, 6.5); c.lineTo(-7, 3.5); c.lineTo(-9, 5.5);
  c.closePath(); c.fill();
  c.restore();
}

function spider(c: CanvasRenderingContext2D, t: number) {
  c.strokeStyle = 'rgba(200, 180, 255, 0.7)';
  c.fillStyle = '#231a33';
  c.lineWidth = 1.1;
  c.lineJoin = 'round';
  for (const m of [1, -1]) {
    for (let i = 0; i < 4; i++) {
      const wig = Math.sin(t * 3 + i) * 0.8;
      const y0 = -2 + i * 1.6;
      c.beginPath();
      c.moveTo(m * 2, y0);
      c.lineTo(m * (7 + i * 0.5), y0 - 5 + i * 1.8 + wig);
      c.lineTo(m * (10 + i), y0 + 2 + i * 2.2 + wig);
      c.stroke();
    }
  }
  c.beginPath(); c.ellipse(0, 3, 4.6, 5.6, 0, 0, Math.PI * 2); c.fill(); c.stroke();
  c.beginPath(); c.arc(0, -3, 3, 0, Math.PI * 2); c.fill(); c.stroke();
  c.fillStyle = '#ff3b3b';
  c.beginPath(); c.arc(-1.1, -3.2, 0.7, 0, Math.PI * 2); c.arc(1.1, -3.2, 0.7, 0, Math.PI * 2); c.fill();
}

export default function halloween(): Scene {
  const moonGlow = glowSprite('rgba(255, 150, 60, 0.55)', 256);
  const fogImg = glowSprite('rgba(150, 120, 200, 0.5)', 128);
  const fogGreen = glowSprite('rgba(120, 200, 140, 0.4)', 128);
  const cloud = glowSprite('rgba(20, 12, 34, 0.9)', 128);
  let web = webSprite(220);
  let vignette: HTMLCanvasElement | null = null;
  let bats: Bat[] = [];
  let fog: Fog[] = [];
  let nextFlock = 1.5;
  let flash = { t0: 12, next: 12 };

  const flock = (v: View) => {
    const dir = Math.random() < 0.5 ? 1 : -1;
    const y = v.h * rand(0.1, 0.45);
    const n = 3 + ((Math.random() * (v.small ? 3 : 5)) | 0);
    for (let i = 0; i < n; i++) {
      bats.push({
        x: dir === 1 ? -30 - rand(0, 140) : v.w + 30 + rand(0, 140), y: y + rand(-50, 50), vx: dir * rand(110, 190),
        ph: rand(0, 6.28), fs: rand(15, 21), s: rand(0.8, 1.5) * (v.small ? 0.85 : 1.15), wob: rand(14, 30), a: rand(0.75, 1),
      });
    }
  };

  return {
    resize(v) {
      web = webSprite(v.small ? 130 : 220);
      vignette = document.createElement('canvas');
      vignette.width = Math.ceil(v.w / 4); vignette.height = Math.ceil(v.h / 4);
      const g = vignette.getContext('2d')!;
      const grad = g.createRadialGradient(vignette.width / 2, vignette.height / 2, Math.min(vignette.width, vignette.height) * 0.3, vignette.width / 2, vignette.height / 2, Math.max(vignette.width, vignette.height) * 0.75);
      grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
      grad.addColorStop(1, 'rgba(30, 6, 48, 0.5)');
      g.fillStyle = grad;
      g.fillRect(0, 0, vignette.width, vignette.height);
      const n = v.small ? 6 : 10;
      fog = Array.from({ length: n }, (_, i) => ({ x: rand(0, v.w), y: v.h * rand(0.82, 1.02), vx: rand(6, 16) * (i % 2 ? 1 : -1), s: rand(260, 520) * (v.small ? 0.7 : 1), a: rand(0.2, 0.38), tint: i % 3 === 0 ? 1 : 0 }));
    },
    frame(v, t, dt) {
      const c = v.ctx;
      c.clearRect(0, 0, v.w, v.h);
      if (vignette) c.drawImage(vignette, 0, 0, v.w, v.h);

      // The moon, with clouds drifting across it.
      const mr = v.small ? 40 : 66;
      const mx = v.w * (v.small ? 0.8 : 0.84), my = v.h * (v.small ? 0.2 : 0.22);
      c.globalCompositeOperation = 'lighter';
      c.drawImage(moonGlow, mx - mr * 4, my - mr * 4, mr * 8, mr * 8);
      c.globalCompositeOperation = 'source-over';
      const mg = c.createRadialGradient(mx - mr * 0.3, my - mr * 0.3, mr * 0.1, mx, my, mr);
      mg.addColorStop(0, '#fff2cc');
      mg.addColorStop(0.7, '#ffc46b');
      mg.addColorStop(1, '#f08a2c');
      c.fillStyle = mg;
      c.beginPath(); c.arc(mx, my, mr, 0, Math.PI * 2); c.fill();
      c.fillStyle = 'rgba(190, 100, 30, 0.25)';
      for (const [dx, dy, r] of [[-0.3, -0.2, 0.18], [0.25, 0.1, 0.12], [-0.05, 0.4, 0.1], [0.35, -0.35, 0.08]]) {
        c.beginPath(); c.arc(mx + dx * mr, my + dy * mr, r * mr, 0, Math.PI * 2); c.fill();
      }
      for (let i = 0; i < 3; i++) {
        const cx = ((t * (8 + i * 4) + i * 300) % (v.w + 600)) - 300;
        c.globalAlpha = 0.55;
        c.drawImage(cloud, cx - mr * 3, my - mr * (0.2 + i * 0.5) - mr, mr * 6, mr * 1.6);
      }
      c.globalAlpha = 1;

      // Bats.
      if (!v.still && t > nextFlock) { flock(v); nextFlock = t + rand(6, 11); }
      if (v.still && !bats.length) flock(v);
      c.fillStyle = '#0b0712';
      for (let i = bats.length - 1; i >= 0; i--) {
        const b = bats[i];
        if (!v.still) { b.x += b.vx * dt; b.ph += b.fs * dt; }
        if (b.x < -220 || b.x > v.w + 220) { bats.splice(i, 1); continue; }
        const y = b.y + Math.sin(b.ph * 0.18) * b.wob;
        c.save();
        c.globalAlpha = b.a;
        c.translate(b.x, y);
        c.scale(b.s, b.s);
        // A faint rim so they read against the dark.
        c.shadowColor = 'rgba(255, 140, 60, 0.5)';
        c.shadowBlur = 6;
        bat(c, b.ph);
        c.restore();
      }

      // Cobwebs in both top corners, and the spider on its thread.
      c.drawImage(web, 0, 0);
      c.save(); c.translate(v.w, 0); c.scale(-1, 1); c.drawImage(web, 0, 0); c.restore();
      const sx = web.width * 0.62;
      const len = web.width * 0.55 + (v.still ? 40 : (Math.sin(t * 0.35) * 0.5 + 0.5) * (v.small ? 80 : 150));
      c.strokeStyle = 'rgba(225, 215, 255, 0.4)';
      c.lineWidth = 0.7;
      c.beginPath(); c.moveTo(sx, web.width * 0.18); c.lineTo(sx, len); c.stroke();
      c.save(); c.translate(sx, len + 4); c.rotate(Math.sin(t * 0.9) * 0.12); c.scale(v.small ? 1 : 1.3, v.small ? 1 : 1.3); spider(c, t); c.restore();

      // Fog drifting along the bottom.
      for (const f of fog) {
        if (!v.still) {
          f.x += f.vx * dt;
          if (f.x > v.w + f.s) f.x = -f.s; else if (f.x < -f.s) f.x = v.w + f.s;
        }
        c.globalAlpha = f.a * (0.8 + 0.2 * Math.sin(t * 0.3 + f.x * 0.01));
        c.drawImage(f.tint ? fogGreen : fogImg, f.x - f.s, f.y - f.s * 0.35, f.s * 2, f.s * 0.7);
      }
      c.globalAlpha = 1;

      // Jack-o'-lanterns, half in the fog.
      const flick = v.still ? 0.6 : 0.5 + 0.5 * Math.sin(t * 9) * Math.sin(t * 5.3 + 1);
      const ps = v.small ? 1 : 1.6;
      c.save(); c.translate(v.small ? 36 : 64, v.h - (v.small ? 20 : 30)); pumpkin(c, ps, flick); c.restore();
      c.save(); c.translate(v.w - (v.small ? 34 : 62), v.h - (v.small ? 16 : 24)); pumpkin(c, ps * 0.8, 1 - flick); c.restore();

      // A distant flash of lightning now and then.
      if (!v.still && t > flash.next) { flash = { t0: t, next: t + rand(18, 34) }; }
      const ft = t - flash.t0;
      if (!v.still && ft >= 0 && ft < 0.45) {
        const a = ft < 0.08 ? 0.16 : ft < 0.16 ? 0.02 : ft < 0.24 ? 0.11 : 0.11 * (1 - (ft - 0.24) / 0.21);
        c.fillStyle = `rgba(200, 180, 255, ${Math.max(0, a)})`;
        c.fillRect(0, 0, v.w, v.h);
      }
    },
  };
}
