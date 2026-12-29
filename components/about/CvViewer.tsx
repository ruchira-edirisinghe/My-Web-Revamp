'use client';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { PDFDocumentProxy } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { lockScroll, unlockScroll } from '@/lib/scroll-lock';
import { prefersReducedMotion } from '@/lib/scripts/_util';
import '@/styles/cv-viewer.css';

/* The CV, read right on the site: a full-screen layer with the pages stacked
   top to bottom, drawn by pdf.js (browsers on Android won't show a PDF in a
   frame, so the pages are painted onto canvases instead). The links printed in
   the PDF stay clickable through boxes laid over each page. pdf.js itself only
   loads the first time the CV is opened (or when the CV popup warms it up).
   Styles: styles/cv-viewer.css. */

interface PageLink { href: string; label: string; x: number; y: number; w: number; h: number; newTab: boolean }
interface PageInfo { w: number; h: number; links: PageLink[] }

// Links that point at this portfolio stay on whichever copy of it is open.
const SITE_HOSTS = ['ruchiraedirisinghe.com', 'ruchiraedirisinghe.vercel.app'];
const ZOOMS = [1, 1.25, 1.5, 2, 2.5];
const MAX_CANVAS = 4096;

const docs = new Map<string, Promise<PDFDocumentProxy>>();

/** Start fetching the PDF (and pdf.js) ahead of time. */
export function preloadCv(src: string): Promise<PDFDocumentProxy> {
  let p = docs.get(src);
  if (!p) {
    p = (async () => {
      const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
      if (!pdfjs.GlobalWorkerOptions.workerSrc) {
        pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/legacy/build/pdf.worker.min.mjs', import.meta.url).toString();
      }
      // No WebAssembly: the site's CSP doesn't allow compiling it, and this
      // PDF has nothing that needs the wasm decoders.
      return pdfjs.getDocument({ url: src, useWasm: false, verbosity: pdfjs.VerbosityLevel.ERRORS }).promise;
    })();
    p.catch(() => docs.delete(src));
    docs.set(src, p);
  }
  return p;
}

function toLink(url: string, rect: number[], vp: { width: number; height: number; convertToViewportPoint: (x: number, y: number) => number[] }): PageLink | null {
  let href = url;
  let newTab = true;
  let label = url;
  try {
    const u = new URL(url);
    if (u.protocol === 'mailto:') { label = `Email ${u.pathname}`; newTab = false; }
    else if (u.protocol === 'tel:') { label = `Call ${decodeURIComponent(u.pathname)}`; newTab = false; }
    else if (!/^https?:$/.test(u.protocol)) return null;
    else if (SITE_HOSTS.includes(u.hostname)) { href = u.pathname + u.search + u.hash; label = `Open ${href}`; newTab = false; }
    else label = `Open ${u.hostname.replace(/^www\./, '')}${u.pathname.replace(/\/$/, '')}`;
  } catch { return null; }
  const [x1, y1] = vp.convertToViewportPoint(rect[0], rect[1]);
  const [x2, y2] = vp.convertToViewportPoint(rect[2], rect[3]);
  return {
    href, label, newTab,
    x: (Math.min(x1, x2) / vp.width) * 100,
    y: (Math.min(y1, y2) / vp.height) * 100,
    w: (Math.abs(x2 - x1) / vp.width) * 100,
    h: (Math.abs(y2 - y1) / vp.height) * 100,
  };
}

/** One page: a placeholder of the right shape until its canvas is drawn.
    Redrawn (off screen, then swapped in) when the width changes. */
