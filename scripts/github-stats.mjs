#!/usr/bin/env node
/**
 * Refreshes components/about/github-stats.json, the numbers and contribution
 * calendar behind the About page's GitHub section.
 *
 * The data is the same as my GitHub profile README's stat cards: the profile
 * repo's hourly workflow (ruchira-edirisinghe/ruchira-edirisinghe,
 * .github/scripts/stat_cards.py) reads it with my token, private repos
 * included, and publishes it as stats.json on its `output` branch. This script
 * only copies that file in, so no token is needed here.
 *
 *   npm run github-stats                 refresh from the profile repo
 *   node scripts/github-stats.mjs --from <file>
 *                                        use a local stats.json instead
 *   node scripts/github-stats.mjs --on-deploy
 *                                        the prebuild step: runs on Vercel only,
 *                                        so local builds leave the file alone
 *
 * If the file can't be fetched or doesn't look right, the last snapshot stays
 * and the build carries on.
 */
import { readFile, writeFile } from 'node:fs/promises';

const SOURCE = 'https://raw.githubusercontent.com/ruchira-edirisinghe/ruchira-edirisinghe/output/stats.json';
const OUT = new URL('../components/about/github-stats.json', import.meta.url);
const args = process.argv.slice(2);

if (args.includes('--on-deploy') && !process.env.VERCEL) {
  console.log('github-stats: skipped (only refreshed on Vercel builds; run `npm run github-stats` to refresh by hand)');
  process.exit(0);
}

async function load() {
  const i = args.indexOf('--from');
  if (i >= 0) return JSON.parse(await readFile(args[i + 1], 'utf8'));
  const res = await fetch(SOURCE, { headers: { 'User-Agent': 'portfolio-github-stats' }, signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`${res.status} from raw.githubusercontent.com`);
  return res.json();
}

const num = (v) => (Number.isFinite(v) && v >= 0 ? Math.round(v) : null);
const day = (v) => (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null);

/** Keeps only the fields the page uses, and refuses anything malformed. */
function clean(src) {
  const t = src?.totals ?? {};
  const totals = {};
  for (const k of ['contributions', 'repos', 'stars', 'prs', 'issues', 'views', 'followers', 'contributed']) {
    totals[k] = num(t[k]);
    if (totals[k] === null && k !== 'views') throw new Error(`totals.${k} is missing`);
  }
  const years = {};
  for (const [y, e] of Object.entries(src.years ?? {})) {
    if (!/^\d{4}$/.test(y) || !Array.isArray(e.days) || !day(e.start)) throw new Error(`year ${y} is malformed`);
    years[y] = {
      total: num(e.total) ?? 0, prs: num(e.prs) ?? 0, issues: num(e.issues) ?? 0, repos: num(e.repos) ?? 0,
      start: e.start, days: e.days.map((c) => num(c) ?? 0),
    };
  }
  if (!Object.keys(years).length) throw new Error('no years');
  if (!day(src.since) || !day(src.updated) || typeof src.login !== 'string') throw new Error('header fields are malformed');
  return { login: src.login, since: src.since, updated: src.updated, totals, years };
}

const old = JSON.parse(await readFile(OUT, 'utf8').catch(() => '{}'));
let data;
try {
  data = clean(await load());
  if (data.totals.views === null) data.totals.views = old.totals?.views ?? 0;
} catch (e) {
  console.warn(`github-stats: kept the last snapshot (${e.message})`);
  process.exit(0);
}

// One line per calendar, so the file stays readable and diffs stay small.
const json = JSON.stringify(data, null, 2).replace(/\[\s+([\d,\s]+?)\s+\]/g, (_, nums) => `[${nums.split(/[\s,]+/).filter(Boolean).join(',')}]`) + '\n';
if (JSON.stringify(old) === JSON.stringify(data)) {
  console.log('github-stats: no change');
} else {
  await writeFile(OUT, json);
  const t = data.totals;
  console.log(`github-stats: ${t.contributions} contributions, ${t.repos} repos, ${t.stars} stars, ${t.prs} PRs, ${t.issues} issues, ${t.views} views`);
}
