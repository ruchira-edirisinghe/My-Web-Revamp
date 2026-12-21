/* Stacked cards on the project pages. Where a card list runs in one column
   (phones, and the challenges everywhere) the cards are sticky, so each one
   slides up over the one before it as the page scrolls (project-showcase.css,
   "Stacked cards"). This only adds the depth: a card being covered sinks back
   a little and dims, by how much of it the next card already covers.
   Measured at the start of a frame and written after, and only while
   scrolling. */

const LISTS = '.gs-grid, .gs-features, .gs-pillars, .gs-tech, .gs-pipeline, .gs-loop, .gs-personas, .gs-stack-groups, .gs-challenges, .lx-pipe, .lx-points';

export function initStackCards(): () => void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  let raf = 0;
  const lists = Array.from(document.querySelectorAll<HTMLElement>(LISTS));

  function frame() {
    raf = 0;
    const writes: [HTMLElement, number][] = [];
    for (const list of lists) {
      const cards = Array.from(list.children) as HTMLElement[];
      if (cards.length < 2 || getComputedStyle(cards[0]).position !== 'sticky') {
        cards.forEach((c) => writes.push([c, 0]));
        continue;
      }
      const rects = cards.map((c) => c.getBoundingClientRect());
      for (let i = 0; i < cards.length; i++) {
        const r = rects[i], next = rects[i + 1];
        const cover = next ? Math.min(1, Math.max(0, (r.bottom - next.top) / r.height)) : 0;
        writes.push([cards[i], cover]);
      }
    }
    for (const [el, v] of writes) {
      const s = v ? v.toFixed(3) : '';
      if (el.style.getPropertyValue('--cover') !== s) {
        if (s) el.style.setProperty('--cover', s); else el.style.removeProperty('--cover');
      }
    }
  }
  const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };
  window.addEventListener('scroll', wake, { passive: true });
  window.addEventListener('resize', wake);
  wake();
  return () => {
    window.removeEventListener('scroll', wake);
    window.removeEventListener('resize', wake);
    cancelAnimationFrame(raf);
    lists.forEach((l) => Array.from(l.children).forEach((c) => (c as HTMLElement).style.removeProperty('--cover')));
  };
}
