/* The small effects on the project pages (components/pages/showcase/launch/):
   cards fading up as they arrive, the overview sentence lighting up word by
   word as it is read, the headline numbers counting up once, and the banner
   tilting a little toward the pointer. One scroll pass per frame, reading
   layout at the start of the frame and writing after. Everything is skipped
   under reduced motion, where the CSS shows the finished state. */

export function initLaunch(): () => void {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const offs: (() => void)[] = [];

  // Reveal
  const rv = Array.from(document.querySelectorAll<HTMLElement>('.lx-rv'));
  if (still) rv.forEach((el) => el.classList.add('in'));
  else {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    rv.forEach((el) => io.observe(el));
    offs.push(() => io.disconnect());
  }

  // Count-ups: "6" counts up, "2 km" counts its 2, "MIT" stays as it is.
  const counts = Array.from(document.querySelectorAll<HTMLElement>('.lx-counts b[data-v]'));
  if (!still) {
    const co = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      co.unobserve(e.target);
      const el = e.target as HTMLElement;
      const m = (el.dataset.v || '').match(/^(\d+)(.*)$/);
      if (!m) return;
      const to = +m[1], rest = m[2];
      let t0 = 0;
      const step = (t: number) => {
        if (!t0) t0 = t;
        const p = Math.min(1, (t - t0) / 1100);
        el.textContent = Math.round((1 - (1 - p) ** 3) * to) + rest;
        if (p < 1) requestAnimationFrame(step);
      };
      el.textContent = '0' + rest;
      requestAnimationFrame(step);
    }), { threshold: 0.6 });
    counts.forEach((el) => co.observe(el));
    offs.push(() => co.disconnect());
  }

  // Lit text
  const lits = Array.from(document.querySelectorAll<HTMLElement>('.lx-lit')).map((el) => ({ el, words: Array.from(el.children) as HTMLElement[], n: -1 }));
  let raf = 0;
  const frame = () => {
    raf = 0;
    const vh = window.innerHeight;
    const next = lits.map(({ el, words }) => {
      const b = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * 0.85 - b.top) / (b.height + vh * 0.35)));
      return Math.round(p * words.length);
    });
    lits.forEach((l, i) => {
      if (l.n === next[i]) return;
      l.n = next[i];
      l.words.forEach((w, j) => w.classList.toggle('on', j < l.n));
    });
  };
  const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };
  if (still) lits.forEach((l) => l.words.forEach((w) => w.classList.add('on')));
  else if (lits.length) {
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);
    wake();
    offs.push(() => { window.removeEventListener('scroll', wake); window.removeEventListener('resize', wake); cancelAnimationFrame(raf); });
  }

  // Banner tilt (mouse only)
  const banner = document.querySelector<HTMLElement>('.lx-banner');
  const frameEl = banner?.querySelector<HTMLElement>('.lx-frame');
  if (banner && frameEl && !still && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const move = (e: PointerEvent) => {
      const r = banner.getBoundingClientRect();
      frameEl.style.setProperty('--ry', `${(((e.clientX - r.left) / r.width) - 0.5) * 6}deg`);
      frameEl.style.setProperty('--rx', `${(((e.clientY - r.top) / r.height) - 0.5) * -5}deg`);
    };
    const leave = () => { frameEl.style.setProperty('--rx', '0deg'); frameEl.style.setProperty('--ry', '0deg'); };
    banner.addEventListener('pointermove', move);
    banner.addEventListener('pointerleave', leave);
    offs.push(() => { banner.removeEventListener('pointermove', move); banner.removeEventListener('pointerleave', leave); });
  }

  return () => offs.forEach((f) => f());
}
