'use client';
import { useEffect } from 'react';

/**
 * Site-wide scroll and load motion, for every page without each page wiring
 * its own. It picks the content blocks in <main> (headings, paragraphs, cards,
 * grid items, figures, list items...) and lets each one rise and fade in the
 * first time it comes into view, staggered when several arrive together.
 * Images fade in as they finish loading.
 *
 * Rules that keep it from fighting the pages:
 *  - Only blocks below the fold are hidden, so nothing on screen blinks out.
 *    While the intro or a page transition covers the page, the blocks under
 *    it are hidden too and come in once the cover lifts - that is the load
 *    animation.
 *  - It never touches a block a page already animates or reveals itself
 *    (an animation, a reveal class, already transparent), nor anything inside
 *    one, nor the parts that measure their own layout (timelines, sliders,
 *    3D, nav, overlays). It uses CSS animations, not transitions, so a
 *    block's own hover transitions stay as they are, and `translate`, which
 *    adds to a block's own `transform` rather than replacing it.
 *  - The attribute is removed once a block is in, so it ends exactly as the
 *    page styled it. Nothing happens with reduced motion.
 */

const BLOCKS = [
  'h1', 'h2', 'h3', 'h4', 'p', 'blockquote', 'figure', 'picture', 'video', 'table', 'dl', 'ul', 'ol', 'li',
  'article', 'section', 'aside', 'form',
  '[class*="card"]', '[class*="tile"]', '[class*="grid"] > *', '[class*="list"] > *', '[class*="row"] > *',
].join(',');

/** Never animated, nor anything inside them. */
const OFF = [
  'nav', 'header nav', 'canvas', 'svg', 'iframe', '[aria-hidden="true"]', '[data-rv-off]', '[data-loader-ignore]',
  // Reveal / motion the pages already run themselves.
  '[class*="-rv"]', '.rv', '.is-in',
  // Parts laid out or measured by their own scripts.
  '.xp-tl', '.xp-bubbles', '.gs-rail', '#cs-modal', '.gs-ticket', '.gs-hero',
  '.cz', '.czr', '.pt', '.mobile-menu', '[class*="marquee"]', '[class*="slider"]', '[class*="carousel"]',
].join(',');

const STAGGER = 0.07; // seconds between blocks arriving together
const MAX_STAGGER = 6;

export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;
    const html = document.documentElement;
    const covered = () => html.classList.contains('intro') || html.classList.contains('pt-busy') || html.classList.contains('pt-cover');

    const done = (el: HTMLElement) => {
      el.removeAttribute('data-rv');
      el.style.removeProperty('--rv-d');
    };

    const io = new IntersectionObserver((entries) => {
      // Blocks arriving in the same frame come in one after another, in page order.
      const arriving = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement);
      arriving.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
      arriving.forEach((el, i) => {
        io.unobserve(el);
        el.style.setProperty('--rv-d', `${Math.min(i, MAX_STAGGER) * STAGGER}s`);
        el.setAttribute('data-rv', 'in');
        el.addEventListener('animationend', () => done(el), { once: true });
        // Belt and braces: if the animation never runs (tab hidden), don't leave it invisible.
        setTimeout(() => { if (el.getAttribute('data-rv') === 'in') done(el); }, 2200);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });

    /** Hidden while the page is covered, waiting to be observed once it isn't. */
    let held: HTMLElement[] = [];

    const skip = (el: HTMLElement) => {
      if (el.closest(OFF)) return true;
      const cs = getComputedStyle(el);
      if (cs.position === 'fixed' || cs.display === 'contents' || cs.display === 'none' || cs.visibility === 'hidden') return true;
      if (cs.animationName !== 'none' || parseFloat(cs.opacity) < 0.99) return true;
      return false;
    };

    function scan() {
      const main = document.querySelector('main');
      if (!main) return;
      const vh = window.innerHeight;
      const isCovered = covered();
      main.querySelectorAll<HTMLElement>(BLOCKS).forEach((el) => {
        if (el.hasAttribute('data-rv-seen')) return;
        el.setAttribute('data-rv-seen', '');
        // Inside a block that is already animating in: it comes in with that block.
        if (el.parentElement?.closest('[data-rv]')) return;
        if (skip(el)) return;
        const r = el.getBoundingClientRect();
        // Too big to move as one (a whole section: its children are animated
        // instead), or a screen-reader-only label that never comes into view.
        if (r.height > vh * 0.75 || r.width < 4 || r.height < 4) return;
        const below = r.top > vh * 0.96;
        if (!below && !isCovered) return; // on screen and visible already: leave it be
        el.setAttribute('data-rv', 'wait');
        if (isCovered && !below) held.push(el);
        else io.observe(el);
      });
      // Images fade in as they load (those not already handled as a block).
      main.querySelectorAll<HTMLImageElement>('img:not([data-img-seen])').forEach((img) => {
        img.setAttribute('data-img-seen', '');
        if (img.complete || img.closest(OFF) || img.closest('[data-rv]') || img.id === 'hero-img') return;
        if (getComputedStyle(img).animationName !== 'none') return;
        img.setAttribute('data-img', 'wait');
        const show = () => {
          img.setAttribute('data-img', 'in');
          img.addEventListener('animationend', () => img.removeAttribute('data-img'), { once: true });
          setTimeout(() => img.removeAttribute('data-img'), 1600);
        };
        img.addEventListener('load', show, { once: true });
        img.addEventListener('error', () => img.removeAttribute('data-img'), { once: true });
      });
    }

    function release() {
      if (covered() || !held.length) return;
      const list = held; held = [];
      list.forEach((el) => io.observe(el));
    }

    // Rescan when a page's content changes (client navigation, lazy sections).
    let pending = 0;
    const later = () => { if (!pending) pending = window.setTimeout(() => { pending = 0; scan(); }, 120); };
    const mo = new MutationObserver(later);
    mo.observe(document.body, { childList: true, subtree: true });
    const cover = new MutationObserver(release);
    cover.observe(html, { attributes: true, attributeFilter: ['class'] });

    // After fonts and the first layout settle.
    const start = window.setTimeout(scan, 60);

    return () => {
      clearTimeout(start); clearTimeout(pending);
      mo.disconnect(); cover.disconnect(); io.disconnect();
      document.querySelectorAll<HTMLElement>('[data-rv]').forEach(done);
      document.querySelectorAll('[data-img]').forEach((i) => i.removeAttribute('data-img'));
    };
  }, []);
  return null;
}
