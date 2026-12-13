import Link from 'next/link';
import type { NavKey } from './Navbar';
import MobileMenuFocus from './MobileMenuFocus';

/**
 * Mobile top bar (music + logo + hamburger) and the slide-in mobile menu panel.
 * The page engine (projects.ts / about.ts / etc.) wires #menu-btn / #mobile-menu /
 * #menu-close-mobile and the .mobile-menu-link items.
 */
export default function MobileMenu({ active = null }: { active?: NavKey }) {
  // Active item marked for both CSS (.active) and assistive tech (aria-current).
  const linkProps = (key: NavKey) =>
    active === key
      ? { className: 'mobile-menu-link active', 'aria-current': 'page' as const }
      : { className: 'mobile-menu-link' };
  return (
    <>
      <div id="mobile-topbar">
        <button id="music-btn" aria-label="Toggle music">
          <canvas id="spectrum-canvas" width="26" height="18"></canvas>
        </button>
        <Link href="/" className="mobile-logo-link" aria-label="Home">
          <img className="mobile-logo" src="/Images/logo.svg" alt="Ruchira Edirisinghe" width={1034} height={237} decoding="async" />
        </Link>
        <button id="menu-btn" className="glass-round-btn" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">
          <span></span><span></span>
        </button>
      </div>

      <div id="mobile-menu" aria-hidden="true">
        <nav className="mobile-menu-panel" aria-label="Site menu">
          <Link href="/about" data-page="about" {...linkProps('about')}>
            <span className="mobile-menu-title">About Me</span>
            <span className="mobile-menu-desc">Who I am &amp; what drives me</span>
          </Link>
          <Link href="/experience" data-page="experience" {...linkProps('experience')}>
            <span className="mobile-menu-title">Experience</span>
            <span className="mobile-menu-desc">My journey &amp; career highlights</span>
          </Link>
          <Link href="/projects" data-page="projects" {...linkProps('projects')}>
            <span className="mobile-menu-title">Projects</span>
            <span className="mobile-menu-desc">Work I&apos;ve crafted &amp; shipped</span>
          </Link>
          <Link href="/links" data-page="links" {...linkProps('links')}>
            <span className="mobile-menu-title">Quick Links</span>
            <span className="mobile-menu-desc">Digital Constellation</span>
          </Link>
          <Link href="/contact" data-page="contact" {...linkProps('contact')}>
            <span className="mobile-menu-title">Contact Me</span>
            <span className="mobile-menu-desc">Let&apos;s build something cosmic</span>
          </Link>
        </nav>

        <button id="menu-close-mobile" className="menu-close-btn" aria-label="Close menu">
          <svg viewBox="0 0 24 24">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>
      <MobileMenuFocus />
    </>
  );
}
