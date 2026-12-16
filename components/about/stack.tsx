import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Code2, Gamepad2, Palette, Server, Sparkles } from 'lucide-react';
import {
  type SimpleIcon,
  siBehance, siBlender, siClickup, siCloudflare, siCplusplus, siCss, siDocker, siFramer, siGit, siGithub, siGithubcopilot,
  siHtml5, siJavascript, siJetpackcompose, siKotlin, siNextdotjs, siNodedotjs, siPostgresql, siPython, siReact, siRedis, siRust,
  siTailwindcss, siThreedotjs, siTypescript, siUnity, siUnrealengine, siVercel, siVite, siWebgl, siWolframlanguage,
} from 'simple-icons';
import { ICONS } from '@/components/about/data';
import { onDark } from '@/components/pages/showcase/TechLogo';

/* The About page's tech stack (components/about/AboutStack.tsx): five groups,
   game development first and biggest. Taken from what my repositories are
   actually built with, and from the toolbox on my GitHub profile.

   A tool's logo is the hand-drawn one in data.tsx when there is one, else its
   Simple Icons mark, else a line glyph for its kind (`kind`). */

export type Kind = 'shader' | 'cube' | 'network' | 'deploy' | 'spark';
export interface StackTool { name: string; si?: SimpleIcon; kind?: Kind }
export interface StackGroup {
  key: string; name: string; blurb: string; c: string; icon: LucideIcon; feature?: boolean; tools: StackTool[];
  /** The feature box's facts strip. */
  facts?: { v: string; l: string }[];
}

export const STACK: StackGroup[] = [
  {
    key: 'games', name: 'Game Development', c: '#ff8a3d', icon: Gamepad2, feature: true,
    facts: [
      { v: '16', l: 'Unity games on GitHub' },
      { v: 'Unity 6 · URP', l: 'Engine and pipeline' },
      { v: 'Web · Android · PC', l: 'Where they ship' },
    ],
    blurb: 'Unity 6 games for the web and phones, from racers and slots to crash games and 3D arcade titles, modelled in Blender, with Unreal Engine and Wolfram Language in the kit too.',
    tools: [
      { name: 'Unity', si: siUnity },
      { name: 'Unreal Engine', si: siUnrealengine },
      { name: 'C#' },
      { name: 'C++', si: siCplusplus },
      { name: 'Blender', si: siBlender },
      { name: 'Wolfram Language', si: siWolframlanguage },
      { name: 'WebGL', si: siWebgl },
      { name: 'HLSL Shaders', kind: 'shader' },
      { name: 'SignalR', kind: 'network' },
      { name: 'Tripo AI', kind: 'cube' },
    ],
  },
  {
    key: 'web', name: 'Web & Front End', c: '#5ce0ff', icon: Code2,
    blurb: 'Fast, animated interfaces, from portfolios to game hubs.',
    tools: [
      { name: 'TypeScript', si: siTypescript },
      { name: 'JavaScript', si: siJavascript },
      { name: 'React', si: siReact },
      { name: 'Next.js', si: siNextdotjs },
      { name: 'Tailwind CSS', si: siTailwindcss },
      { name: 'Three.js', si: siThreedotjs },
      { name: 'HTML5', si: siHtml5 },
      { name: 'CSS', si: siCss },
      { name: 'Vite', si: siVite },
    ],
  },
  {
    key: 'apps', name: 'Apps & Back End', c: '#8b9cff', icon: Server,
    blurb: 'Android apps, desktop tools and the servers behind them.',
    tools: [
      { name: 'Node.js', si: siNodedotjs },
      { name: 'Python', si: siPython },
      { name: 'Rust', si: siRust },
      { name: 'Kotlin', si: siKotlin },
      { name: 'Jetpack Compose', si: siJetpackcompose },
      { name: 'PostgreSQL', si: siPostgresql },
      { name: 'Redis', si: siRedis },
      { name: 'Docker', si: siDocker },
    ],
  },
  {
    key: 'design', name: 'Design & 3D', c: '#bc6fff', icon: Palette,
    blurb: 'From research and wireframes to motion and 3D.',
    tools: [
      { name: 'Figma' },
      { name: 'Framer', si: siFramer },
      { name: 'Spline' },
      { name: 'Photoshop' },
      { name: 'Illustrator' },
      { name: 'After Effects' },
      { name: 'Midjourney' },
      { name: 'Behance', si: siBehance },
    ],
  },
  {
    key: 'ai', name: 'AI & Workflow', c: '#6dff8a', icon: Sparkles,
    blurb: 'The co-pilots I plan and write with, and how the work ships.',
    tools: [
      { name: 'Claude' },
      { name: 'ChatGPT' },
      { name: 'Gemini' },
      { name: 'GitHub Copilot', si: siGithubcopilot },
      { name: 'Cursor' },
      { name: 'Higgsfield' },
      { name: 'Git', si: siGit },
      { name: 'GitHub', si: siGithub },
      { name: 'ClickUp', si: siClickup },
      { name: 'Vercel', si: siVercel },
      { name: 'Cloudflare', si: siCloudflare },
      { name: 'Dokploy', kind: 'deploy' },
    ],
  },
];

const GLYPHS: Record<Kind, ReactNode> = {
  shader: <><circle cx="12" cy="12" r="8" /><path d="M12 4a8 8 0 0 1 0 16" fill="currentColor" fillOpacity=".35" /><path d="M8.5 9.5c1.2-1.3 3-1.6 4.4-.8" /></>,
  cube: <><path d="M12 3.5 19.5 8v8L12 20.5 4.5 16V8Z" /><path d="M4.5 8 12 12.5 19.5 8M12 12.5v8" /></>,
  network: <><circle cx="6" cy="7" r="2.2" /><circle cx="18" cy="7" r="2.2" /><circle cx="12" cy="17.5" r="2.2" /><path d="M8 8.2 10.6 15.8M16 8.2l-2.6 7.6M8.2 7h7.6" /></>,
  deploy: <><rect x="3.5" y="4" width="17" height="6" rx="1.5" /><rect x="3.5" y="14" width="17" height="6" rx="1.5" /><path d="M7 7h.01M7 17h.01M11 7h6M11 17h6" /></>,
  spark: <path d="M12 3.5 14 10l6.5 2-6.5 2-2 6.5-2-6.5-6.5-2 6.5-2Z" />,
};

export function StackLogo({ tool }: { tool: StackTool }) {
  const drawn = ICONS[tool.name];
  if (drawn) return <>{drawn}</>;
  if (tool.si) {
    return <svg viewBox="0 0 24 24" aria-hidden="true" style={{ fill: onDark(tool.si.hex) }}><path d={tool.si.path} /></svg>;
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {GLYPHS[tool.kind ?? 'spark']}
    </svg>
  );
}
