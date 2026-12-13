#!/usr/bin/env node
/**
 * Refreshes components/about/github-stats.json, the numbers and contribution
 * calendar behind the About page's GitHub section.
 *
 *   npm run github-stats              refresh everything (set GITHUB_TOKEN or
 *                                     GH_TOKEN, e.g. GH_TOKEN=$(gh auth token),
 *                                     for the pull request and issue counts)
 *   node scripts/github-stats.mjs --on-deploy
 *                                     the prebuild step: runs on Vercel only,
 *                                     so local builds leave the file alone
 *
 * Sources: the public contribution calendar (github-contributions-api, the same
 * numbers as the profile, private contributions included), the GitHub REST API
 * for the profile, repositories and stars, the profile README's view counter,
 * and, with a token, search counts of pull requests and issues per year.
 * Anything that can't be fetched keeps its value from the last snapshot, and
 * the script never fails the build.
 */
import { readFile, writeFile } from 'node:fs/promises';

const LOGIN = 'ruchira-edirisinghe';
const OUT = new URL('../components/about/github-stats.json', import.meta.url);
const args = process.argv.slice(2);
const onVercel = Boolean(process.env.VERCEL);
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';

if (args.includes('--on-deploy') && !onVercel) {
  console.log('github-stats: skipped (only refreshed on Vercel builds; run `npm run github-stats` to refresh by hand)');
  process.exit(0);
}

async function get(url, { text = false, auth = false } = {}) {
  const headers = { 'User-Agent': 'ruchira-portfolio-github-stats', Accept: text ? '*/*' : 'application/vnd.github+json' };
  if (auth && token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(12000) });
  if (!res.ok) throw new Error(`${res.status} from ${new URL(url).host}`);
  return text ? res.text() : res.json();
}
const api = (path) => get(`https://api.github.com/${path}`, { auth: true });

/** Runs one fetch; on failure says so and returns undefined (the old value stays). */
async function attempt(label, fn) {
  try { return await fn(); } catch (e) {
    console.warn(`github-stats: kept the last ${label} (${e.message})`);
    return undefined;
  }
}

async function allRepos() {
  const out = [];
  for (let page = 1; page < 20; page++) {
    const batch = await api(`users/${LOGIN}/repos?per_page=100&type=owner&page=${page}`);
    out.push(...batch);
    if (batch.length < 100) break;
  }
  return out;
}

/** The view counter in the profile README. Reading it also counts as a view. */
async function profileViews() {
  const svg = await get(`https://komarev.com/ghpvc/?username=${LOGIN}`, { text: true });
  const hit = [...svg.matchAll(/>\s*([\d,]+)\s*<\/text>/g)].pop();
  if (!hit) throw new Error('no count in the badge');
  return Number(hit[1].replace(/,/g, ''));
}

const searchCount = (q) => api(`search/issues?per_page=1&q=${encodeURIComponent(`author:${LOGIN} ${q}`)}`).then((r) => r.total_count);

const old = JSON.parse(await readFile(OUT, 'utf8').catch(() => '{}'));
const today = new Date().toISOString().slice(0, 10);

const user = await attempt('profile', () => api(`users/${LOGIN}`));
const repos = await attempt('repositories', allRepos);
const cal = await attempt('contribution calendar', () => get(`https://github-contributions-api.jogruber.de/v4/${LOGIN}?y=all`));
const views = onVercel || args.includes('--views') || !old.totals?.views ? await attempt('profile views', profileViews) : undefined;

const since = (user?.created_at ?? old.since ?? `${today.slice(0, 4)}-01-01`).slice(0, 10);
const first = Number(since.slice(0, 4));
const last = Number(today.slice(0, 4));

const years = {};
for (let y = first; y <= last; y++) {
  const prev = old.years?.[y] ?? {};
  const entry = { total: prev.total ?? 0, prs: prev.prs ?? 0, issues: prev.issues ?? 0, repos: prev.repos ?? 0, start: `${y}-01-01`, days: prev.days ?? [] };

  if (cal?.contributions) {
    const days = cal.contributions.filter((d) => d.date.startsWith(`${y}-`) && d.date <= today).sort((a, b) => (a.date < b.date ? -1 : 1));
    entry.days = days.map((d) => d.count);
    entry.start = days[0]?.date ?? entry.start;
    entry.total = cal.total?.[y] ?? entry.days.reduce((a, b) => a + b, 0);
  }
  if (repos) entry.repos = repos.filter((r) => r.created_at.startsWith(`${y}-`)).length;
  // Past years don't change, so without a token they keep their snapshot counts.
  if (token) {
    const range = `created:${y}-01-01..${y}-12-31`;
    const prs = await attempt(`${y} pull requests`, () => searchCount(`type:pr ${range}`));
    const issues = await attempt(`${y} issues`, () => searchCount(`type:issue ${range}`));
    if (prs !== undefined) entry.prs = prs;
    if (issues !== undefined) entry.issues = issues;
  }
  years[y] = entry;
}

const sum = (k) => Object.values(years).reduce((a, e) => a + e[k], 0);
const data = {
  login: LOGIN,
  since,
  updated: today,
  totals: {
    contributions: sum('total'),
    repos: user?.public_repos ?? old.totals?.repos ?? 0,
    stars: repos ? repos.filter((r) => !r.fork).reduce((a, r) => a + r.stargazers_count, 0) : old.totals?.stars ?? 0,
    prs: sum('prs'),
    issues: sum('issues'),
    views: views ?? old.totals?.views ?? 0,
    followers: user?.followers ?? old.totals?.followers ?? 0,
  },
  years,
};

// One line per calendar, so the file stays readable and diffs stay small.
const json = JSON.stringify(data, null, 2).replace(/\[\s+([\d,\s]+?)\s+\]/g, (_, nums) => `[${nums.split(/[\s,]+/).filter(Boolean).join(',')}]`) + '\n';
const before = JSON.stringify({ ...old, updated: undefined });
const after = JSON.stringify({ ...data, updated: undefined });
if (before === after) {
  console.log('github-stats: no change');
} else {
  await writeFile(OUT, json);
  const t = data.totals;
  console.log(`github-stats: ${t.contributions} contributions, ${t.repos} repos, ${t.stars} stars, ${t.prs} PRs, ${t.issues} issues, ${t.views} views`);
}
