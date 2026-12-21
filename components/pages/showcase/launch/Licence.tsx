import { siApache, siCreativecommons, siGplv3, siOpensourceinitiative, type SimpleIcon } from 'simple-icons';

/*
 * Licence marks: the real logo for a project's licence, from Simple Icons.
 * GPL gets the GPLv3 mark, Apache the Apache feather, CC BY the Creative
 * Commons mark. MIT and BSD have no logo of their own, so they get the Open
 * Source Initiative's "approved licence" keyhole, which certifies them.
 */
// The last field is the mark's own bounds inside the 24×24 icon box, so it can be drawn without the empty space.
const LICENCES: [RegExp, SimpleIcon, string, string][] = [
  [/\bgpl/i, siGplv3, 'GNU General Public License', '0 7.18 24 9.65'],
  [/apache/i, siApache, 'Apache License', '5.21 0 13.59 24'],
  [/\bcc[ -]by\b|creative commons/i, siCreativecommons, 'Creative Commons', '0 0 24 24'],
  [/\bmit\b|\bbsd\b/i, siOpensourceinitiative, 'OSI-approved open source licence', '0 0.45 24 23.11'],
];

/** The licence a piece of text names, if any. */
export const licenceOf = (text: string) => LICENCES.find(([re]) => re.test(text)) ?? null;

/**
 * The licence's logo, drawn in white. `tight` crops it to the mark itself (as
 * wide or tall as the mark is), for when it stands in for a figure.
 */
export function LicenceLogo({ text, tight = false }: { text: string; tight?: boolean }) {
  const l = licenceOf(text);
  if (!l) return null;
  const [, icon, name, box] = l;
  const [, , w, h] = box.split(' ').map(Number);
  return (
    <svg className={`lx-lic-logo${tight ? ' tight' : ''}`} viewBox={tight ? box : '0 0 24 24'} role="img" aria-label={name}
      style={tight ? { aspectRatio: `${w} / ${h}` } : undefined}>
      <path d={icon.path} />
    </svg>
  );
}
