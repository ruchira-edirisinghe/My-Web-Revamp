import type { ReactNode } from 'react';
import {
  siBlender, siDotnet, siUnity, siWebgl,
  type SimpleIcon,
  siAndroid, siBetterauth, siCaddy, siCloudflareworkers, siCss, siDependabot, siDjango, siDocker, siDrizzle, siEsbuild, siExpress, siFigma, siFirebase,
  siFramer, siGit, siGithub, siGithubactions, siHtml5, siJavascript, siJetpackcompose, siJunit5,
  siKotlin, siMaterialdesign, siNextdotjs, siNodedotjs, siNumpy, siObsstudio, siOpenapiinitiative, siPandas,
  siPostgresql, siPwa, siPython, siReact, siScikitlearn, siSqlite, siSvg, siTailwindcss, siThreedotjs, siTypescript,
  siVercel, siVite, siVitest, siZod,
  siBiome, siCmake, siCreativecommons, siDiscord, siGooglegemini, siGoogleplay, siGradle, siJson, siKick, siMacos, siNetlify, siNpm,
  siOpenjdk, siOpenstreetmap, siRust, siTailscale, siTauri, siTiktok, siTwitch,
} from 'simple-icons';

/** Marks Simple Icons has since dropped, from its 7.x set (CC0). */
const LEGACY: Record<string, SimpleIcon> = Object.fromEntries(([
  ['heroku', 'Heroku', '430098', 'M20.61 0H3.39C2.189 0 1.23.96 1.23 2.16v19.681c0 1.198.959 2.159 2.16 2.159h17.22c1.2 0 2.159-.961 2.159-2.159V2.16C22.769.96 21.811 0 20.61 0zm.96 21.841c0 .539-.421.96-.96.96H3.39c-.54 0-.96-.421-.96-.96V2.16c0-.54.42-.961.96-.961h17.22c.539 0 .96.421.96.961v19.681zM6.63 20.399L9.33 18l-2.7-2.4v4.799zm9.72-9.719c-.479-.48-1.379-1.08-2.879-1.08-1.621 0-3.301.421-4.5.84V3.6h-2.4v10.38l1.68-.78s2.76-1.26 5.16-1.26c1.2 0 1.5.66 1.5 1.26v7.2h2.4v-7.2c.059-.179.059-1.501-.961-2.52zM13.17 7.5h2.4c1.08-1.26 1.62-2.521 1.8-3.9h-2.399c-.241 1.379-.841 2.64-1.801 3.9z'],
  ['windows', 'Windows', '0078D6', 'M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801'],
  ['oracle', 'Oracle', 'F80000', 'M16.412 4.412h-8.82a7.588 7.588 0 0 0-.008 15.176h8.828a7.588 7.588 0 0 0 0-15.176zm-.193 12.502H7.786a4.915 4.915 0 0 1 0-9.828h8.433a4.914 4.914 0 1 1 0 9.828z'],
  ['powershell', 'PowerShell', '5391FE', 'M23.181 2.974c.568 0 .923.463.792 1.035l-3.659 15.982c-.13.572-.697 1.035-1.265 1.035H.819c-.568 0-.923-.463-.792-1.035L3.686 4.009c.13-.572.697-1.035 1.265-1.035zm-8.375 9.369c.304-.235.305-.701.001-.938L8.766 6.669c-.304-.235-.755-.083-.817.297-.04.24.076.461.279.621l5.226 4.051-7.307 5.307c-.24.175-.362.453-.284.719.099.335.47.479.789.335l7.153-5.656zm-.585 5.418c.392 0 .698.289.71.658a.682.682 0 0 1-.71.706h-4.05a.682.682 0 0 1-.709-.706c.012-.369.318-.658.71-.658z'],
] as const).map(([slug, title, hex, path]) => [slug, { slug, title, hex, path } as SimpleIcon]));

/**
 * Logos with no Simple Icons mark (or none at all in vector form), drawn from
 * image files: the tools' own app icons and logos, in /Images/tech/ unless the
 * About page already has them.
 */
const IMAGES: [RegExp, string][] = [
  [/a\.r\.g\.u\.s/i, '/Images/tech/argus.png'],
  [/higgsfield/i, '/Images/about/stack/higgsfield.webp'],
  [/meshy/i, '/Images/about/stack/meshy-ai.webp'],
  [/mixamo/i, '/Images/tech/mixamo.png'],
  [/voicestudio/i, '/Images/tech/voicestudio.webp'],
  [/harfbuzz/i, '/Images/tech/harfbuzz.svg'],
  [/inno setup/i, '/Images/tech/inno-setup.png'],
  [/lenis/i, '/Images/tech/lenis.png'],
  [/lightgbm/i, '/Images/tech/lightgbm.svg'],
  [/xgboost/i, '/Images/tech/xgboost.png'],
  [/joblib/i, '/Images/tech/joblib.svg'],
  [/gitleaks/i, '/Images/tech/gitleaks.png'],
  [/robolectric/i, '/Images/tech/robolectric.svg'],
  [/gtadb/i, '/Images/tech/gtadb.webp'],
  // Zendr's own additions, and the parts it keeps from Herdr, the app it's built on.
  [/^(layouts|settings pages)$/i, '/Images/tech/zendr.webp'],
  [/^(mod system|gpu-rendered ui)$/i, '/Images/tech/herdr.webp'],
];