function CvPage({ doc, n, total, info, width }: { doc: PDFDocumentProxy; n: number; total: number; info: PageInfo; width: number }) {
  const holder = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!width) return;
    let task: { cancel: () => void; promise: Promise<void> } | null = null;
    let dead = false;
    const t = window.setTimeout(async () => {
      try {
        const page = await doc.getPage(n);
        if (dead) return;
        // Sharp at the device's resolution, with room for a pinch-zoom on phones.
        const ratio = Math.min(3, Math.max(2, window.devicePixelRatio || 1));
        const scale = Math.min((width * ratio) / info.w, MAX_CANVAS / info.w);
        const vp = page.getViewport({ scale });
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(vp.width);
        canvas.height = Math.round(vp.height);
        canvas.setAttribute('aria-hidden', 'true');
        task = page.render({ canvas, viewport: vp });
        await task.promise;
        if (dead || !holder.current) return;
        holder.current.replaceChildren(canvas);
        setReady(true);
      } catch { /* cancelled, or a newer width took over */ }
    }, ready ? 160 : 0);
    return () => { dead = true; window.clearTimeout(t); task?.cancel(); };
  }, [doc, n, info.w, width]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      className={`cvv-page${ready ? ' is-ready' : ''}`}
      style={{ aspectRatio: `${info.w} / ${info.h}` }}
      role="img"
      aria-label={`Page ${n} of ${total}`}
    >
      <div ref={holder} className="cvv-canvas" />
      {info.links.map((l, i) => (
        <a
          key={i}
          className="cvv-link"
          href={l.href}
          aria-label={l.label}
          title={l.label}
          {...(l.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          style={{ left: `${l.x}%`, top: `${l.y}%`, width: `${l.w}%`, height: `${l.h}%` }}
        />
      ))}
    </div>
  );
}

