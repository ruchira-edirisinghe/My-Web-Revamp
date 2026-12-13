'use client';
import { useEffect } from 'react';

/**
 * Keyboard and screen-reader focus for the phone menu (#mobile-menu). Each
 * page's script opens and closes the menu by toggling its .open class; this
 * watches that class, so the behaviour is the same on every page: opening
 * moves focus to the first link, Tab cycles through the links and the close
 * button while it is open, and closing hands focus back to the menu button.
 */
export default function MobileMenuFocus() {
  useEffect(() => {
    const menu = document.getElementById('mobile-menu');
    if (!menu) return;
    const button = () => document.getElementById('menu-btn');
    // The links and the close button (inside the menu on most pages, beside
    // it on the coming-soon page). The close button sits over the menu
    // button while the menu is open, so that one stays out of the loop.
    const stops = () => {
      const list = Array.from(menu.querySelectorAll<HTMLElement>('a[href], button'));
      const close = document.getElementById('menu-close-mobile');
      if (close && !list.includes(close)) list.push(close);
      return list;
    };
    let open = menu.classList.contains('open');

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !open) return;
      const list = stops();
      if (!list.length) return;
      // Step through the list ourselves: the menu button comes before the
      // menu in the page, so the browser's own order would leave the menu.
      e.preventDefault();
      const i = list.indexOf(document.activeElement as HTMLElement);
      const next = i === -1 ? 0 : (i + (e.shiftKey ? -1 : 1) + list.length) % list.length;
      list[next].focus();
    };

    const watch = new MutationObserver(() => {
      const now = menu.classList.contains('open');
      if (now === open) return;
      open = now;
      if (open) {
        // After the links start their pop-in, so focus lands on a visible one.
        requestAnimationFrame(() => menu.querySelector<HTMLElement>('a[href]')?.focus({ preventScroll: true }));
      } else if (menu.contains(document.activeElement)) {
        button()?.focus({ preventScroll: true });
      }
    });
    watch.observe(menu, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('keydown', onKey);
    return () => { watch.disconnect(); document.removeEventListener('keydown', onKey); };
  }, []);
  return null;
}
