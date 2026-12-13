'use client';

/* The first stop for keyboard and screen-reader users: hidden until it has
   focus, then it moves focus straight to the page's <main>, past the logo,
   the navbar and the corner buttons. The pages' <main> elements have no shared
   id, so it finds the element rather than following a #fragment.
   Styles: app/globals.css (.skip-link). */

export default function SkipLink() {
  return (
    <a
      className="skip-link"
      href="#main"
      onClick={(e) => {
        const main = document.querySelector('main');
        if (!main) return;
        e.preventDefault();
        if (!main.hasAttribute('tabindex')) main.tabIndex = -1;
        main.focus({ preventScroll: true });
        main.scrollIntoView({ block: 'start' });
      }}
    >
      Skip to content
    </a>
  );
}
