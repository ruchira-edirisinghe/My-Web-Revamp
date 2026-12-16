import { cssVars } from '@/lib/css';
import { STACK } from '@/components/about/stack';

/* About: the tech stack as a plain index. One line per group, its name on the
   left and its tools written out after it, each with its own logo.
   Data: components/about/stack.tsx. Styles: styles/about/about-v2.css (.ts-). */

export default function AboutStack() {
  return (
    <section className="ab-sec ab-stack" aria-labelledby="ab-stack-t">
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

      <div className="ts-index">
        {STACK.map((g, i) => (
          <div key={g.key} className="ts-row ab-rv" style={cssVars({ '--d': `${i * 0.06}s` })}>
            <h3 className="ts-group">
              {g.name}
              <span className="ts-n">{String(g.tools.length).padStart(2, '0')}</span>
            </h3>
            <ul className="ts-list" aria-label={g.name}>
              {g.tools.map((t) => (
                <li key={t.name} className="ts-item">
                  {t.logo ? (
                    <img src={`/Images/about/stack/${t.logo}`} alt="" width={22} height={22} loading="lazy" decoding="async" />
                  ) : (
                    <span className="ts-mono" aria-hidden="true">{t.name.slice(0, 2)}</span>
                  )}
                  {t.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
