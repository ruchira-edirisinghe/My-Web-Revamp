import { cssVars } from '@/lib/css';
import { STACK } from '@/components/about/stack';
import SpotFx from '@/components/about/SpotFx';

/* About: the tech stack as five honeycombs, one card per group. The group's
   own tile (its number and name) sits first, then a tile for each tool with
   its own logo. The comb ripples under the pointer: the tile under it swells,
   the tiles round it bulge away, and the line under the comb names the tool.
   A tap does the same on a phone, and the arrow keys walk the tiles.

   The tiles are placed by CSS from their column and row (--x / --y below), so
   the comb is laid out before any script runs: four columns on wide cards,
   six on phones, where the cards are full width and short combs read better.
   Data: components/about/stack.tsx. Styles: styles/about/about-v2.css (.ts-).
   Ripple and keys: lib/scripts/stack-comb.ts. */

/** Where each tile sits in a comb `cols` wide: its column, its row (the odd
    columns drop by half a tile), and the comb's size in columns and rows. */
function combLayout(count: number, cols: number) {
  const spots = Array.from({ length: count }, (_, k) => {
    const x = k % cols;
    return { x, y: Math.floor(k / cols) + (x % 2) / 2 };
  });
  return { spots, wide: Math.min(cols, count), tall: Math.max(...spots.map((s) => s.y)) };
}

export default function AboutStack() {
  return (
    <section id="about-stack" className="ab-sec ab-stack" aria-labelledby="ab-stack-t">
      <header className="ab-head ab-rv">
        <p className="ab-kicker">What I work with</p>
        <h2 className="ab-title" id="ab-stack-t">My <span className="ab-glow">Tech Stack</span></h2>
        <p className="ab-lede">
          These are the tools I reach for most often. I&rsquo;ve picked them up over the years because they let me work
          quickly without cutting corners on quality or looks. Alongside the usual design and development work, I&rsquo;ve
          been getting better at prompt engineering and vibe coding, which I mostly use to build front-end interfaces and
          games. I still lean on good old development habits like planning the structure first, reviewing every change
          and testing properly, so the projects hold up well and are easy to grow later on.
        </p>
      </header>

      <div className="ts-combs">
        {STACK.map((g, i) => {
          const n = g.tools.length + 1;
          const four = combLayout(n, 4);
          const six = combLayout(n, 6);
          const no = String(i + 1).padStart(2, '0');
          return (
            <article
              key={g.key}
              className="ts-card ab-spot ab-rv"
              style={cssVars({ '--c': g.c, '--d': `${i * 0.08}s` })}
            >
              <SpotFx />
              <div className="ts-top">
                <div>
                  <p className="ts-count">{g.tools.length} tools</p>
                  <h3 className="ts-name">{g.name}</h3>
                </div>
                <span className="ts-no" aria-hidden="true">{no}</span>
              </div>

              <div className="ts-box">
                <ul
                  className="ts-comb"
                  aria-label={g.name}
                  style={cssVars({ '--w4': four.wide, '--t4': four.tall, '--w6': six.wide, '--t6': six.tall })}
                >
                  <li
                    className="ts-cell is-head"
                    aria-hidden="true"
                    style={cssVars({ '--x4': 0, '--y4': 0, '--x6': 0, '--y6': 0 })}
                  >
                    <span><b>{no}</b><small>{g.short}</small></span>
                  </li>
                  {g.tools.map((t, k) => (
                    <li
                      key={t.name}
                      className="ts-cell"
                      data-name={t.name}
                      tabIndex={k === 0 ? 0 : -1}
                      style={cssVars({
                        '--x4': four.spots[k + 1].x, '--y4': four.spots[k + 1].y,
                        '--x6': six.spots[k + 1].x, '--y6': six.spots[k + 1].y,
                      })}
                    >
                      <span>
                        {t.logo ? (
                          <img src={`/Images/about/stack/${t.logo}`} alt={t.name} width={32} height={32} loading="lazy" decoding="async" />
                        ) : (
                          <>
                            <i className="ts-mono" aria-hidden="true">{t.name.slice(0, 2)}</i>
                            <span className="sr-only">{t.name}</span>
                          </>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* The name of the tile under the pointer (filled in by stack-comb.ts);
                  until then, a hint. Screen readers get the names from the logos. */}
              <p className="ts-read" aria-hidden="true">
                <b />
                <span className="ts-hint"><span className="ts-hint-m">Hover</span><span className="ts-hint-t">Tap</span> a tile</span>
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
