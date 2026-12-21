import { siApache, siCreativecommons, siGplv3, siOpensourceinitiative, type SimpleIcon } from 'simple-icons';

/*
 * Licence marks: the real logo for a project's licence, from Simple Icons.
 * GPL gets the GPLv3 mark, Apache the Apache feather, CC BY the Creative
 * Commons mark. MIT and BSD have no logo of their own, so they get the Open
 * Source Initiative's "approved licence" keyhole, which certifies them.
 */
const LICENCES: [RegExp, SimpleIcon, string][] = [
  [/\bgpl/i, siGplv3, 'GNU General Public License'],
  [/apache/i, siApache, 'Apache License'],
  [/\bcc[ -]by\b|creative commons/i, siCreativecommons, 'Creative Commons'],
  [/\bmit\b|\bbsd\b/i, siOpensourceinitiative, 'OSI-approved open source licence'],
];

/** The licence a piece of text names, if any. */
export const licenceOf = (text: string) => LICENCES.find(([re]) => re.test(text)) ?? null;

/** The licence's logo in its own colour. */
export function LicenceLogo({ text }: { text: string }) {
  const l = licenceOf(text);
  if (!l) return null;
  const [, icon, name] = l;
  return (
    <svg className="lx-lic-logo" viewBox="0 0 24 24" role="img" aria-label={name} style={{ fill: `#${icon.hex}` }}>
      <path d={icon.path} />
    </svg>
  );
}
