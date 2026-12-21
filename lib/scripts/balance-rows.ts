/* Card grids on the project pages without a lone card on the last row.
   The grids size their columns to fit (auto-fit), so four steps on a wide
   screen came out 3 + 1. After each layout this picks a column count that
   leaves at least two on the last row: 4 → 2 + 2, 7 → 4 + 3. When no count
   does (three cards on two columns), the cards go on one row if they still
   have room, and otherwise the last card takes the whole row. */

const GRIDS = '.lx-pipe, .lx-points, .lx-wins, .lx-learn, .lx-counts, .lx-glance, .lx-tools-compact';
const MIN_TRACK = 200;

interface Plan { cols: number; spanLast: boolean }

/** Columns for n cards when k fit a row and the row is `room` wide with `gap` between tracks. */
function planFor(n: number, k: number, room: number, gap: number): Plan {
  const keep = { cols: 0, spanLast: false };
  if (k < 2 || n <= k || n % k !== 1) return keep;
  for (let c = k - 1; c >= 2; c--) if (n % c !== 1) return { cols: c, spanLast: false };
  const wider = k + 1;
  const track = (room - gap * (wider - 1)) / wider;
  if ((n === wider || n % wider !== 1) && track >= MIN_TRACK) return { cols: wider, spanLast: false };
  return { cols: 0, spanLast: true };
}

export function initBalanceRows(): () => void {
  const grids = Array.from(document.querySelectorAll<HTMLElement>(GRIDS));
  if (!grids.length) return () => {};
  let raf = 0;
  const run = () => {
    raf = 0;
    // Back to the natural columns first, all at once, then measure, then write.
    grids.forEach((g) => {
      g.style.gridTemplateColumns = '';
      Array.from(g.children).forEach((c) => { (c as HTMLElement).style.gridColumn = ''; });
    });
    const plans = grids.map((g) => {
      const cs = getComputedStyle(g);
      if (cs.display !== 'grid') return null;
      const k = cs.gridTemplateColumns.split(' ').filter(Boolean).length;
      const cards = Array.from(g.children).filter((c) => (c as HTMLElement).offsetParent !== null) as HTMLElement[];
      const gap = parseFloat(cs.columnGap) || 0;
      return { cards, plan: planFor(cards.length, k, g.clientWidth, gap) };
    });
    grids.forEach((g, i) => {
      const p = plans[i];
      if (!p) return;
      if (p.plan.cols) g.style.gridTemplateColumns = `repeat(${p.plan.cols}, minmax(0, 1fr))`;
      if (p.plan.spanLast) p.cards[p.cards.length - 1].style.gridColumn = '1 / -1';
    });
  };
  const schedule = () => { if (!raf) raf = requestAnimationFrame(run); };
  run();
  window.addEventListener('resize', schedule);
  return () => { window.removeEventListener('resize', schedule); cancelAnimationFrame(raf); };
}
