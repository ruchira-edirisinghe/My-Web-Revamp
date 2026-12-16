import { lockScroll, unlockScroll } from '@/lib/scroll-lock';

/* The page scripts mark an open mobile menu with `body.menu-open`. That class
   used to set `overflow: hidden` on <body>, which throws phones (Safari,
   Chrome on Android) back to the top of the page. Instead, follow the class
   and freeze the page in place with lib/scroll-lock. */
export function watchMenuScrollLock(): () => void {
  const body = document.body;
  let locked = false;
  const sync = () => {
    const open = body.classList.contains('menu-open');
    if (open === locked) return;
    locked = open;
    if (open) lockScroll();
    else unlockScroll();
  };
  const mo = new MutationObserver(sync);
  mo.observe(body, { attributes: true, attributeFilter: ['class'] });
  sync();
  return () => {
    mo.disconnect();
    if (locked) {
      locked = false;
      unlockScroll();
    }
  };
}