export default function CvViewer({ open, onClose, src, fileName, title }: {
  open: boolean;
  onClose: () => void;
  src: string;
  fileName: string;
  title: string;
}) {
  const [mounted, setMounted] = useState(open);
  const [closing, setClosing] = useState(false);
  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null);
  const [pages, setPages] = useState<PageInfo[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [fit, setFit] = useState(0);
  const [zoom, setZoom] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const zoomRef = useRef(0);
  zoomRef.current = zoom;
  const root = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (open) { setMounted(true); setClosing(false); return; }
    if (!mounted) return;
    if (prefersReducedMotion()) setMounted(false);
    else setClosing(true);
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  // The fade's animationend unmounts it, but browsers hold animations (and so
  // that event) in a hidden or covered window, so a timer makes sure it goes.
  const finish = () => { setMounted(false); setClosing(false); };
  useEffect(() => {
    if (!closing) return;
    const t = window.setTimeout(finish, 500);
    return () => window.clearTimeout(t);
  }, [closing]);

  // Load the document and each page's size and links once.
  useEffect(() => {
    if (!mounted || pages) return;
    let dead = false;
    setFailed(false);
    (async () => {
      try {
        const d = await preloadCv(src);
        const info: PageInfo[] = [];
        for (let n = 1; n <= d.numPages; n++) {
          const page = await d.getPage(n);
          const vp = page.getViewport({ scale: 1 });
          const annots = await page.getAnnotations();
          const links = annots
            .filter((a: { subtype?: string; url?: string }) => a.subtype === 'Link' && a.url)
            .map((a: { url: string; rect: number[] }) => toLink(a.url, a.rect, vp))
            .filter((l: PageLink | null): l is PageLink => !!l);
          info.push({ w: vp.width, h: vp.height, links });
        }
        if (dead) return;
        setDoc(d);
        setPages(info);
      } catch {
        if (!dead) setFailed(true);
      }
    })();
    return () => { dead = true; };
  }, [mounted, pages, src, attempt]);

  // Freeze the page, take focus, and keep Escape and Tab inside - while open,
  // not while it fades out, so a late or missed animationend never leaves the
  // page stuck where the viewer was opened.
  useEffect(() => {
    if (!mounted || closing) return;
    lockScroll();
    const back = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      // Another popup on top (the leaving-the-site check) handles its own keys.
      if (document.querySelector('.xg:not(.is-out)')) return;
      if (e.key === 'Escape') { e.preventDefault(); closeRef.current(); return; }
      if ((e.key === '+' || e.key === '=') && !e.ctrlKey && !e.metaKey) { e.preventDefault(); zoomBy(1); return; }
      if (e.key === '-' && !e.ctrlKey && !e.metaKey) { e.preventDefault(); zoomBy(-1); return; }
      const el = root.current;
      if (e.key !== 'Tab' || !el) return;
      const stops = Array.from(el.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], [tabindex="0"]'));
      const i = stops.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); stops[stops.length - 1]?.focus(); }
      else if (!e.shiftKey && i === stops.length - 1) { e.preventDefault(); stops[0]?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      unlockScroll();
      if (back?.isConnected) back.focus({ preventScroll: true });
    };
  }, [mounted, closing]); // eslint-disable-line react-hooks/exhaustive-deps

  // Pages fill the width they're given, up to a comfortable reading size.
  useEffect(() => {
    const el = scroller.current;
    if (!mounted || !el) return;
    const measure = () => {
      const pad = el.clientWidth < 600 ? 24 : 64;
      setFit(Math.max(240, Math.min(880, el.clientWidth - pad)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [mounted]);

  // Zoom around the middle of what's on screen.
  const zoomBy = (step: number) => {
    const z = zoomRef.current;
    const next = Math.max(0, Math.min(ZOOMS.length - 1, z + step));
    const el = scroller.current;
    if (next === z || !el) return;
    const fy = (el.scrollTop + el.clientHeight / 2) / el.scrollHeight;
    const fx = el.scrollWidth > el.clientWidth ? (el.scrollLeft + el.clientWidth / 2) / el.scrollWidth : 0.5;
    zoomRef.current = next;
    setZoom(next);
    requestAnimationFrame(() => {
      el.scrollTop = fy * el.scrollHeight - el.clientHeight / 2;
      el.scrollLeft = fx * el.scrollWidth - el.clientWidth / 2;
    });
  };

  if (!mounted) return null;
  const width = Math.round(fit * ZOOMS[zoom]);
  const total = pages?.length ?? 0;

  return createPortal(
    <div
      ref={root}
      className={`cvv${closing ? ' is-out' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onAnimationEnd={(e) => {
        if (!closing || e.target !== e.currentTarget) return;
        finish();
      }}
    >
      <header className="cvv-bar">
        <div className="cvv-file">
          <svg className="cvv-file-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5" /></svg>
          <div className="cvv-file-text">
            <p className="cvv-name">{fileName}</p>
            <p className="cvv-meta" aria-live="polite">
              {failed ? 'Couldn’t load' : pages ? `${total} ${total === 1 ? 'page' : 'pages'}` : 'Loading…'}
            </p>
          </div>
        </div>
        <div className="cvv-tools">
          <div className="cvv-zoom" role="group" aria-label="Zoom">
            <button type="button" className="cvv-btn" aria-label="Zoom out" disabled={!pages || zoom === 0} onClick={() => zoomBy(-1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12" /></svg>
            </button>
            <span className="cvv-zoom-val" aria-live="polite">{Math.round(ZOOMS[zoom] * 100)}%</span>
            <button type="button" className="cvv-btn" aria-label="Zoom in" disabled={!pages || zoom === ZOOMS.length - 1} onClick={() => zoomBy(1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6v12M6 12h12" /></svg>
            </button>
          </div>
          <a className="cvv-btn cvv-dl" href={src} download={fileName} aria-label="Download the PDF">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
            <span>Download</span>
          </a>
          <button ref={closeBtn} type="button" className="cvv-btn cvv-x" aria-label="Close" onClick={() => closeRef.current()}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>
      </header>

      <div ref={scroller} className="cvv-scroll" tabIndex={0} aria-label="CV pages">
        {failed ? (
          <div className="cvv-state">
            <p className="cvv-state-title">The CV couldn’t be shown here.</p>
            <p className="cvv-state-text">You can still open it in a new tab or save a copy.</p>
            <div className="cvv-state-actions">
              <a className="cvv-btn" href={src} target="_blank" rel="noopener noreferrer">Open the PDF</a>
              <button type="button" className="cvv-btn" onClick={() => setAttempt((a) => a + 1)}>Try again</button>
            </div>
          </div>
        ) : (
          <div className="cvv-pages" style={{ width: width || undefined }}>
            {doc && pages
              ? pages.map((p, i) => <CvPage key={i} doc={doc} n={i + 1} total={total} info={p} width={width} />)
              : <div className="cvv-page is-skeleton" style={{ aspectRatio: '595 / 842' }} aria-hidden="true"><span className="cvv-spin" /></div>}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
