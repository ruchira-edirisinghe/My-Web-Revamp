'use client';
import { useLayoutEffect } from 'react';

/**
 * Marks the page on `<body data-page="...">` while it's mounted. The original
 * static pages set this attribute on <body> directly; in the Next.js app the
 * <body> lives in the shared root layout, so each route applies its own value
 * here. Each page's own stylesheet only applies under its value (the old page
 * stylesheets are scoped with `:where(body[data-page="..."])`), so a page
 * visited earlier can't restyle this one. On a full page load StandardShell
 * sets it before the first paint with an inline script; this keeps it right
 * on client-side navigation.
 *
 * A layout effect, so it's in place before the new page first paints, and the
 * page being left has already cleared its own value by then (React runs the
 * old page's layout cleanups before the new page's layout effects).
 */
export function useBodyDataPage(page?: string) {
  useLayoutEffect(() => {
    if (!page) return;
    document.body.setAttribute('data-page', page);
    return () => {
      // Only clear our own mark, never one the next page has already set.
      if (document.body.getAttribute('data-page') === page) document.body.removeAttribute('data-page');
    };
  }, [page]);
}
