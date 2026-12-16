/* The About page's tech stack (components/about/AboutStack.tsx): five groups,
   game development first. Taken from what my repositories are actually built
   with, and from the toolbox on my GitHub profile.

   Each tool shows its own logo, in its own colours, from
   public/Images/about/stack/ (`logo` is the file name there). A tool with no
   logo of its own (`logo` left out) shows its initials instead.

   `c` is the group's colour, taken from the page's own accents (the same
   cyan, violet, green, gold and pink as the story and the crafts), and
   `short` is the word on the group's first tile in the comb. */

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
      { name: 'Blender', logo: 'blender.svg' },
      { name: 'Wolfram Language', logo: 'wolfram-language.svg' },
      { name: 'WebGL', logo: 'webgl.svg' },
      { name: 'HLSL' },
      { name: 'SignalR', logo: 'signalr.webp' },
      { name: 'Tripo AI', logo: 'tripo-ai.webp' },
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
      { name: 'Three.js', logo: 'threejs.svg' },
      { name: 'HTML5', logo: 'html5.svg' },
      { name: 'CSS', logo: 'css.svg' },
      { name: 'Vite', logo: 'vite.svg' },
    ],
  },
  {
    key: 'apps', name: 'Apps & back end', short: 'Apps', c: '#ff7ab6',
    tools: [
      { name: 'Node.js', logo: 'nodejs.svg' },
      { name: 'Python', logo: 'python.svg' },
      { name: 'Rust', logo: 'rust.svg' },
      { name: 'Kotlin', logo: 'kotlin.svg' },
      { name: 'Jetpack Compose', logo: 'jetpack-compose.svg' },
      { name: 'PostgreSQL', logo: 'postgresql.svg' },
      { name: 'Redis', logo: 'redis.svg' },
      { name: 'Docker', logo: 'docker.svg' },
    ],
  },
  {
    key: 'design', name: 'Design & 3D', short: 'Design', c: '#bc6fff',
    tools: [
      { name: 'Figma', logo: 'figma.svg' },
      { name: 'Photoshop', logo: 'photoshop.svg' },
      { name: 'Illustrator', logo: 'illustrator.svg' },
      { name: 'After Effects', logo: 'after-effects.svg' },
      { name: 'Midjourney', logo: 'midjourney.svg' },
      { name: 'Behance', logo: 'behance.svg' },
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
      { name: 'Git', logo: 'git.svg' },
      { name: 'Vercel', logo: 'vercel.svg' },
      { name: 'Cloudflare', logo: 'cloudflare.svg' },
      { name: 'Dokploy', logo: 'dokploy.svg' },
    ],
  },
];