/**
 * Logos for the tech-stack chips on the project pages. Chip text is free-form
 * ("Express 5", "Django REST Framework", "Vitest · Supertest"), so each brand
 * is matched by pattern, first rule wins. Brand marks come from Simple Icons
 * (CC0); anything without one gets a generic line icon for its kind of tool,
 * so every chip carries an icon and the row stays even.
 */
const BRANDS: [RegExp, SimpleIcon][] = [
  // Techniques get the logo of what they're built with: the Unity games' fairness and
  // random draws are plain C# (.NET), their AI, shaders and sound are Unity.
  [/hmac|sha-256|mulberry32 prng/i, siDotnet],
  [/unity|ui toolkit|\bugui\b|input system|hlsl|alpha-beta|monte carlo|audio synthesis/i, siUnity],
  [/blender/i, siBlender],
  [/^c#$|\.net|signalr/i, siDotnet],
  [/webgl/i, siWebgl],
  [/vitest/i, siVitest],
  [/^vite\b/i, siVite],
  [/next\.js/i, siNextdotjs],
  [/react/i, siReact],
  [/\bnode\b|single executable|^ws\b/i, siNodedotjs],
  [/express/i, siExpress],
  [/postgres|pg-boss|sql migrations/i, siPostgresql],
  [/drizzle/i, siDrizzle],
  [/typescript/i, siTypescript],
  [/javascript/i, siJavascript],
  [/^css\b/i, siCss],
  [/\bzod\b/i, siZod],
  [/figma/i, siFigma],
  [/framer/i, siFramer],
  [/github actions|automated checks/i, siGithubactions],
  [/github (pages|packages|releases)|codeql|attestation/i, siGithub],
  [/^git$/i, siGit],
  [/ghcr|docker/i, siDocker],
  [/caddy/i, siCaddy],
  [/django|cors headers/i, siDjango],
  [/numpy/i, siNumpy],
  [/pandas/i, siPandas],
  [/scikit/i, siScikitlearn],
  [/python/i, siPython],
  [/sqlite/i, siSqlite],
  [/openapi/i, siOpenapiinitiative],
  [/kotlin|^coroutines$/i, siKotlin],
  [/^java$/i, siOpenjdk],
  [/gradle/i, siGradle],
  [/cmake/i, siCmake],
  [/fused location/i, siGoogleplay],
  [/gemini/i, siGooglegemini],
  [/jetpack/i, siJetpackcompose],
  [/material/i, siMaterialdesign],
  [/junit/i, siJunit5],
  // Android platform features (the keyboard service, widgets, alarms, speech...).
  [/android|\br8\b|workmanager|alarmmanager|viewmodel|inputmethodservice|custom key view|autofill|haptics|foreground service|full-screen intent|notification|widget|size-dependent|speech|text-to-speech|aes-256|push alerts/i, siAndroid],
  [/\bpwa\b/i, siPwa],
  [/three\.js|instancedmesh|unrealbloom/i, siThreedotjs],
  [/firebase/i, siFirebase],
  [/html5|canvas|webaudio/i, siHtml5],
  [/^mulberry32$|a\* routing/i, siJavascript],
  [/^svg$/i, siSvg],
  [/better-auth/i, siBetterauth],
  [/tailwind/i, siTailwindcss],
  [/vercel/i, siVercel],
  [/esbuild/i, siEsbuild],
  [/\bobs\b/i, siObsstudio],
  [/dependabot/i, siDependabot],
  [/biome/i, siBiome],
  [/netlify|deploy previews/i, siNetlify],
  [/\bnpm\b/i, siNpm],
  [/openstreetmap|\bosm\b|openrailwaymap/i, siOpenstreetmap],
  [/open gta 6 map/i, siCreativecommons],
  [/\bjson\b/i, siJson],
  [/^tld$/i, siPython],
  [/^rust$/i, siRust],
  [/tauri/i, siTauri],
  [/cloudflare/i, siCloudflareworkers],
  [/tailscale/i, siTailscale],
  [/twitch/i, siTwitch],
  [/\bkick\b/i, siKick],
  [/discord/i, siDiscord],
  [/tiktok/i, siTiktok],
  [/macos/i, siMacos],
  [/prerendered/i, siVite],
  [/heroku/i, LEGACY.heroku],
  [/^windows|conpty/i, LEGACY.windows],
  [/oracle/i, LEGACY.oracle],
  [/powershell/i, LEGACY.powershell],
];

const GENERIC: [RegExp, ReactNode][] = [
  // tests
  [/test|supertest/i, <><circle cx="10" cy="10" r="7" /><path d="m6.8 10.2 2.2 2.2 4.2-4.6" /></>],
  // security
  [/gitleaks|cors|crypto|oauth/i, <><path d="M10 2.5 16 5v4.6c0 3.7-2.5 6.6-6 7.9-3.5-1.3-6-4.2-6-7.9V5Z" /><path d="m7.4 10 1.8 1.8 3.5-3.6" /></>],
  // data and storage
  [/sql|migration|pg-boss|joblib|rtdb/i, <><ellipse cx="10" cy="5" rx="6" ry="2.5" /><path d="M4 5v10c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V5M4 10c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5" /></>],
  // machine learning
  [/gbm|xgboost|model/i, <><circle cx="5" cy="6" r="1.8" /><circle cx="5" cy="14" r="1.8" /><circle cx="15" cy="10" r="1.8" /><path d="M6.7 6.6 13.3 9.4M6.7 13.4l6.6-2.8" /></>],
  // audio
  [/audio/i, <><path d="M3 8v4h3l4 3.5v-11L6 8Z" /><path d="M13 7.2a4 4 0 0 1 0 5.6" /></>],
  // notifications / scheduling
  [/notification|alarm/i, <><path d="M5 14V9a5 5 0 0 1 10 0v5l1.5 1.5h-13Z" /><path d="M8.5 17.5h3" /></>],
  // motion / animation
  [/lenis|animation|requestanimationframe/i, <><path d="M2.5 13c2-6 4-6 6 0s4 6 6 0" /><path d="M15.5 6.5 17.5 5" /></>],
  // images
  [/pillow|image|texture/i, <><rect x="3" y="4" width="14" height="12" rx="2" /><circle cx="7.5" cy="8.5" r="1.3" /><path d="m3.5 14 4-3.5 3 2.5 2.5-2 3.5 3" /></>],
];
// Everything else: a package.
const PACKAGE = <><path d="M10 2.5 16.5 6v8L10 17.5 3.5 14V6Z" /><path d="M3.5 6 10 9.5 16.5 6M10 9.5v8" /></>;

/**
 * Brand colours too dark to read on the page (under ~3:1 against it) are
 * lifted toward white, keeping their hue; near-black marks become white.
 */
function onDark(hex: string): string {
  const n = parseInt(hex, 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  if (lum < 0.03) return '#ffffff';
  if (lum < 0.12) return `color-mix(in srgb, #${hex} 50%, #fff)`;
  return `#${hex}`;
}

/** On the white logo tiles, near-white brand colours are darkened instead. */
function onLight(hex: string): string {
  const n = parseInt(hex, 16);
  const lum = (0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255;
  return lum > 0.85 ? '#1b1e2e' : `#${hex}`;
}

const brandOf = (name: string): SimpleIcon | undefined => BRANDS.find(([re]) => re.test(name))?.[1];
const imageOf = (name: string): string | undefined => IMAGES.find(([re]) => re.test(name))?.[1];
/** A key for a tool's logo (its Simple Icons slug or image), or '' when it only gets a generic glyph. */
export const brandKey = (name: string): string => imageOf(name) ?? brandOf(name)?.slug ?? '';

/** The GitHub mark, for links to a repository. */
export function GithubMark() {
  return <svg className="gs-tech-logo" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d={siGithub.path} /></svg>;
}

/** A tool's logo. `tile` draws it for a white tile, in the brand's own colour. */
export default function TechLogo({ name, tile = false }: { name: string; tile?: boolean }) {
  const img = imageOf(name);
  if (img) return <img className="gs-tech-logo gs-tech-logo-img" src={img} alt="" width={64} height={64} loading="lazy" decoding="async" />;
  const brand = brandOf(name);
  if (brand) {
    return (
      <svg className="gs-tech-logo" viewBox="0 0 24 24" aria-hidden="true" style={{ fill: tile ? onLight(brand.hex) : onDark(brand.hex) }}>
        <path d={brand.path} />
      </svg>
    );
  }
  const glyph = GENERIC.find(([re]) => re.test(name))?.[1] ?? PACKAGE;
  return <svg className="gs-tech-logo gs-tech-logo-generic" viewBox="0 0 20 20" aria-hidden="true">{glyph}</svg>;
}
