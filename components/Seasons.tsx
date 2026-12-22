'use client';
import { useEffect, useRef, useState } from 'react';
import { activeSeason, type Season } from '@/lib/season';
import type { Scene } from '@/lib/seasons/stage';
import '@/styles/seasons.css';

// Each scene is its own chunk: outside a season nothing is downloaded.
const SCENES: Record<Season, () => Promise<{ default: () => Scene }>> = {
  christmas: () => import('@/lib/seasons/christmas'),
  newyear: () => import('@/lib/seasons/newyear'),
  avurudu: () => import('@/lib/seasons/avurudu'),
  halloween: () => import('@/lib/seasons/halloween'),
};

/**
 * The seasonal scene behind the page (see lib/season.ts). It sits between
 * the space background and the content, ignores the pointer, and starts
 * once the browser is idle so it never holds up the page.
 */
export default function Seasons() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [season, setSeason] = useState<Season | null>(null);

  useEffect(() => setSeason(activeSeason()), []);

  useEffect(() => {
    const canvas = ref.current;
    if (!season || !canvas) return;
    let stop: (() => void) | undefined;
    let dead = false;
    const go = () => {
      void Promise.all([SCENES[season](), import('@/lib/seasons/stage')]).then(([scene, stage]) => {
        if (!dead) stop = stage.runStage(canvas, scene.default());
      });
    };
    // Safari has no requestIdleCallback.
    const idle = 'requestIdleCallback' in window;
    const id = idle ? window.requestIdleCallback(go, { timeout: 1500 }) : window.setTimeout(go, 400);
    return () => {
      dead = true;
      if (idle) window.cancelIdleCallback(id);
      else clearTimeout(id);
      stop?.();
    };
  }, [season]);

  if (!season) return null;
  return <canvas ref={ref} id="season-canvas" aria-hidden="true" />;
}
