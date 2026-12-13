'use client';
import { useEffect } from 'react';

/**
 * Sets `document.body[data-page="..."]` on mount and restores it on unmount.
 * The original static pages set this attribute on <body> directly; in the
 * Next.js app the <body> lives in the shared root layout, so each route applies
 * its own value here. Some CSS (e.g. projects.css `body[data-page="projects-hub"]`)
 * depends on it. On a full page load StandardShell sets it before the first
 * paint with an inline script; this keeps it right on client-side navigation.
 */
export function useBodyDataPage(page?: string) {
  useEffect(() => {
    if (!page) return;
    // On a full load StandardShell's inline script has already set this page's
    // own value, which isn't something to restore on the way out.
    const before = document.body.getAttribute('data-page');
    const prev = before === page ? null : before;
    document.body.setAttribute('data-page', page);
    return () => {
      if (prev === null) document.body.removeAttribute('data-page');
      else document.body.setAttribute('data-page', prev);
    };
  }, [page]);
}
