#!/usr/bin/env node
/**
 * Writes out/_headers, Netlify's headers file, from the headers in vercel.json.
 *
 * The site is deployed to Vercel and Netlify. Vercel reads vercel.json, Netlify
 * ignores it, so without this the Netlify copy went out with no CSP, framing or
 * sniffing protection at all. Generating the file keeps a single list of
 * headers, so the two hosts can't drift apart. Runs after `next build`.
 */
import { readFile, writeFile, access } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const out = new URL('out/', root);
await access(out).catch(() => {
  console.error('netlify-headers: out/ is missing; run next build first');
  process.exit(1);
});

const { headers = [] } = JSON.parse(await readFile(new URL('vercel.json', root), 'utf8'));

/** vercel.json sources are path-to-regexp patterns; Netlify wants path globs. */
function toGlob(source) {
  if (source === '/(.*)') return '/*';
  const ext = source.match(/^\/\(\.\*\)\\\\?\.([a-z0-9]+)$/i);
  if (ext) return `/*.${ext[1]}`;
  const dir = source.match(/^((?:\/[\w-]+)+)\/\(\.\*\)$/);
  if (dir) return `${dir[1]}/*`;
  throw new Error(`netlify-headers: no Netlify path for "${source}"; add a rule in scripts/netlify-headers.mjs`);
}

const blocks = headers.map(({ source, headers: list }) =>
  [toGlob(source), ...list.map(({ key, value }) => `  ${key}: ${value}`)].join('\n'));

await writeFile(new URL('_headers', out), `# Generated from vercel.json by scripts/netlify-headers.mjs\n${blocks.join('\n\n')}\n`);
console.log(`netlify-headers: wrote out/_headers (${headers.length} rules)`);
