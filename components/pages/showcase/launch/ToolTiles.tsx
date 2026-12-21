'use client';
import { type CSSProperties, Fragment, useEffect, useRef, useState } from 'react';
import TechLogo from '../TechLogo';

/**
 * A flat list of tools (games): logo tiles with their names. The tiles are
 * spread evenly over the rows they need and each row is centred, so a last
 * row never holds a lone tile: nine that fit eight a row go 5 + 4, and seven
 * that fit three go 3 + 2 + 2.
 */
export default function ToolTiles({ names }: { names: string[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const [fit, setFit] = useState<{ ends: number[]; tw: number }>();
  useEffect(() => {
    const ul = ref.current;
    if (!ul) return;
    const measure = () => {
      const phone = window.matchMedia('(max-width: 600px)').matches;
      const min = phone ? 86 : 112;
      const gap = phone ? 8 : 10;
      const w = ul.parentElement?.clientWidth ?? ul.clientWidth;
      const perRow = Math.max(1, Math.floor((w + gap) / (min + gap)));
      const rows = Math.ceil(names.length / perRow);
      const base = Math.floor(names.length / rows), extra = names.length % rows;
      // Where each row ends: the first `extra` rows take one tile more.
      const ends: number[] = [];
      for (let r = 0, at = 0; r < rows; r++) { at += base + (r < extra ? 1 : 0); ends.push(at - 1); }
      // Same tile width as a full row would have, so the tiles don't grow when a row has fewer.
      setFit({ ends, tw: Math.floor((w - (perRow - 1) * gap) / perRow) });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (ul.parentElement) ro.observe(ul.parentElement);
    return () => ro.disconnect();
  }, [names.length]);
  return (
    <ul ref={ref} className={`lx-tiles${fit ? ' fit' : ''}`} style={fit ? ({ '--tw': `${fit.tw}px` } as CSSProperties) : undefined}>
      {names.map((n, i) => (
        <Fragment key={n}>
          <li className="lx-rv"><span className="lx-logo"><TechLogo name={n} tile /></span><span>{n}</span></li>
          {fit && i < names.length - 1 && fit.ends.includes(i) && <li className="lx-br" aria-hidden="true" />}
        </Fragment>
      ))}
    </ul>
  );
}
