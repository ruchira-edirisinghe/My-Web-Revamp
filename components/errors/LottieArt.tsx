'use client';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import type { AnimationItem } from 'lottie-web';

/**
 * An error page's animated illustration: a Lottie file from
 * public/lottie/errors/ (credits and licence in CREDITS.txt there), played by
 * lottie-web's SVG-only build. The player and the file load after the page,
 * so the words never wait on them, and the box keeps its space meanwhile. If
 * either fails to load (say a crash took the scripts with it), the page's
 * drawn SVG shows instead. Reduced motion gets a still frame.
 */
export default function LottieArt({ name, fallback }: { name: string; fallback: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading');

  useEffect(() => {
    let anim: AnimationItem | undefined;
    let gone = false;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    Promise.all([
      import('lottie-web/build/player/lottie_light'),
      fetch(`/lottie/errors/${name}.json`).then((r) => {
        if (!r.ok) throw new Error(`${name}.json: ${r.status}`);
        return r.json();
      }),
    ])
      .then(([{ default: lottie }, data]) => {
        if (gone || !box.current) return;
        const a = lottie.loadAnimation({
          container: box.current,
          renderer: 'svg',
          loop: true,
          autoplay: !still,
          animationData: data,
          rendererSettings: { preserveAspectRatio: 'xMidYMid meet' },
        });
        anim = a;
        a.addEventListener('DOMLoaded', () => {
          if (still) a.goToAndStop(Math.round(a.totalFrames * 0.4), true);
          if (!gone) setState('ready');
        });
      })
      .catch(() => {
        if (!gone) setState('failed');
      });

    return () => {
      gone = true;
      anim?.destroy();
    };
  }, [name]);

  if (state === 'failed') return <>{fallback}</>;
  return <div ref={box} className={`err-lottie${state === 'ready' ? ' is-ready' : ''}`} aria-hidden="true" />;
}
