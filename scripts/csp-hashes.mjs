#!/usr/bin/env node
/**
 * Locks each built page down to the inline scripts it was built with.
 *
 * The CSP header (vercel.json) has to allow inline scripts, because a static
 * export carries several per page (Next's flight data, the intro gate in
 * app/layout.tsx), and a header can't know their contents in advance. This
 * step can: after `next build` it hashes every inline script in each page and
 * adds a <meta http-equiv="Content-Security-Policy"> listing only those
 * hashes. Browsers enforce the header and the meta policy together, so an
 * inline script that wasn't in the page at build time won't run. JSON-LD
 * blocks are data, not scripts, and are left alone.
 *
 * Re-running it on a page that already has the meta replaces it.
 */
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = fileURLToPath(new URL('../out/', import.meta.url));
const MARK = 'data-csp="inline-hashes"';
const DATA_TYPES = /^(application\/(ld\+)?json|text\/plain)$/i;

async function* pages(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* pages(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

let files = 0, scripts = 0;
for await (const file of pages(OUT)) {
  let html = await readFile(file, 'utf8');
  html = html.replace(new RegExp(`<meta http-equiv="Content-Security-Policy" ${MARK}[^>]*>`), '');
  const hashes = new Set();
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const [, attrs, body] = m;
    if (/\bsrc\s*=/.test(attrs)) continue;
    const type = attrs.match(/\btype\s*=\s*["']?([^"'\s>]+)/i)?.[1];
    if (type && DATA_TYPES.test(type)) continue;
    hashes.add(`'sha256-${createHash('sha256').update(body, 'utf8').digest('base64')}'`);
  }
  const policy = `script-src 'self' ${[...hashes].join(' ')}`.trim();
  const meta = `<meta http-equiv="Content-Security-Policy" ${MARK} content="${policy}"/>`;
  // Straight after the charset, so it's in force before the first script.
  const at = html.search(/<meta charSet="utf-8"\/?>/i);
  if (at < 0) {
    // A bare file such as the search-console verification page: nothing to pin.
    if (!hashes.size) continue;
    throw new Error(`csp-hashes: no charset meta in ${path.relative(OUT, file)}`);
  }
  const end = html.indexOf('>', at) + 1;
  html = html.slice(0, end) + meta + html.slice(end);
  await writeFile(file, html);
  files++;
  scripts += hashes.size;
}
console.log(`csp-hashes: ${files} pages, ${scripts} inline scripts pinned`);
