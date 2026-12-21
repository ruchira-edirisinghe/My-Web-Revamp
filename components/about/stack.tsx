/* The About page's tech stack (components/about/AboutStack.tsx): six groups,
   game development first. Taken from what my repositories are actually built
   with, and from the toolbox on my GitHub profile.

   Each tool shows its own logo, in its own colours, from
   public/Images/about/stack/ (`logo` is the file name there). A tool with no
   logo of its own (`logo` left out) shows its initials instead.

   `c` is the group's colour, taken from the page's own accents (the same
   cyan, violet, green, gold, pink and blue as the story, the crafts and the
   GitHub stats), and `short` is the word on the group's first tile in the
   comb.

   Keep each group to ten tools at most: with the group's own tile, that's
   eleven tiles, which fills three rows of the comb on a wide card. */

export interface StackTool { name: string; logo?: string }
export interface StackGroup { key: string; name: string; short: string; c: string; tools: StackTool[] }

export const STACK: StackGroup[] = [
  {
    key: 'games', name: 'Game development', short: 'Games', c: '#ffc94d',
    tools: [
      { name: 'Unity', logo: 'unity.svg' },
      { name: 'Unreal Engine', logo: 'unreal-engine.svg' },
      { name: 'C#', logo: 'csharp.svg' },
      { name: 'C++', logo: 'cplusplus.svg' },
      { name: 'HLSL', logo: 'microsoft.svg' },
      { name: 'WebGL', logo: 'webgl.svg' },
      { name: 'WebAssembly', logo: 'webassembly.svg' },
      { name: 'Three.js', logo: 'threejs.svg' },
      { name: 'SignalR', logo: 'signalr.webp' },
      { name: 'Wolfram Language', logo: 'wolfram-language.svg' },
    ],
  },
  {
    key: 'web', name: 'Web & front end', short: 'Web', c: '#5ce0ff',
    tools: [
      { name: 'TypeScript', logo: 'typescript.svg' },
      { name: 'JavaScript', logo: 'javascript.svg' },
      { name: 'React', logo: 'react.svg' },
      { name: 'Next.js', logo: 'nextjs.svg' },
      { name: 'Tailwind CSS', logo: 'tailwindcss.svg' },
      { name: 'shadcn/ui', logo: 'shadcn-ui.svg' },
      { name: 'GSAP', logo: 'gsap.svg' },
      { name: 'Motion', logo: 'motion.svg' },
      { name: 'HTML5', logo: 'html5.svg' },
      { name: 'CSS', logo: 'css.svg' },
    ],
  },
  {
    key: 'apps', name: 'Apps & back end', short: 'Apps', c: '#ff7ab6',
    tools: [
      { name: 'Node.js', logo: 'nodejs.svg' },
      { name: 'Bun', logo: 'bun.svg' },
      { name: 'Python', logo: 'python.svg' },
      { name: 'Rust', logo: 'rust.svg' },
      { name: 'Kotlin', logo: 'kotlin.svg' },
      { name: 'Jetpack Compose', logo: 'jetpack-compose.svg' },
      { name: 'Android', logo: 'android.svg' },
      { name: 'Express', logo: 'express.svg' },
      { name: 'Fastify', logo: 'fastify.svg' },
      { name: 'TanStack Query', logo: 'tanstack.svg' },
    ],
  },
  {
    key: 'ops', name: 'Data & DevOps', short: 'DevOps', c: '#60a5fa',
    tools: [
      { name: 'PostgreSQL', logo: 'postgresql.svg' },
      { name: 'Drizzle ORM', logo: 'drizzle.svg' },
      { name: 'Redis', logo: 'redis.svg' },
      { name: 'Docker', logo: 'docker.svg' },
      { name: 'Nginx', logo: 'nginx.svg' },
      { name: 'Git', logo: 'git.svg' },
      { name: 'Vercel', logo: 'vercel.svg' },
      { name: 'Netlify', logo: 'netlify.svg' },
      { name: 'Cloudflare', logo: 'cloudflare.svg' },
      { name: 'Dokploy', logo: 'dokploy.svg' },
    ],
  },
  {
    key: 'design', name: 'Design & 3D', short: 'Design', c: '#bc6fff',
    tools: [
      { name: 'Figma', logo: 'figma.svg' },
      { name: 'Sketch', logo: 'sketch.svg' },
      { name: 'Photoshop', logo: 'photoshop.svg' },
      { name: 'Illustrator', logo: 'illustrator.svg' },
      { name: 'Midjourney', logo: 'midjourney.svg' },
      { name: 'Blender', logo: 'blender.svg' },
      { name: 'Tripo AI', logo: 'tripo-ai.webp' },
      { name: 'Meshy AI', logo: 'meshy-ai.webp' },
      { name: 'OBS Studio', logo: 'obs-studio.svg' },
      { name: 'Lucide', logo: 'lucide.svg' },
    ],
  },
  {
    key: 'ai', name: 'AI & workflow', short: 'AI', c: '#6dff8a',
    tools: [
      { name: 'Claude', logo: 'claude.svg' },
      { name: 'ChatGPT', logo: 'chatgpt.svg' },
      { name: 'Gemini', logo: 'gemini.svg' },
      { name: 'Cursor', logo: 'cursor.svg' },
      { name: 'Higgsfield', logo: 'higgsfield.webp' },
      { name: 'MCP', logo: 'mcp.svg' },
      { name: 'Vite', logo: 'vite.svg' },
      { name: 'Vitest', logo: 'vitest.svg' },
      { name: 'Playwright', logo: 'playwright.svg' },
      { name: 'Remotion', logo: 'remotion.svg' },
    ],
  },
];
