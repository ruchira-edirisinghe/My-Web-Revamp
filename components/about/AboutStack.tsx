import { cssVars } from '@/lib/css';
import { STACK, StackLogo } from '@/components/about/stack';
import SpotFx from '@/components/about/SpotFx';

/* About: the tech stack as a bento of five boxes. Game development is the big
   one, its tools on large tiles over an arcade floor; the other four carry
   their tools as logo chips. Every effect moves with transform or opacity
   only, and the one entrance runs once.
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

      <div className="ts-bento">
        {STACK.map((g, i) => {
          const Ico = g.icon;
          return (
            <article
              key={g.key}
              className={`ts-box ab-spot ab-rv${g.feature ? ' ts-box--feature' : ''}`}
              data-k={g.key}
              style={cssVars({ '--c': g.c, '--d': `${i * 0.1}s` })}
            >
              <SpotFx />
              {g.feature && <span className="ts-floor" aria-hidden="true" />}
              <header className="ts-head">
                <span className="ts-ico" aria-hidden="true"><Ico size={g.feature ? 26 : 20} strokeWidth={1.8} /></span>
                <span className="ts-title">
                  <h3 className="ts-name">{g.name}</h3>
                  <span className="ts-count">{g.tools.length} tools</span>
                </span>
              </header>
              <p className="ts-blurb">{g.blurb}</p>
              <ul className={g.feature ? 'ts-tiles' : 'ts-chips'} aria-label={g.name}>
                {g.tools.map((t, j) => (
                  <li key={t.name} className={g.feature ? 'ts-tile' : 'ts-chip'} style={cssVars({ '--j': j })}>
                    <span className="ts-logo"><StackLogo tool={t} /></span>
                    <span className="ts-tool">{t.name}</span>
                  </li>
                ))}
              </ul>
              {g.facts && (
                <dl className="ts-facts">
                  {g.facts.map((f) => (
                    <div key={f.l} className="ts-fact"><dt>{f.l}</dt><dd>{f.v}</dd></div>
                  ))}
                </dl>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
