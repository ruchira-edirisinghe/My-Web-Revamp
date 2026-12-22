/* ════════════════════════════════════════
   season.ts - the site's seasonal themes.

   For part of the year the site dresses up: decorations on the nav, the
   logo and the section pill (styles/seasons.css) and a scene behind the
   content (lib/seasons/*). Which season it is comes from the visitor's own
   date:

     christmas  1 - 31 December        snow, Santa's sleigh, a Santa hat
     newyear    1 - 15 January         fireworks
     avurudu    1 - 30 April           Sinhala & Tamil New Year
     halloween  15 October - 15 November  bats, fog, a witch's hat, spooky sounds

   `?season=<name>` previews one (it sticks for the tab's session),
   `?season=off` turns them off and `?season=auto` goes back to the date.
   ════════════════════════════════════════ */

export const SEASONS = ['christmas', 'newyear', 'avurudu', 'halloween'] as const;
export type Season = (typeof SEASONS)[number];

/** The season on a given date (local time), or null for the rest of the year. */
export function seasonOn(date: Date): Season | null {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  if (m === 12) return 'christmas';
  if (m === 1 && d <= 15) return 'newyear';
  if (m === 4) return 'avurudu';
  if ((m === 10 && d >= 15) || (m === 11 && d <= 15)) return 'halloween';
  return null;
}

/**
 * Runs in <head> before the first paint, so the decorations are there from
 * the start: sets <html data-season>. The date rule is the same as seasonOn.
 */
export const SEASON_GATE =
  "try{var d=document.documentElement,k='re-season',S=" + JSON.stringify(SEASONS) + ",s=null,o=null;" +
  "try{var q=new URLSearchParams(location.search).get('season');" +
  "if(q==='auto')sessionStorage.removeItem(k);else if(q==='off'||S.indexOf(q)>=0)sessionStorage.setItem(k,q);" +
  "o=sessionStorage.getItem(k)}catch(e){}" +
  "if(o)s=S.indexOf(o)>=0?o:null;else{var n=new Date(),m=n.getMonth()+1,a=n.getDate();" +
  "s=m===12?'christmas':m===1&&a<=15?'newyear':m===4?'avurudu':(m===10&&a>=15)||(m===11&&a<=15)?'halloween':null}" +
  "if(s)d.setAttribute('data-season',s)}catch(e){}";

/** The season the page is dressed for (what the gate decided), if any. */
export function activeSeason(): Season | null {
  if (typeof document === 'undefined') return null;
  const s = document.documentElement.getAttribute('data-season');
  return (SEASONS as readonly string[]).includes(s ?? '') ? (s as Season) : null;
}
