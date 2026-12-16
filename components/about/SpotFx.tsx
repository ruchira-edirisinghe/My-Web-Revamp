/* The glow inside an .ab-spot card. lib/scripts/about.ts moves the <i> under the
   pointer with `translate`, so a move restyles this one leaf and nothing else;
   the card's own subtree (a whole contribution calendar, in one case) is never
   touched. Styles: styles/about/about-v2.css (.ab-spot-fx). */
export default function SpotFx() {
  return <span className="ab-spot-fx" aria-hidden="true"><i /></span>;
}
