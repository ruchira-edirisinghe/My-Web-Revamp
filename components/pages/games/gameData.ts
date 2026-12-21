/**
 * The Unity games, as data for <GameShowcase>. Six are rebuilds of web
 * games and keep those games' routes (pixel-poker, kana-mutti, horse-racing,
 * car-racing, propbet, kamba-adeema) so existing links still land on them.
 *
 * Everything here comes from the games' own repos (READMEs, CREDITS, source and
 * test output) in `Game Platform & Games/`. The pages are laid out the way game
 * developers usually present a shipped title - key art, a fact sheet, the
 * screenshots up front, then the loop, features, role, tech, pipeline and
 * post-mortem - rather than the UI/UX case-study structure the rest of the
 * projects section uses.
 */

import type { IconName } from '@/components/ui/Icon';
import type { Challenge } from '@/components/pages/showcase/types';

export interface GameShot {
  /** File name (no extension) under /Images/projects/<slug>/. */
  file: string;
  caption: string;
}

export interface GameData {
  slug: string;
  title: string;
  /** One-line hook under the title. */
  tagline: string;
  /** Accent colours the page is tinted with, picked from the key art. */
  accent: string;
  accent2: string;
  /**
   * Portrait games get a phone-shaped screenshot grid, landscape games a wide one. 'landscape-phone' is for
   * phone-first games played with the phone on its side: whole 20:9 phone captures in a phone frame.
   */
  orientation: 'portrait' | 'landscape' | 'landscape-phone';
  facts: { label: string; value: string }[];
  links: { label: string; href: string }[];
  /** The elevator pitch. */
  pitch: string[];
  pillars: { title: string; text: string }[];
  loop: { title: string; text: string }[];
  features: { icon: IconName; title: string; text: string }[];
  shots: GameShot[];
  role: string[];
  tech: { title: string; text: string }[];
  pipeline: { title: string; text: string }[];
  challenges: Challenge[];
  stack: string[];
  learned: string[];
  credits: string;
}

/** Where the Unity WebGL builds are published (the 747 Sandbox arcade). */
const SHOWCASE = 'https://arcade.747sandbox.com/games';

/* Newest first: add a new game at the top of this list, not the bottom. */
export const GAMES: GameData[] = [
  /* ═══════════════════════════════ FLIP WARS ═══════════════════════════════ */
  {
    slug: 'flip-wars',
    title: 'Flip Wars',
    tagline: 'A gang war settled five coins at a time: call SUN or MOON, flip five war coins and take Coin City back one district at a time.',
    accent: '#ffb21e',
    accent2: '#8b5cff',
    orientation: 'portrait',
    facts: [
      { label: 'Engine', value: 'Unity 6 (URP)' },
      { label: 'Platforms', value: 'WebGL · Windows' },
      { label: 'Genre', value: 'Coin duel · campaign' },
      { label: 'Orientation', value: 'Portrait, mobile-first' },
      { label: 'Role', value: 'Solo developer' },
      { label: 'Year', value: '2026' },
    ],
    links: [{ label: 'Play in the browser', href: `${SHOWCASE}/flip-wars` }],
    pitch: [
      'Coin City at night. The Iron Jackals and the Black Vipers settle every war by the Coin Code: two gang members step into a ring, five coins go up in a volley, and whoever called the coins right does the hitting. You pick a gang, and then take the city back from the rival gang’s bosses one district at a time, with comic-book scenes before and after every turf.',
      'It’s a portrait coin duel built in Unity 6 for phones first, with the whole neon street modelled and baked in Blender. Each champion starts on 12 life, and the margin of a volley (1, 3 or 5 coins) is its damage. A stake is optional and rides on your call at one price for both faces, about 1.87× to 1.92×. XP is earned for playing whether you stake or not, and it buys the wardrobe. In the arcade, paid duels are drawn and settled by the game provider.',
    ],
    pillars: [
      { title: 'A fighting game, with coins', text: 'One strip over the ring holds both fighters, with their faces, life bars and guards, and hits land with OUCH! and POOF! comic words. It reads like a fighting game, but every hit is decided by five fair coins.' },
      { title: 'A campaign, not a slot', text: 'Eight districts, each with its own boss and comic pages before and after the duel. STORY replays every scene you’ve reached, and Street Duels are quick one-offs against a random rival.' },
      { title: 'Cosmetics never touch the coins', text: 'Nine champions, hats, chains, shades, coin skins, trails and victory emotes are all bought with XP. None of them changes a coin, a price or a rule, and the wardrobe says so.' },
    ],
    loop: [
      { title: 'Pick a gang', text: 'Iron Jackals or Black Vipers. Your gang sets your colours and your rivals, and never picks a face for you.' },
      { title: 'Choose a turf', text: 'The district map shows the eight districts and their bosses. Take The Docks first and the next one opens.' },
      { title: 'Call it', text: 'Set an optional stake, then call SUN or MOON on a 20-second shot clock. Five coins go up and each one lands badged.' },
      { title: 'Strike or get hit', text: 'If your face lands most you strike, otherwise your rival does. NEXT VOLLEY keeps the duel going until one champion is down.' },
    ],
    features: [
      { icon: 'Coins', title: 'Seven war coins', text: 'Each coin is its own Blender model with the sun on its face and the moon on its reverse, from the classic mint to a twelve-sided obsidian piece, and they spin, bounce and settle in the ring.' },
      { icon: 'Shield', title: 'Guard and EXPOSED', text: 'Every coin that lands against a champion chips their guard. Under a third they’re EXPOSED, and a hit of 3 or more breaks the guard for double damage. The guard never changes the coins.' },
      { icon: 'Crown', title: 'The throne', text: 'Win a duel and your gang’s throne puffs up in a cloud of smoke for your champion: gold and crimson with jackal ears, or black iron and emerald under a cobra’s hood.' },
      { icon: 'BookOpen', title: 'Comic-page story', text: 'Nineteen comic panels tell the war between turfs, drawn for the game, with STORY to replay any scene reached.' },
      { icon: 'Gamepad2', title: 'Arcade-cabinet interface', text: 'Orange capsule buttons that sink when pressed, steel windows with clamped title plaques and purple nav tiles with painted icons, all drawn in Python rather than by hand.' },
      { icon: 'Smartphone', title: 'Every screen size', text: 'Phones from 320dp to 20:9, flip covers, foldables, tablets and desktop windows. On a wide window the game draws a centred portrait column and the neon street fills the rest.' },
    ],
    shots: [
      { file: 'title', caption: 'Title screen - TURF WAR or STREET DUEL' },
      { file: 'pick-gang', caption: 'Pick your gang' },
      { file: 'comic', caption: 'The opening comic page' },
      { file: 'map', caption: 'Coin City - eight districts, one boss each' },
      { file: 'board', caption: 'The board: stake chips, then SUN or MOON' },
      { file: 'flip', caption: 'A coin in the air' },
      { file: 'landed', caption: 'Five coins land, each badged SUN or MOON' },
      { file: 'volley', caption: 'SUN 4 · 1 MOON - you strike, big hit' },
      { file: 'their-hit', caption: 'Their hit - a close one lost' },
      { file: 'crew', caption: 'The crew - champions and the throne' },
      { file: 'jobs', caption: 'Daily jobs and achievements' },
      { file: 'history', caption: 'History of rounds on the game provider' },
    ],
    role: [
      'I designed the volley, the guard, the campaign and the gang war, and wrote the story.',
      'I programmed the game and every screen in C#, building the UI in code with UI Toolkit.',
      'I wrote the rules, the board, the fair draw and XP as a plain C# package the game provider compiles and runs too.',
      'I built the street, the coins, the wardrobe and the thrones with Blender Python scripts, and drew the interface kit in Python.',
      'I directed the comic panels, murals and icons with Higgsfield, made the voices and sound, and wrote the device screenshot tests.',
    ],
    tech: [
      { title: 'One rules engine, two homes', text: 'CoinDuelCore holds the rules, the board, the fair draw and XP progression as plain C#. The game runs it for demo play, and the game provider (engine flipwars, game code 1020) runs the same source for paid duels.' },
      { title: 'Two streams, never mixed', text: 'The coins and the price of each volley are drawn from separate streams of the same sealed seed, so a price can never hint at how the coins will fall. A simulator checks that no way of playing returns more than the published rate.' },
      { title: 'Sealed before the first flip', text: 'Every demo duel publishes the SHA-256 of a secret server seed, draws with HMAC-SHA256 over that seed, your client seed and a public chain value, and reveals the seed at the end. Fairness re-draws every flip of a finished duel.' },
      { title: 'Built for the arcade', text: 'Paid requests are stamped by A.R.G.U.S., the anti-cheat SDK I wrote for the arcade, the web page runs under a strict Content-Security-Policy, and every label renders with rich text off so nothing from the network can inject markup.' },
    ],
    pipeline: [
      { title: 'A street from scripts', text: 'build_arena.py builds the alley, the ring, the shopfronts, the fire escapes and the neon signs in Blender, renders the night light in Cycles and bakes it on, so the phone only draws textures.' },
      { title: 'Coins, clothes and thrones', text: 'build_coins.py models the seven war coins, build_wardrobe.py the hats, chains and shades, and build_throne.py the two gang thrones. Mixamo gives the champions their bodies and moves.' },
      { title: 'Art, voices and sound', text: 'Higgsfield (GPT Image 2.5) drew the comic panels, the murals and the colour icons from prompts kept in the repo, Kokoro-82M voices the champions locally, and the sounds come from Freesound and Kenney.' },
    ],
    challenges: [
      { title: 'A one-second game', icon: 'Timer', problem: 'A coin flip is over in a second, which is too little to build a game on.', solution: 'Five coins a volley, life bars, a guard that can break and a campaign of bosses turn the same fair flips into a duel that has tension and a story.' },
      { title: 'Reading meaning into the price', icon: 'EyeOff', problem: 'Players read meaning into anything shown before the coins, including the price.', solution: 'Each volley has one price for both faces, drawn from a stream kept apart from the coins, so the price never says anything about the result.' },
      { title: 'A 3D street on cheap phones', icon: 'Smartphone', problem: 'A baked 3D street, nine champions and a full UI have to run on cheap phones in a browser.', solution: 'The street is rendered once in Cycles and baked onto its textures, so on the phone it’s just textured geometry, and the screenshot tests check every screen on eight device shapes.' },
    ],
    stack: ['Unity 6 · URP', 'C#', 'UI Toolkit', 'Blender (Python)', 'Higgsfield', 'Mixamo', 'HMAC-SHA256 draw', 'A.R.G.U.S.', 'WebGL · Windows'],
    learned: [
      'The simplest bet can carry a whole game if the presentation gives it stakes of its own: life, guard, bosses and a throne.',
      'Keeping cosmetics and XP completely apart from money made the progression easy to explain and easy to trust.',
      'Baking a Cycles render onto the street gave a night look that real-time lights on a phone never could.',
    ],
    credits: 'The FLIP WARS logo, the neon street, the war coins, the wardrobe, the thrones and the interface kit were made for the game in Blender and Python. The comic panels, murals, neon signs and colour icons were made with Higgsfield (GPT Image 2.5). The champions and their moves are Adobe Mixamo characters, the street props and textures come from Poly Haven (CC0), the sounds from Freesound and Kenney, the music from Kevin MacLeod (incompetech.com, CC BY 4.0), the voices from Kokoro-82M, and the fonts are Russo One, Chakra Petch and Bangers (OFL). Everything is credited in the game under INFO › ABOUT.',
  },
  /* ═══════════════════════════════ DEADSHOT ═══════════════════════════════ */
  {
    slug: 'deadshot',
    title: 'DEADSHOT',
    tagline: 'A first-person sniper game of chance: a group leaves a building in a war zone, some of them are hostile, and nothing gives them away. Every shot is a gamble.',
    accent: '#f28c1e',
    accent2: '#c9a45c',
    orientation: 'landscape-phone',
    facts: [
      { label: 'Engine', value: 'Unity 6 (URP)' },
      { label: 'Platforms', value: 'WebGL · Windows · Android' },
      { label: 'Genre', value: 'Sniper · game of chance' },
      { label: 'Orientation', value: 'Landscape, mobile-first' },
      { label: 'Role', value: 'Solo developer' },
      { label: 'Year', value: '2026' },
    ],
    links: [{ label: 'Play in the browser', href: `${SHOWCASE}/deadshot` }],
    pitch: [
      'The ceasefire is over. From a rooftop nest over the old quarter you watch a group walk out of a marked building, and some of them are hostile. They were picked at random before the mission started, and they look and act exactly like everyone else, so the only thing to go on is the odds the HUD shows you.',
      'Each hostile you take down climbs the reward ladder, one civilian hit loses the bet, and STAND DOWN keeps what you’ve earned. Three operations set the size of the crowd and the risk, from 5 people and 2 hostiles up to 9 people and 4 hostiles with a top prize of 120.96×, at a 96% return. In the arcade, every paid mission is drawn, timed, judged and settled by the game provider.',
    ],
    pillars: [
      { title: 'A gamble, honestly told', text: 'Nothing in the street gives a hostile away. The game says so on every briefing, and the HUD shows the real chance of the next shot instead of pretending it’s a test of skill.' },
      { title: 'A field terminal, not a casino', text: 'Classified stamps, recon photos, a radar sweep, a terminal that types each loading step, and a shutter that closes between screens. The betting reads like a mission dossier.' },
      { title: 'Runs on any phone', text: 'The street is about 74k triangles with everything the sniper can’t see culled, each person about 3.4k, and quality tiers plus a frame-time governor keep it smooth on low-end phones.' },
    ],
    loop: [
      { title: 'Pick an operation', text: 'Reconnaissance (5 people, 2 hostiles, 90 s), Operation Strike (7, 3, 75 s) or Elite Extraction (9, 4, 60 s), each with its own top multiplier.' },
      { title: 'Place the wager', text: 'The camera pushes in on the marked building, and the dossier shows the reward ladder for every hostile down beside the bet.' },
      { title: 'Take the shot', text: 'Drag to aim, pinch to zoom, tap a person to select them and FIRE. Each hostile down secures a tier, and you can shoot again or stand down.' },
      { title: 'Debrief', text: 'A civilian hit fails the mission, and the clock running out keeps the tier you reached. The result shows the mission matched its sealed commitment.' },
    ],
    features: [
      { icon: 'Clapperboard', title: 'A cinematic intro', text: 'The first launch plays a twelve-second, letterboxed cinematic over the live street: the shattered quarter, a shell landing, the target door, the rifle coming up and the title slam.' },
      { icon: 'Crosshair', title: 'A real scope', text: 'A first-person bolt-action rifle built in Blender, with a scope you zoom by pinch or wheel, subject tags, MARK to keep track of people, and a field-arrow cursor on desktop.' },
      { icon: 'ChevronsUp', title: 'The reward ladder', text: 'Every hostile down secures the next tier of the ladder. Shoot again for more or stand down and keep it, with the chance of the next shot always on screen.' },
      { icon: 'Users', title: 'A crowd that hides them', text: 'Twelve modelled people with walking, idling, talking, crouching, hit and fall animations, so hostiles and civilians move through the street the same way.' },
      { icon: 'LockKeyhole', title: 'Sealed before you see it', text: 'Every mission is drawn and sealed with a SHA-256 commitment to the server seed and the roles before you see it, and can be checked again afterwards.' },
      { icon: 'Gauge', title: 'Quality tiers', text: 'LOW, MEDIUM and HIGH are picked from the device, and a governor lowers render scale, shadows and decorative layers further if a phone struggles.' },
    ],
    shots: [
      { file: 'intro', caption: 'The title sting - every shot is a gamble' },
      { file: 'home', caption: 'The main menu over the street from the nest' },
      { file: 'operations', caption: 'The operations board - three missions' },
      { file: 'wager', caption: 'The wager, with the reward ladder' },
      { file: 'briefing', caption: 'Mission briefing - 3 in 7 chance of a hostile' },
      { file: 'street', caption: 'The group leaves the building' },
      { file: 'scope', caption: 'Through the scope - a subject selected' },
      { file: 'hostile-down', caption: 'HOSTILE DOWN' },
      { file: 'tier', caption: 'Tier 1 secured - shoot again or stand down' },
      { file: 'result', caption: 'Time up, tier kept, verified against the commitment' },
    ],
    role: [
      'I designed the missions, the reward ladder, the field-terminal look and the betting flow.',
      'I programmed the game and every screen in C#, building the UI in code with UI Toolkit.',
      'I wrote the rules, the priced paytable, the provably fair generation and the verifier as a plain C# package with its own unit tests.',
      'I built the street, the people, the rifle and the logo with Blender Python scripts, and drew the decals, icons and illustrations in Python.',
      'I found and mixed the sound, wired the game to the game provider, and wrote the fairness, full-round and layout tests.',
    ],
    tech: [
      { title: 'One rules engine', text: 'DeadshotCore holds the missions, the random roles, the priced paytable, the fair generation and the verifier with no Unity code, tested with dotnet test. The game uses it on the device for demo play.' },
      { title: 'Paid play on the provider', text: 'With a provider session, every mission is drawn, judged, timed and settled by the game provider (game code 1018), and paid requests are stamped by A.R.G.U.S. Without one, a mock backend plays with demo credits.' },
      { title: 'A priced ladder', text: 'Each tier pays exactly what its chance is worth at the published 96% return, so standing down early or pushing on is a matter of nerve, never a strategy.' },
      { title: 'Light on the GPU', text: 'Textures are at most 1024 px and ASTC-compressed, the people share one material, and the interface animates only opacity, translate, scale and rotate. Android builds go down to Android 8, including 32-bit ARMv7.' },
    ],
    pipeline: [
      { title: 'A street from scripts', text: 'build_street.py assembles the war-torn street from Quaternius’ Modular City kit and culls everything the sniper can’t see, and can render a preview of the sniper’s view.' },
      { title: 'People and a rifle', text: 'build_people.py builds the twelve people and their crowd animations, build_rifle.py the first-person bolt-action rifle, and build_logo.py the logo, emblem and app icon.' },
      { title: 'Everything else in Python', text: 'The war-damage decals, the city textures, the audio, the icons and the interface illustrations (recon photos, key art, map grid, scanlines, the stamp) are all built by scripts.' },
    ],
    challenges: [
      { title: 'A skill look for a game of chance', icon: 'Crosshair', problem: 'A sniper game normally rewards skill, but this one is a game of chance, and players need to understand that.', solution: 'Hostiles are drawn at random and look exactly like everyone else, the briefing says so plainly, and the HUD shows the real chance of each shot.' },
      { title: 'A war zone on old phones', icon: 'Smartphone', problem: 'A 3D war zone with a crowd has to run on old phones in a browser.', solution: 'Heavy culling in Blender, shared materials, small compressed textures, device quality tiers and a frame-time governor that drops decorative layers first.' },
      { title: 'Every phone held sideways', icon: 'Ruler', problem: 'Every screen has to fit a phone held sideways, from an old 480p phone to an unfolded foldable.', solution: 'Panels are sized in a unit a little larger than a dp, nothing to press is under 40 dp, and a layout test sweeps seven devices.' },
    ],
    stack: ['Unity 6 · URP', 'C#', 'UI Toolkit', 'Input System', 'Blender (Python)', 'SHA-256 commitments', 'A.R.G.U.S.', 'WebGL · Windows · Android'],
    learned: [
      'Honesty is part of the design. Saying "nothing gives them away" up front made the game more tense, not less.',
      'A strong theme carries the betting UI: a dossier and a reward ladder are much easier to read than a paytable.',
      'Performance work on the art side (culling, shared materials) saved far more than any code tweak.',
    ],
    credits: 'The street, buildings and people come from Quaternius’ Modular City MegaKit, Toon Shooter Game Kit, Modular Men and Women and Universal Animation Library (CC0). The music is by Kevin MacLeod (incompetech.com, CC BY 4.0), the sounds come from Freesound contributors and Kenney (CC0, two impacts CC BY 4.0), and the fonts are Barlow, Share Tech Mono and Black Ops One (OFL). The logo, the emblem, the rifle, the decals, the icons and the reticle were made for the game. Everything is credited on the in-game About page.',
  },
  /* ═══════════════════════════ THE DON'S VERDICT ═══════════════════════════ */
  {
    slug: 'dons-verdict',
    title: 'The Don’s Verdict',
    tagline: 'Somebody in the Don’s family has been talking. Five men kneel in his study while a storm beats on the windows, and you choose who to execute.',
    accent: '#d9a441',
    accent2: '#b3262d',
    orientation: 'landscape-phone',
    facts: [
      { label: 'Engine', value: 'Unity 6 (URP)' },
      { label: 'Platforms', value: 'WebGL · Windows' },
      { label: 'Genre', value: 'Mafia story · pick-and-cash-out' },
      { label: 'Orientation', value: 'Landscape, mobile-first' },
      { label: 'Role', value: 'Solo developer' },
      { label: 'Year', value: '2026' },
    ],
    links: [{ label: 'Play in the browser', href: `${SHOWCASE}/dons-verdict` }],
    pitch: [
      'Don Vittorio Moretti has a rat problem. Five men from his family kneel bound on the rug of his study, a painting of a burning city behind his desk and lightning at the windows. They plead their case in speech bubbles, but nothing any of them says gives him away, because the rats were dealt before the scene began.',
      'You choose who to execute, one man at a time. The Don takes up his revolver, walks round his desk and the room learns what the man was. A rat lets you cash out or name the next man, and a loyal man loses the verdict. EASY has 3 rats among the 5 and pays up to 9.60×, HARD 2 rats, and DON’S TRIAL a single rat at 4.80×, all at a 96% return whenever you stop. In the arcade, paid rounds are dealt by the game provider.',
    ],
    pillars: [
      { title: 'A graphic novel in 3D', text: 'Cel-shaded characters with ink outlines and halftone, manga chapter cards, panel slams and impact frames between scenes, and inked comic portraits in every dialogue panel.' },
      { title: 'Every man equally likely', text: 'Every set of rats is equally likely, so the chance depends only on the verdict and how many you execute, never on which men. The pleas are drama, not tells.' },
      { title: 'Stop whenever you like', text: 'Cashing out after k rats wins exactly when the first k men shot were rats, the same chance as naming them at once, so the return is 96% whenever you stop.' },
    ],
    loop: [
      { title: 'Choose a verdict', text: 'EASY (3 rats, up to 9.60×), HARD (2 rats, up to 9.60×) or DON’S TRIAL (1 rat, 4.80×), then set a stake with the chips and PLACE BET.' },
      { title: 'Hear them out', text: 'The consigliere opens the case and the five men plead in comic panels. Skip the scene any time.' },
      { title: 'Name a man', text: 'Tap a kneeling man and EXECUTE. The Don walks round with his revolver, and RAT! or BETRAYAL! tells the room what he was.' },
      { title: 'Cash out or go on', text: 'After a rat, cash out what the verdict pays so far or name the next man. A right verdict ends in a feast, a wrong one with the room sent away.' },
    ],
    features: [
      { icon: 'Clapperboard', title: 'The arrival', text: 'A skippable opening cutscene: a convoy of 1950s cars drives up to the villa past armed guards, someone opens the Don’s door, and the villa’s doors swing open as he walks in.' },
      { icon: 'Drama', title: 'A cast with voices', text: 'The Don, his consigliere and the five suspects each have a face, a portrait and a voice designed from a written description, and the walks play at the pace their stride covers, so feet don’t slide.' },
      { icon: 'PartyPopper', title: 'The feast', text: 'A right verdict ends with the guards carrying a table into the room with champagne and food, the surviving rats kneeling in a corner to watch while the Don drinks with the family.' },
      { icon: 'CloudLightning', title: 'A baked study', text: 'A 1950s Sicilian room built in Blender and lit in Cycles: wood panelling, a storm at the windows, a fireplace, chandeliers and a partners’ desk with the Don’s banker’s lamp.' },
      { icon: 'Repeat', title: 'AUTO and PLAY AGAIN', text: 'The betting flow follows the arcade’s other games: stake, chips, PLACE BET and AUTO, then MENU, CHANGE BET or PLAY AGAIN after the result.' },
      { icon: 'LockKeyhole', title: 'Provably fair demo', text: 'Each demo round is sealed with the SHA-256 of a secret seed and dealt with HMAC-SHA256 over that seed, your client seed, an Ethereum block hash and a nonce. History re-deals any round.' },
    ],
    shots: [
      { file: 'menu', caption: 'The main menu in the Don’s study' },
      { file: 'bet', caption: 'Choosing a verdict and a stake' },
      { file: 'study', caption: 'The consigliere and the Don open the case' },
      { file: 'pleas', caption: 'Two of the men plead their case' },
      { file: 'chosen', caption: 'A man named - a rat takes it to USD 160' },
      { file: 'revolver', caption: 'The Don takes up his revolver' },
      { file: 'rat', caption: 'RAT!' },
      { file: 'cash-out', caption: 'A rat down - cash out or name the next' },
      { file: 'loyal-man', caption: 'BETRAYAL! - a loyal man, the verdict lost' },
      { file: 'feast', caption: 'The feast after a right verdict' },
      { file: 'win', caption: 'JUSTICE DONE - +USD 160' },
    ],
    role: [
      'I designed the verdicts, the pick-and-cash-out rules, the story and the comic presentation.',
      'I programmed the game, the stage direction and every screen in C#, building the UI in code with UI Toolkit.',
      'I wrote the rules and the provably fair draw as a plain C# package shared with the game provider.',
      'I built the study, the villa, the convoy and the props with Blender Python scripts, and rigged the generated cast in Blender.',
      'I drew the leather and brass interface in Python, designed the voices, and wrote the rules, provider-security and layout tests.',
    ],
    tech: [
      { title: 'One rules engine', text: 'VerdictCore holds the verdicts, the paytable and the fair draw in plain C#. The game runs it for the demo, and the game provider (game code 1019) deals and judges paid rounds while the client only shows what it’s told.' },
      { title: 'An honest cash-out', text: 'Naming men one at a time and cashing out after k rats has exactly the same chance as naming k men at once, so the paytable gives the same 96% return at every stopping point.' },
      { title: 'A directed stage', text: 'A stage director walks the Don to the chosen man, plays the revolver and the reveal, and cuts to comic panels and impact frames, with filmed PlayMode tests for the convoy, the arrival, the revolver and the walks.' },
      { title: 'Layout on ten devices', text: 'Layout sweeps check every screen on ten device sizes, from small phones to desktop, and the casino replies and provider security have PlayMode suites of their own.' },
    ],
    pipeline: [
      { title: 'Sets from scripts', text: 'build_study.py and build_villa.py build the study and the villa and bake their light in Cycles, and build_sets.py makes the convoy, the wine and the cigar with textures drawn in Python.' },
      { title: 'A cast from concept art', text: 'The Don, Bruno and the five suspects were modelled with Meshy AI from concept art drawn for the game, then rigged in Blender by process_cast.py. Marco, the guards and every move come from Mixamo.' },
      { title: 'Voices and skin', text: 'The voices were designed from written descriptions (VoxCPM2 in VoiceStudio), and build_skin.py and build_icons.py draw the leather and brass buttons, dossiers, verdict cards, chips and the wax seal.' },
    ],
    challenges: [
      { title: 'Looking for tells', icon: 'Drama', problem: 'A story about five men pleading makes players look for tells, but the rats are random.', solution: 'The rats are dealt before the scene starts with every set equally likely, and nothing the suspects say depends on what they are. The help screen says so.' },
      { title: 'Fair stopping points', icon: 'Scale', problem: 'Letting players stop after any rat could make some stopping points better than others.', solution: 'The ladder is priced so cashing out after k rats is the same bet as naming k men at once, so every stopping point returns 96%.' },
      { title: 'T-posed models', icon: 'Hammer', problem: 'Generated character models arrive in a T-pose with no rig and sometimes no textures.', solution: 'process_cast.py rigs each generated model in Blender, and paint_from_concept.py paints an untextured one from its own concept art.' },
    ],
    stack: ['Unity 6 · URP', 'C#', 'UI Toolkit', 'Blender (Python)', 'Meshy AI', 'Mixamo', 'VoiceStudio', 'HMAC-SHA256 draw', 'WebGL · Windows'],
    learned: [
      'A story makes a simple pick game memorable, but the story must never leak into the odds.',
      'Directing a scene in code, with walks, cuts and impact frames, is its own discipline, and filmed tests are the only way to keep it from breaking.',
      'Proving that every cash-out point pays the same made the rules short enough to explain on one screen.',
    ],
    credits: 'The logo, the study, the villa, the convoy, the props, the comic portraits and the interface were made for the game in Blender and Python. The rug, paintings and the storm were generated with Stable Diffusion XL, the painting behind the desk is Albrecht Adam’s Napoleon in burning Moscow (public domain), the lamp, cigar box and lire with Higgsfield, the cast with Meshy AI and Adobe Mixamo, and the study’s furniture and textures come from Poly Haven (CC0). The music is by Kevin MacLeod (incompetech.com, CC BY 4.0) and the voices were made with VoxCPM2. Everything is credited on the in-game About screen.',
  },
  /* ═══════════════════════════ PIXEL PERFECT POKER ═══════════════════════════ */
  {
    slug: 'pixel-poker',
    title: 'Pixel Perfect Poker',
    tagline: 'My browser Hold’em tournament, rebuilt in Unity 6 at a grand anime casino table: five rivals with faces and habits, a dealer behind the felt and manga panels for every big moment.',
    accent: '#ec3f57',
    accent2: '#f5c542',
    orientation: 'landscape-phone',
    facts: [
      { label: 'Engine', value: 'Unity 6 (URP)' },
      { label: 'Platforms', value: 'WebGL · Windows' },
      { label: 'Genre', value: 'No-Limit Hold’em · Sit & Go' },
      { label: 'Orientation', value: 'Landscape, mobile-first' },
      { label: 'Role', value: 'Solo developer' },
      { label: 'Year', value: '2026' },
    ],
    links: [{ label: 'Play in the browser', href: `${SHOWCASE}/pixel-poker` }],
    pitch: [
      'Pixel Perfect Poker started as a six-player No-Limit Hold’em Sit & Go in my Next.js arcade, drawn in pixel art. This is its Unity 6 rebuild. You sit at a wide red table with a brass rim in a casino hall of velvet curtains and chandeliers, an animated dealer shuffles and deals from behind the felt, and the five original rivals, Viper, Luna, Dmitri, Sasha and Kane, are back as anime portraits that react to every move.',
      'It’s built for a phone held on its side first, then flip covers, foldables, tablets and desktop windows. The original’s betting steps are kept: buy in, pick a blind speed, see the prizes and deal in. Everyone starts with 2,000 chips and no rebuys, the blinds climb from 10/20, and finishing first pays 4.50× the buy-in and second 1.10×. Every deck is sealed with a SHA-256 commitment before the first card and can be checked when the tournament ends.',
    ],
    pillars: [
      { title: 'Rivals with a face', text: 'Every rival breathes, sways and tilts while thinking, and pulls a face for each move: smug for a raise, fierce for an all-in, teary for a fold, overjoyed for a pot and shocked for a bust.' },
      { title: 'Manga for the big moments', text: 'An all-in cuts in across the screen, a showdown splits it between the players’ faces, a win plays as a comic page and the champion gets a page of their own.' },
      { title: 'Fair, and checkable', text: 'The whole match, the deck and the rivals’ mixed play, comes from one seeded stream. Its hash is shown before the first card, and the seed is revealed in the results.' },
    ],
    loop: [
      { title: 'Buy in', text: 'Pick a buy-in from 10 to 1,000 demo chips. It’s the only thing at stake: everyone gets 2,000 tournament chips.' },
      { title: 'Pick a blind speed', text: 'TURBO raises the blinds every 4 hands, NORMAL every 6 and SLOW every 10, through ten levels from 10/20.' },
      { title: 'Play your hands', text: 'Fold, check, call or raise on a 25-second clock, with pre-actions, a raise panel and your odds of winning on screen.' },
      { title: 'Finish top two', text: 'Outlast the five rivals. First pays 4.50× the buy-in, second 1.10×, and the results reveal the deck’s seed.' },
    ],
    features: [
      { icon: 'Drama', title: 'Anime rivals', text: 'Viper the aggressive shark, Luna the loose dreamer, Dmitri the tight rock, Sasha the wild maniac and Kane the balanced grinder, each with five expressions, banter, emotes and notes on their habits.' },
      { icon: 'Sparkles', title: 'Manga panels', text: 'ALL IN!! cut-ins, SHOWDOWN! splits, three-panel win pages, bust and champion pages, golden auras, rays and sparkles, and a big countdown with red edges for the last five seconds of your turn.' },
      { icon: 'User', title: 'A dealer at the table', text: 'A rigged 3D dealer idles, shuffles at the start of a hand, flicks out the cards, nods at a check, opens an arm to the winner and claps a big pot.' },
      { icon: 'SlidersHorizontal', title: 'A proper raise panel', text: 'MIN, ½ POT, POT and ALL-IN presets, a slider and ±BB nudges, pre-actions like CHECK/FOLD and CALL ANY, squeeze to peek at your cards, and keyboard shortcuts on desktop.' },
      { icon: 'Smartphone', title: 'Every screen sideways', text: 'Played in landscape on phones from 720p to 20:9 with notches, flip covers, unfolded foldables, tablets and desktop windows. A phone held upright gets a turn-your-phone card.' },
      { icon: 'Gauge', title: 'Light on low-end phones', text: 'A performance governor watches the real frame time and lowers the render scale, anti-aliasing and shadows a step at a time when frames slip, while the UI stays sharp at full resolution.' },
    ],
    shots: [
      { file: 'title', caption: 'Title screen - the gold logo at the table' },
      { file: 'table-setup', caption: 'Table setup: buy-in, blind speed, prizes and rivals' },
      { file: 'your-turn', caption: 'Your turn, with the odds of winning' },
      { file: 'raise', caption: 'The raise panel' },
      { file: 'all-in', caption: 'ALL IN!! - the cut-in' },
      { file: 'river-bet', caption: 'Viper bets the river' },
      { file: 'showdown', caption: 'Showdown - the rivals’ cards turned over' },
      { file: 'win', caption: 'A manga win page: three of a kind, Jacks' },
    ],
    role: [
      'I designed the table, the hand flow, the raise panel, the manga effects and the casino chrome.',
      'I programmed the game and every screen in C#, building the UI in code with UI Toolkit.',
      'I ported the original game’s rules and rival AI line by line into a pure C# package, PokerCore, and improved the rivals.',
      'I built the table, the chips and the dealer’s moves with Blender Python scripts, and drew the cards, chips, felt and interface skin in Python.',
      'I directed the portraits, the dealer, the hall, the logo and the music with Higgsfield, mixed the sounds, and wrote the rules checks and device screenshot tests.',
    ],
    tech: [
      { title: 'One rules engine for every table', text: 'PokerCore holds the rules, the hand evaluator, the AI, the seeded deck and the match as pure C# with no Unity code. The game runs it on the device for demo play, and the same source is written to run on the game provider for paid tournaments and online tables.' },
      { title: 'Sharper rivals, same brains', text: 'The original’s AI is kept: the Chen formula before the flop and Monte Carlo equity after it, now with 200 trials instead of 130. The rivals now also read position, count each player’s habits to guess a bettor’s range, commit when short-stacked, and sometimes trap or semi-bluff. They never see a hidden card.' },
      { title: 'A deck you can check', text: 'Every random choice comes from SHA-256 in counter mode over a secret 32-byte seed, drawn by rejection rather than a bare modulo, as GLI-19 asks of a game RNG. A match is stored as its seed and a counter, so it replays exactly and can be continued on any server.' },
      { title: 'Online tables are back', text: 'The original hid its Firebase tables. Here you can create an open or private table with a code, or join one from the list, and fill empty chairs with AI rivals. The tables are written for the game provider’s multiplayer hub, and without a provider session they run as a preview on the device.' },
    ],
    pipeline: [
      { title: 'A table from scripts', text: 'build_scene.py builds the wide red table, its black leather rail and brass rim, the printed felt, the chips and the dealer button in Blender, and animate_dealer.py gives the dealer her idle, shuffle, deal, nod, present and clap.' },
      { title: 'Faces and a hall', text: 'make_portraits.py draws each rival and player look with five expressions, make_dealer.py draws the dealer from three sides and turns her into a rigged model, and make_casino_art.py paints the hall and the gold logo.' },
      { title: 'Everything else in code', text: 'build_textures.py draws both card decks, the chips, the felt, the carpet, the burgundy and gold skin, the icons and the screentone. build_audio.py levels the music loops and puts the table sounds in a hall reverb.' },
    ],
    challenges: [
      { title: 'Six seats on a sideways phone', icon: 'LayoutGrid', problem: 'Six seats, a board, a pot, a dealer and the action buttons all have to fit on a phone held sideways without covering each other.', solution: 'The board’s cards are sized to the felt on every screen, the bets keep clear of the name plates, and screenshot tests play a real tournament on nine device shapes to catch overlaps.' },
      { title: 'A secret deck you can check', icon: 'LockKeyhole', problem: 'Poker needs its deck kept secret while it’s being played, but players should still be able to check it afterwards.', solution: 'The deck comes from a secret seed whose SHA-256 is shown before the first card. The seed is only revealed in the results, so every deal can be replayed and checked once it no longer matters.' },
      { title: 'A casino on cheap phones', icon: 'Smartphone', problem: 'A 3D casino with a rigged dealer has to run on the cheap phones a mobile-first game gets opened on.', solution: 'A performance governor trades render scale, anti-aliasing and shadows for frame rate a step at a time, and steps back up when the device keeps up again.' },
    ],
    stack: ['Unity 6 · URP', 'C#', 'UI Toolkit', 'Blender (Python)', 'Higgsfield', 'SHA-256 seeded deck', 'Monte Carlo AI', 'WebGL · Windows'],
    learned: [
      'Characters make a card game. The same AI feels much smarter when the rival smirks before raising.',
      'A betting game played on a phone held sideways lives or dies by its layout, so it was worth testing every screen shape with real tournaments rather than mock-ups.',
      'Porting the original rules line by line first, and only then improving the AI, kept the rebuild honest: the same hands play the same way.',
    ],
    credits: 'The rivals’ and players’ portraits, the dealer and her model, the casino hall and the logo were made for the game with Higgsfield (Nano Banana 2, GPT Image 2.5 and image-to-3D), and the four chiptune-jazz music tracks with ElevenLabs Music through Higgsfield. The sounds come from Kenney’s Casino Audio, Interface, Impact, RPG and Music Jingles packs (CC0), the fonts are Lilita One, Bangers and Poppins (OFL), and the icons are drawn from Google’s Material Icons (Apache 2.0). The table, the chips, the cards and the interface were made for the game. Everything is credited on the in-game About screen.',
  },
  /* ═══════════════════════════ BLIND-FOLD POT SMASH ═══════════════════════════ */
  {
    slug: 'kana-mutti',
    title: 'Blind-Fold Pot Smash',
    tagline: 'Kana Mutti, the Avurudu blindfold pot game, rebuilt in 3D: a blindfolded striker, a rope of clay pots, coins in most and a bomb in a few.',
    accent: '#d63828',
    accent2: '#f2b33d',
    orientation: 'portrait',
    facts: [
      { label: 'Engine', value: 'Unity 6 (URP)' },
      { label: 'Platforms', value: 'WebGL · Windows' },
      { label: 'Genre', value: 'Pot smash · cash-out ladder' },
      { label: 'Orientation', value: 'Portrait, mobile-first' },
      { label: 'Role', value: 'Solo developer' },
      { label: 'Year', value: '2026' },
    ],
    links: [{ label: 'Play in the browser', href: `${SHOWCASE}/kana-mutti` }],
    pitch: [
      'Kana mutti (කණා මුට්ටි, "blind pots") is the pot game of every Sinhala and Tamil New Year. Clay pots hang from a rope across the village yard, and a blindfolded player is spun round and sent off with a long stick to break one while the crowd shouts directions, mostly wrong ones. It started as a three.js game in my Next.js arcade, and this is its Unity 6 rebuild, set in a 3D village yard with a cheering crowd, a woodcraft interface and art made in Blender.',
      'You pick CAREFUL, RISKY or DAREDEVIL, set a stake and send the striker at the pots one at a time. A coin pot moves you up the multiplier ladder, and a bomb blasts the striker coal black and ends the round. You can cash out or bank half after any coin pot, one round in four hides a golden pot that triples the prize, and the ladder returns 96% however you play. In the arcade, every paid round is dealt and settled by the game provider.',
    ],
    pillars: [
      { title: 'Avurudu first', text: 'The elder ties the blindfold and spins the striker round, the crowd cheers and groans, and a conch and the koel sound over the yard, so it feels like the New Year games before it feels like a bet.' },
      { title: 'No timing beats the house', text: 'The ladder is priced so every cash-out point is worth the same 96% on average. Stopping early or pushing on is a matter of taste, never a strategy.' },
      { title: 'Sealed before you bet', text: 'Every demo board is dealt from a hashed server seed, your client seed and a public blockchain block, and History deals each past board again so you can check it.' },
    ],
    loop: [
      { title: 'Pick a mode', text: 'CAREFUL hangs 5 pots with 1 bomb (up to 9.6×), RISKY 7 with 2 (up to 40.32×) and DAREDEVIL 9 with 4 (up to 241.92×).' },
      { title: 'Place the bet', text: 'Set the stake with the chips, − and +, or by typing it. PLACE BET deals and seals the board, and the elder blindfolds the striker and spins him round.' },
      { title: 'Smash a pot', text: 'Tap a pot and he feels his way over and swings. Coins move you up the ladder, and a bomb ends the round.' },
      { title: 'Cash out or ride', text: 'After any coin pot, CASH OUT, or BANK HALF to settle half the stake and let the rest ride. Clear every coin pot for the top of the ladder.' },
    ],
    features: [
      { icon: 'Bomb', title: 'The KA-BOOM', text: 'A bomb pot drops a lit bomb: a fireball, a shockwave, charred shards, embers, a scorch mark and a screen flash. The striker ends up coal black, flat on the sand with birds circling his head.' },
      { icon: 'Star', title: 'The golden pot', text: 'One round in four hides a golden pot. Smash it and the prize triples, and the board shows the golden ladder beside the normal one.' },
      { icon: 'Coins', title: 'Coin showers', text: 'Coin pots burst into coins and rupee notes that land in the yard and stay there for the rest of the round.' },
      { icon: 'Target', title: 'The swing ring', text: 'Tap as the ring closes for a PERFECT or GREAT swing. It’s just for show: what’s in each pot was decided before the round began, and the help screen says so.' },
      { icon: 'Paintbrush', title: 'Village woodcraft UI', text: 'Plank frames, enamel buttons, carved wooden discs and leaves, all drawn procedurally in Python rather than painted by hand.' },
      { icon: 'Accessibility', title: 'Reduce motion', text: 'A Reduce motion setting turns off the camera shake and freeze frames and softens the flashes. It starts on when the device asks for less motion.' },
    ],
    shots: [
      { file: 'title', caption: 'Title screen - the plank sign over the yard' },
      { file: 'place-bet', caption: 'Choosing a mode and a stake' },
      { file: 'smash', caption: 'A coin pot breaks, +1.27×' },
      { file: 'golden-win', caption: 'A golden-pot win, with half banked' },
      { file: 'bomb', caption: 'KA-BOOM - a bomb pot goes off' },
      { file: 'ka-boom', caption: 'The round lost to the bomb' },
      { file: 'fairness', caption: 'The Fairness screen, sealed before the bet' },
    ],
    role: [
      'I designed the three modes, the ladder, the golden pot, bank half and the round flow.',
      'I programmed the gameplay, the effects and every screen in C#, building the UI in code with UI Toolkit.',
      'I wrote the rules and the fair deal as a pure C# package that the game provider also compiles and runs for paid play.',
      'I built the Blender Python scripts that make the village yard, the pots, the striker, the crowd and the 3D logo.',
      'I also drew the woodcraft skin and icons in Python, found and mixed the sounds, and wrote the fairness, layout and device screenshot tests.',
    ],
    tech: [
      { title: 'One rules engine, two homes', text: 'PotRules (the paytable and its checks) and PotRandom (the fair deal) are pure C# with no Unity code. The game runs them for the demo, and the game provider runs the same source for paid play, where the board never reaches the client while a round is live.' },
      { title: 'A martingale ladder', text: 'Each step is priced at exactly the chance of clearing the board from there, times the 96% return. PotRules.Check(), the play-mode tests and a .NET simulator all confirm that return in every mode.' },
      { title: 'The demo seal', text: 'Each board is HMAC-SHA256 of a secret server seed (its SHA-256 shown before you bet), your client seed, a public Ethereum block hash fetched when you bet, and the round number. Only a real 0x block hash is accepted, and with no chain in reach the board is sealed local.' },
      { title: 'A purse you can’t edit', text: 'The board in play is sealed on the device and the balance is tagged against edits. An unfinished round is resumed, never dealt again, and the demo purse is only topped up once it can’t cover the smallest bet.' },
    ],
    pipeline: [
      { title: 'A yard from scripts', text: 'build_yard.py makes the village yard, the ropes and the clay pots, and build_people.py builds the striker, the elder and the crowd on KayKit characters and animations.' },
      { title: 'A 3D logo, shaped first', text: 'Blender lays text out a glyph at a time and can’t form Sinhala vowel signs or conjuncts, so shape_text.py shapes the title with HarfBuzz and hands Blender the outlines. generate_logo.py builds the plank sign and build_logo.py finishes it.' },
      { title: 'Sounds of the yard', text: 'find_sounds.py found CC0 recordings on Freesound: breaking pots, a fuse, explosions, coins, a conch, rope firecrackers, a Sri Lankan street market and the koel. build_audio.py synthesises the shimmer, slide whistle, swish, heartbeat and tick.' },
    ],
    challenges: [
      { title: 'Skill that can’t change the pot', icon: 'Target', problem: 'The swing needed to feel skilful, but a fair game can’t let timing change what’s inside a pot.', solution: 'The board is dealt and sealed before the striker moves. The PERFECT and GREAT ring only changes the swing, and the help screen says that no timing changes the result.' },
      { title: 'Cash-out timing', icon: 'Coins', problem: 'If cashing out at the right moment paid better, the advertised return would be wrong for most players.', solution: 'The ladder is a martingale, so every stopping point returns 96% on average, and the tests and the simulator check it for every mode.' },
      { title: 'Portrait on every screen', icon: 'Ruler', problem: 'A portrait-first game still gets opened on tablets, foldables and desktop windows.', solution: 'The UI scales portrait-first with safe areas and size classes, a layout sweep test checks every screen for overlaps and clipped labels, and screenshot tests capture every screen on nine device shapes.' },
    ],
    stack: ['Unity 6 · URP', 'C#', 'UI Toolkit', 'Blender (Python)', 'HarfBuzz', 'HMAC-SHA256 fairness', '.NET RTP simulator', 'WebGL · Windows'],
    learned: [
      'A betting game can be loud with its drama and strict with its maths at the same time: the KA-BOOM is big, but the ladder is exact.',
      'Pricing the ladder as a martingale turned cash-out timing into a matter of taste, which is fairer and much easier to explain.',
      'Rebuilding a web game in Unity was the moment to put the rules in one pure C# package that the game and the provider share.',
    ],
    credits: 'The striker, the elder and the crowd are built on KayKit Adventurers and Character Animations by Kay Lousberg (CC0). The music is by Kevin MacLeod (CC BY 4.0) with a CC0 recording from Freesound, the sounds come from Freesound creators (CC0), Kenney (CC0) and Gregor Quendel (CC BY 4.0), and the fonts are Titan One, Nunito and Noto Sans Sinhala (OFL). The yard, the pots, the logo, the interface skin, the icons and several sounds were made for the game. Everything is credited on the in-game About screen.',
  },
  /* ═══════════════════════════════ DERBY KINGS ═══════════════════════════════ */
  {
    slug: 'horse-racing',
    title: 'Derby Kings',
    tagline: 'Read the race card, back a horse and watch six runners race a 3D course that’s filmed like a live sports broadcast.',
    accent: '#f7c331',
    accent2: '#3fd0ff',
    orientation: 'portrait',
    facts: [
      { label: 'Engine', value: 'Unity 6 (URP)' },
      { label: 'Platforms', value: 'Android · WebGL · Windows' },
      { label: 'Genre', value: 'Horse racing · betting' },
      { label: 'Orientation', value: 'Portrait, mobile-first' },
      { label: 'Role', value: 'Solo developer' },
      { label: 'Year', value: '2026' },
    ],
    links: [{ label: 'Play in the browser', href: `${SHOWCASE}/derby-kings` }],
    pitch: [
      'Derby Kings started out as Horse Racing Elite, a browser horse race in my Next.js arcade. This version is a complete rebuild in Unity 6, presented like a premium sports broadcast. There are glass panels, a LIVE bug, a race tracker, lower thirds and live commentary over a realistic course with real skies and turf, in day, golden hour, dusk or floodlit night.',
      'A race day is a session of 5 to 20 races. Each race card draws a track, a distance, the going and six runners, and every runner has a running style, recent form, a rating and a price. You can back a horse to WIN, PLACE or SHOW, or name the first two in a FORECAST, and a camera director films the race. In the arcade, every paid race is drawn and settled by the game provider, and in Arenas up to eight players bet in the same 30-second window and watch the same race.',
    ],
    pillars: [
      { title: 'Broadcast, not cartoon', text: 'It looks and sounds like race day on TV, with a tracker, lower thirds, live calls and a director cutting between cameras.' },
      { title: 'A film of a decided result', text: 'The finishing order is drawn first, and the 3D race is filmed from it, so no frame rate or physics hiccup can change who wins.' },
      { title: 'One rulebook, two places', text: 'The same C# race rules run the offline demo on your phone and the paid races on the game provider.' },
    ],
    loop: [
      { title: 'Read the card', text: 'Open the next race and check the track, the going, each horse’s form and rating, and the price.' },
      { title: 'Fill the slip', text: 'Add up to four bets, one per market (WIN, PLACE, SHOW or FORECAST), and set the stake with the chips.' },
      { title: 'Watch the race', text: 'Six runners break from the stalls while the director cuts between cameras. SKIP takes you straight to the last furlong.' },
      { title: 'Collect', text: 'The official result shows the distances (a nose, a head, lengths) and the prices, and your winning bets are paid out.' },
    ],
    features: [
      { icon: 'Video', title: 'Camera director', text: 'Gate, chase, tracking, aerial, head-on and finish shots are cut automatically, or you can lock the camera you like.' },
      { icon: 'Gauge', title: 'Race physics', text: 'A smoothed pace model with a break from the stalls. Front-runners, stalkers and closers hold their lines and give way, the gallop matches the stride, and close finishes go to a photo.' },
      { icon: 'Sunrise', title: 'Four kinds of light', text: 'The same course under a bright day, golden hour, dusk or floodlit night, with skies and turf from Poly Haven.' },
      { icon: 'Ticket', title: 'Four markets', text: 'WIN, PLACE (top two), SHOW (top three) and FORECAST (the first two in order), with up to four bets on one slip.' },
      { icon: 'Users', title: 'Arenas', text: 'Rooms for 2 to 8 players with an invite code and an optional password, a synced 30-second betting window, a leaderboard and a daily bounty for three wins.' },
      { icon: 'Lock', title: 'Sealed demo wallet', text: 'The play balance and the next seed are sealed on the device, so they can’t be edited, and play credits only top up once they run out.' },
    ],
    shots: [
      { file: 'title', caption: 'Title screen - the 3D logo over the stalls' },
      { file: 'race-day', caption: 'Race day - the next race and the session' },
      { file: 'race-card', caption: 'The race card and bet slip' },
      { file: 'the-off', caption: 'And they’re off - the chase camera' },
      { file: 'finish', caption: 'The finish camera at the line' },
      { file: 'result', caption: 'The official result, with distances and prices' },
      { file: 'create-arena', caption: 'Creating an arena for friends' },
    ],
    role: [
      'I designed the race card, the four markets, the pricing and how Arenas work.',
      'I programmed the gameplay and every screen in C#, building the UI in code with UI Toolkit.',
      'I wrote the race rules as a standalone C# package that the game provider also compiles and runs.',
      'I built the Blender Python pipeline that makes the horse and its rig, the jockey, the course kit, the 3D logo and the rendered icons.',
      'I also made the broadcast skin and the audio mix in Python, the device screenshot tests and the race simulator that checks the maths.',
    ],
    tech: [
      { title: 'Rules outside the engine', text: 'The race card, the race engine, the classic race, the race film and the random numbers live in Shared/RacingCore, a pure C# package with no Unity in it. The client runs it for the offline demo, and the provider runs the same files as the authority for paid races.' },
      { title: 'The race is a film', text: 'The provider draws the finishing order in proportion to each runner’s chance and settles the bet. RaceFilm then turns that order into a race to watch, and a test that runs 20,000 races checks that the film always keeps the drawn order.' },
      { title: 'Priced at 95%, then checked', text: 'Every price returns 95% (a 5% margin), from 1.05 up to 500. A .NET simulator checks every price on 20,000 cards, checks the finishing draw against the computed chances over 2,000,000 draws, and soaks the engine with 5,000,000 random bets.' },
      { title: 'Arenas over SignalR', text: 'A small SignalR JSON hub client runs over the build’s own WebSocket transport. In an arena, the provider draws each race’s seed and runs the original six-horse race, and every client films the same race from that seed.' },
    ],
    pipeline: [
      { title: 'A horse built in Blender', text: 'build_horse.py takes Quaternius’ CC0 horse, rigs it for a stride-matched gallop and adds the jockey in silks and the numbered saddle cloth.' },
      { title: 'The course kit', text: 'build_course.py makes the track, rails, stands and finish post, dressed with Kenney trees and Poly Haven skies and turf. The logo, a gold shield with a racehorse at full stretch and a jewelled crown, is modelled in Blender too.' },
      { title: 'Broadcast skin & sound', text: 'The glass panels, scrims and racing icons are drawn in Python, in Chakra Petch and Barlow. The music is Rossini’s William Tell finale and Kevin MacLeod tracks, under real gallop and crowd recordings, and the bugle call and the photo-finish shutter are synthesised.' },
    ],
    challenges: [
      { title: 'The same race on every device', icon: 'Gauge', problem: 'A race decided by the 3D physics would play out differently on a slow phone than on a fast laptop.', solution: 'The result is drawn first and the race is only a film of it. The film test makes sure the horses always cross the line in the drawn order, whatever the frame rate.' },
      { title: 'Matching the old arenas', icon: 'Repeat', problem: 'Arenas had to behave exactly like the rooms in the original web game, which players already knew.', solution: 'I ported the original six-horse race to C# and compared its finishing orders against the old JavaScript with a script, and I carried over the room rules: the skip penalty, the early-exit fine, end votes and end requests.' },
      { title: 'A broadcast UI that fits', icon: 'Tv', problem: 'A portrait broadcast UI has to fit tall phones, flip and fold covers, and tablets.', solution: 'A PlayMode test plays through the title, home, race card, race, result, Arenas and every menu on 11 screen shapes and saves each screen, so layout problems show up as pictures.' },
    ],
    stack: ['Unity 6 · URP', 'C#', 'UI Toolkit', 'Blender 5.2 (Python)', 'SignalR · WebSocket', '.NET race simulator', 'WebGL · Android'],
    learned: [
      'Treating the 3D race as a film of a known result made the whole game simpler to test and impossible to cheat.',
      'Porting an old game’s rules is only finished when you can prove the new one gives the same answers.',
      'A broadcast look comes from lots of small things on screen at once: a tracker, lower thirds, live calls and well-timed camera cuts.',
    ],
    credits: 'The horse is Quaternius’ (CC0), the trees are Kenney’s (CC0), and the skies and turf come from Poly Haven (CC0). The music is Rossini (public domain) and Kevin MacLeod (CC BY 4.0), the sounds come from BigSoundBank, OpenGameArt and Kenney, and the fonts are Barlow and Chakra Petch (OFL). The logo, jockey, course and interface were made for the game, and everything is credited on the in-game About screen.',
  },

  /* ═══════════════════════════════ NITRO NIGHTS ═══════════════════════════════ */
  {
    slug: 'car-racing',
    title: 'Nitro Nights',
    tagline: 'A live night race on TV: twelve Blender-built cars, five red lights and a 30-second window to lock in your bet before they go out.',
    accent: '#ff8a1f',
    accent2: '#2f8bff',
    orientation: 'portrait',
    facts: [
      { label: 'Engine', value: 'Unity 6 (URP)' },
      { label: 'Platforms', value: 'Android · WebGL · Windows' },
      { label: 'Genre', value: 'Car racing · betting' },
      { label: 'Orientation', value: 'Portrait, mobile-first' },
      { label: 'Role', value: 'Solo developer' },
      { label: 'Year', value: '2026' },
    ],
    links: [{ label: 'Play in the browser', href: `${SHOWCASE}/nitro-nights` }],
    pitch: [
      'Nitro Nights started out as Ready To Race Unlimited, the car racing game in my Next.js arcade. I rebuilt it in Unity 6 to look like a live night race on TV, with neon colours, dark carbon panels and Russo One lettering. During the race there’s a LIVE tag, a timing tower, five red start lights, a lap counter, a speedo and a commentary ticker on screen.',
      'A Quick race session runs 5 to 20 races, and each one opens a 30-second betting window. The race card draws one of four circuits, dry, hot, damp or wet weather, and a grid of six cars with their form, rating, speed, acceleration and handling. You pick a car, choose a market, tap a chip and lock in your bet, and then it’s lights out. In the arcade, every paid race is drawn and settled by the game provider.',
    ],
    pillars: [
      { title: 'Live TV, not a menu', text: 'Every screen is styled like a night race broadcast, from the timing tower to the podium board.' },
      { title: 'Bet against the clock', text: 'A 30-second window before every race keeps the pace up, whether you play on your own or in an arena.' },
      { title: 'Same rules everywhere', text: 'One C# rules package runs the offline demo and the provider’s paid races, so the two can never disagree.' },
    ],
    loop: [
      { title: 'Start a session', text: 'Press PLAY and start a Quick race session of 5 to 20 races, or join friends in an Arena.' },
      { title: 'Read the card', text: 'Check the circuit, the weather and each car’s form, rating, speed, acceleration and handling while the clock runs down.' },
      { title: 'Lock the bet', text: 'Pick a market and a car, type a stake or tap a chip (25, 50, 100, 250 or ALL IN), then confirm and lock it.' },
      { title: 'Lights out', text: 'Five red lights, then the race. The podium board shows the time gaps, and you can go to the next race, replay it or head home.' },
    ],
    features: [
      { icon: 'Flag', title: 'Four circuits', text: 'Thunder Circuit in a storm, Sunset Speedway at golden hour, Neon City at night and Desert Oval at noon, with races of 2, 3 or 4 laps.' },
      { icon: 'Tv', title: 'TV director', text: 'The TV, chase, heli, onboard, head-on and finish cameras are cut automatically, or you can pick one yourself.' },
      { icon: 'Mic', title: 'Live calls', text: 'The commentary ticker calls overtakes, the final lap and wheel-to-wheel finishes as they happen.' },
      { icon: 'Hash', title: 'Five markets', text: 'WIN, TOP 2, PODIUM, FORECAST (the first two in order) and NUMBERS, where you bet on the winner’s number being odd or even, high or low.' },
      { icon: 'Wind', title: 'Weather & effects', text: 'Smoke, rain spray, nitro and under-glow, on dry, hot, damp or wet tracks.' },
      { icon: 'Users', title: 'Arenas', text: 'Rooms with an invite code and a password, a synced 30-second window on the classic six-car grid, a leaderboard and a 1,500 daily bounty for three wins.' },
    ],
    shots: [
      { file: 'title', caption: 'Title screen - the 3D logo over the grid' },
      { file: 'home', caption: 'Home - Quick race, Arenas and the daily bounty' },
      { file: 'race-card', caption: 'Picking a car on the race card' },
      { file: 'start-lights', caption: 'Five red lights on the grid' },
      { file: 'desert-oval', caption: 'Desert Oval in the wet' },
      { file: 'final-lap', caption: 'Neon City - into the final lap' },
      { file: 'arena-bet', caption: 'Betting in an arena with friends' },
    ],
    role: [
      'I designed the race card, the five markets, the betting window and the arena rules.',
      'I programmed the gameplay and every screen in C#, building the UI in code with UI Toolkit.',
      'I wrote the race rules as a standalone C# package that the game provider also compiles and runs.',
      'I built the Blender Python pipeline that makes eight of the twelve cars, the circuit kit and the 3D logo.',
      'I also synthesised the engine sounds in Python, wrote a script that generates the stylesheet, and built the device screenshot and camera tour tests.',
    ],
    tech: [
      { title: 'Rules outside the engine', text: 'The race card, the race engine, the classic race, the race film and the garage live in Shared/RacingCore, a pure C# package with no Unity in it. The client runs it for the offline demo, and the provider runs the same files for paid races.' },
      { title: 'The race is a film', text: 'The client sends the card seed, the bet and the price it showed. The provider draws the finishing order and settles the bet, and the 3D race is just a film of that order, so it can’t decide anything.' },
      { title: 'Synthesised engines', text: 'The V8 loops at idle and full revs, the roar of the field, launches, fly-bys, tyre screech, nitro and the start-light beeps are all generated by a Python script rather than recorded.' },
      { title: 'A generated stylesheet', text: 'build_uss.py writes the game’s UI Toolkit stylesheet, so the panels, chips and buttons share one set of sizes and colours across ten screen shapes.' },
    ],
    pipeline: [
      { title: 'Twelve cars, one rig', text: 'build_cars.py makes eight bodies (hyper, wedge, GT, tuner, muscle, prototype, rally and fastback GT) and brings four Quaternius cars onto the same rig, with wheels, glass, lights, liveries and race numbers.' },
      { title: 'A whole circuit kit', text: 'build_circuit.py builds the start gantry and lights, grandstands with a crowd, the pit building, control tower, podium, big screens, tyre stacks, light towers, billboards, a city skyline and a blimp.' },
      { title: 'Skin, type & music', text: 'The carbon panels, chips and trophies are drawn in Python, with Kenney icons and Russo One, Racing Sans One and Nunito lettering. Each screen has its own Kevin MacLeod track, under real crowd recordings and Kenney sound effects.' },
    ],
    challenges: [
      { title: 'Running out of time to bet', icon: 'Timer', problem: 'With a 30-second clock, players run out of time halfway through placing a bet.', solution: 'If the clock runs out with a car selected, the bet is locked for you. With nothing selected, you simply watch the race.' },
      { title: 'Judging a TV director', icon: 'Clapperboard', problem: 'A TV director is hard to judge from one playthrough, because the cuts happen fast.', solution: 'A camera tour test photographs a whole race every 1.5 seconds and names each frame after the director’s shot, so I could review the cutting as a strip of images.' },
      { title: 'From 480p phones to tablets', icon: 'Ruler', problem: 'The layout has to work on everything from a 480p phone to flip covers and tablets.', solution: 'A PlayMode test plays through every screen on ten screen shapes and saves the captures, which made layout fixes something I could check rather than guess.' },
    ],
    stack: ['Unity 6 · URP', 'C#', 'UI Toolkit', 'Blender 5.2 (Python)', 'Synthesised audio (NumPy)', 'SignalR · WebSocket', 'WebGL · Android'],
    learned: [
      'Sharing one rules package between two racing games (and the provider) meant fixing a bug once fixed it everywhere.',
      'Synthesising engine sounds gave me loops that line up perfectly with the revs, which recordings never quite did.',
      'Camera work is easier to judge from a contact sheet than from watching the race over and over.',
    ],
    credits: 'Four of the twelve car bodies are Quaternius models (CC0), the icons and most sound effects are Kenney’s (CC0), the crowd recordings are Gregor Quendel’s (CC BY 4.0), the music is Kevin MacLeod’s (CC BY 4.0) and the fonts are Russo One, Racing Sans One and Nunito (OFL). The engines are synthesised and the other cars, the circuit and the logo were made in Blender, with no AI-generated art or audio in the game. Everything is credited on the in-game About screen.',
  },

  /* ═══════════════════════════════ TUG OF WAR ═══════════════════════════════ */
  {
    slug: 'kamba-adeema',
    title: 'Tug of War',
    tagline: 'Kamba Adeema, the Avurudu tug of war, rebuilt in 3D: two chibi village teams, one rope and a bet on every heave.',
    accent: '#ff4b3e',
    accent2: '#3d8bff',
    orientation: 'landscape',
    facts: [
      { label: 'Engine', value: 'Unity 6 (URP)' },
      { label: 'Platforms', value: 'Android · WebGL · Windows' },
      { label: 'Genre', value: 'Tug of war · bet per heave' },
      { label: 'Orientation', value: 'Landscape' },
      { label: 'Role', value: 'Solo developer' },
      { label: 'Year', value: '2026' },
    ],
    links: [{ label: 'Play in the browser', href: `${SHOWCASE}/tug-of-war` }],
    pitch: [
      'Kamba adeema (කඹ ඇදීම, "pulling the rope") is the tug of war played at every Avurudu fair in Sri Lanka. It started as a three.js game in my Next.js arcade, and this is its Unity 6 rebuild. Two teams of chibi villagers, Yati Pila in red and Uda Pila in blue, heave on a village pitch at dusk in front of tiered stands full of villagers waving flags, filmed side-on like a sports broadcast.',
      'You bet on each heave. Eight grips are drawn per heave, the side with more grips drags the rope, and the first team to pull the red ribbon seven marks over its line wins the match. YATI or UDA pays 1.92×, DRAW pays 3.55× and POWER pays 27.5× when your side wins the heave by three or more, all at a 97% return. In the arcade, every paid heave is drawn and settled by the game provider.',
    ],
    pillars: [
      { title: 'A festival, not a casino', text: 'Drummers, lanterns, a pahana oil lamp and a cheering village crowd make it feel like Avurudu first and a betting game second.' },
      { title: 'Eight fair coins', text: 'Every heave is eight independent, fair grips, so both sides are priced exactly the same and the maths has a closed form.' },
      { title: 'Sealed before the first heave', text: 'Each demo match is sealed with a hashed seed before it starts, and History lets you re-draw every heave once it’s over.' },
    ],
    loop: [
      { title: 'Pick a card', text: 'Tap YATI or UDA, DRAW, or POWER under your side’s card. Your pick stays on the card, so the next heave is one tap.' },
      { title: 'Set the stake', text: 'Use MIN, ½, 2× or MAX, or type a stake. AUTO repeats your bet 5, 10 or 25 times, and TURBO speeds up the pull.' },
      { title: 'HEAVE!', text: 'Press HEAVE! or swipe down. The grips light up one by one, the rope moves and you’re paid straight away. Tapping the ground cheers your side on.' },
      { title: 'Seven marks', text: 'The first team to drag the ribbon seven marks wins. The match seed is revealed and the next match seals itself after a short countdown.' },
    ],
    features: [
      { icon: 'Tent', title: 'Village arena at dusk', text: 'A packed-earth strip with a chalk line, marker flags, a red-and-blue barrier, tiered stands, lanterns, drummers and palms under a violet-to-gold sky.' },
      { icon: 'PartyPopper', title: 'A crowd that reacts', text: '222 low-poly villagers in sarees, sarongs and banians wave team flags and Sri Lankan flags and cheer every heave.' },
      { icon: 'Link', title: 'Rope physics', text: 'The rope runs on a damped spring, and every puller leans on a spring of their own, kicked by the strain, each grip, each slip and the heave.' },
      { icon: 'Frown', title: 'Match-end reactions', text: 'The rope drops, the winners face the camera and jump with their fists up, and the losers slump to the ground and cry.' },
      { icon: 'Candy', title: 'Candy 3D interface', text: 'Glossy slab buttons with a lip that sinks when pressed, jelly pick cards and cream panels under ribbons, all in Baloo 2, with big touch targets.' },
      { icon: 'Flame', title: 'Pahana loading screen', text: 'A brass oil lamp whose seven wicks, one for each mark, light up as the game loads.' },
    ],
    shots: [
      { file: 'loading', caption: 'Loading - the pahana’s seven wicks' },
      { file: 'title', caption: 'Title screen over the village arena' },
      { file: 'bet-dock', caption: 'The bet dock between heaves' },
      { file: 'power-bet', caption: 'A POWER bet on Uda Pila' },
      { file: 'grips', caption: 'The grips lighting up one by one' },
      { file: 'big-heave', caption: 'A big heave, paid at once' },
      { file: 'match-over', caption: 'Match over - Uda Pila win' },
    ],
    role: [
      'I designed the betting cards, the paytable, the stamina rule and the match flow.',
      'I programmed the gameplay and every screen in C#, building the UI in code with UI Toolkit.',
      'I wrote the rules and the HMAC draw as a standalone C# package that the game provider also compiles and runs.',
      'I built the Blender Python pipeline that makes the arena, the 222-strong crowd, the villagers and their tug-of-war moves, the rope and the 3D logo.',
      'I also built the UI skin and icons in Python, found and mixed the Avurudu sounds, and wrote the fairness, layout and device screenshot tests.',
    ],
    tech: [
      { title: 'Rules in one place', text: 'The grips, marks, stamina, paytable and HMAC draw live in a pure C# package with no Unity references. The client runs it for the offline demo, and the game provider compiles the same files as the authority for paid heaves.' },
      { title: 'Closed-form maths', text: 'The swing (Yati grips minus Uda grips) is exactly a shifted Binomial(8, ½), so every bet’s price comes from a formula rather than a simulation. A .NET simulator then checks each bet’s return over real matches.' },
      { title: 'The demo seal', text: 'Before the first heave, a match is sealed with the SHA-256 of a secret seed and the hash of a fresh blockchain block. Each heave’s grips are HMAC-SHA256 of the seed, the client seed, the block hash and the heave number, and the seed is revealed when the match ends.' },
      { title: 'One draw per heave', text: 'The backend owns the match and a strictly increasing nonce, so leaving in the middle of a heave can never replay the same grips. A fairness test checks it, along with the two sides being symmetric.' },
    ],
    pipeline: [
      { title: 'A village from scripts', text: 'build_arena.py makes the pulling strip, marker flags, barrier, tiered stands, pandals, lantern poles, drummers’ stands, the pahana, palms, bunting and stalls, and build_crowd.py fills the stands with 222 villagers.' },
      { title: 'Villagers & their moves', text: 'build_villagers.py dresses KayKit characters in sarongs, banians, headbands and sarees, and animates Ready, Strain, Heave, Haul, Dragged, Slip and Fall with IK on the KayKit rig.' },
      { title: 'The sounds of Avurudu', text: 'A script found CC0 recordings on Freesound: shehnai and drums, dholak, tabla, a conch, the koel and rathinga firecrackers, cut and levelled in Python. The grunts, rope burn and claps are synthesised.' },
    ],
    challenges: [
      { title: 'Tired teams, honest odds', icon: 'Scale', problem: 'Tired teams should feel weaker, but changing the odds mid-match would make the prices dishonest.', solution: 'Stamina only changes how far the rope moves. A spent team that loses a heave by two or more is dragged double, but the odds of every heave stay exactly the same.' },
      { title: '222 villagers on a cheap phone', icon: 'Users', problem: 'A crowd of 222 animated villagers is a lot for a low-end phone.', solution: 'A performance governor drops the crowd and the effects when the frame rate falls, so the heave itself stays smooth.' },
      { title: 'A landscape game on upright phones', icon: 'Smartphone', problem: 'It’s a landscape game, but people open it on phones held upright and in portrait browser windows.', solution: 'Phones auto-rotate between the two landscape sides, a portrait window shows a turn-your-phone card, and a layout sweep test checks every screen from 1:1 to 21:9 for clipping and overlap.' },
    ],
    stack: ['Unity 6 · URP', 'C#', 'UI Toolkit', 'Blender 5.2 (Python)', 'HMAC-SHA256 fairness', '.NET RTP simulator', 'WebGL · Android'],
    learned: [
      'A cultural game lives or dies on the details: the conch, the koel, the pahana and the clothes do as much as the gameplay.',
      'Keeping stamina away from the odds let the game have drama without making the maths dishonest.',
      'Springs are a cheap way to make ropes and bodies look physical without a full physics simulation.',
    ],
    credits: 'The villagers are built on KayKit characters and animations (CC0), the Sri Lankan flag is public domain, the font is Baloo 2 (OFL), the recordings come from Freesound creators (CC0) and the crowd from Gregor Quendel (CC BY 4.0), with Kenney sound effects (CC0). The arena, crowd, rope, logo and the pullers’ moves were made for the game in Blender, with no AI-generated art or audio. Everything is credited on the in-game About screen.',
  },
  /* ═══════════════════════════════ AETHER DYNASTY ═══════════════════════════════ */
  {
    slug: 'aether-dynasty',
    title: 'Aether Dynasty',
    tagline: 'Take on Mount Olympus with up to 46,656 ways to win, in a cascading slot where the gods themselves step in to help.',
    accent: '#f7c948',
    accent2: '#7cc4ff',
    orientation: 'portrait',
    facts: [
      { label: 'Engine', value: 'Unity 6 (URP)' },
      { label: 'Platforms', value: 'Android · WebGL · Windows' },
      { label: 'Genre', value: 'Cascading ways slot' },
      { label: 'Orientation', value: 'Portrait, mobile-first' },
      { label: 'Role', value: 'Solo developer' },
      { label: 'Year', value: '2026' },
    ],
    links: [{ label: 'Play in the browser', href: `${SHOWCASE}/aether-dynasty` }],
    pitch: [
      'Aether Dynasty started out as a browser slot in my Next.js arcade. This version is a complete rebuild as a proper mobile game in Unity 6. It’s designed portrait-first so you can play it on your phone with one hand, and it has chunky, toy-like buttons, Greek key borders and three playful 3D gods, Zeus, Athena and Aphrodite, who stand above the reels and react when you tap them.',
      'Behind the cartoon look, it’s a proper ways slot. There are six stone reels that start with 3 rows and grow to 6 (going from 729 to 46,656 ways to win). Winning symbols shatter and new ones drop in, golden frames turn into wilds, and once the board is full you get a storm of free games with a multiplier that keeps climbing.',
    ],
    pillars: [
      { title: 'Playful, not casino', text: 'Bright, toy-box style art and gods with real personality, so it feels like a game first and a slot second.' },
      { title: 'One-thumb mobile', text: 'A portrait layout with big buttons, and everything you need is within reach of your thumb in the bottom third of the screen.' },
      { title: 'Provably honest', text: 'The return to player is measured rather than guessed, the randomness is unbiased, and anyone can check demo rounds after they’ve played them.' },
    ],
    loop: [
      { title: 'Stake & spin', text: 'Choose your stake and spin the six stone reels. Each reel starts with 3 rows, which gives 729 ways to win.' },
      { title: 'Shatter & cascade', text: 'Wins pay from left to right on reels next to each other. Winning symbols shatter and new ones fall into their place.' },
      { title: 'Grow the board', text: 'Every reel that’s part of a win grows by one row. Golden frames turn into WILDs with a counter, and they keep paying until it runs out.' },
      { title: 'Summon the storm', text: 'Fill the board to 46,656 ways and you trigger 8 storm free games with a rising multiplier and the Golden Treasure.' },
    ],
    features: [
      { icon: 'Zap', title: 'Divine interventions', text: 'Zeus, Athena and Aphrodite can step in on any spin to help you out, and if you fill the board completely, Zeus’s Wrath goes off.' },
      { icon: 'Landmark', title: 'Expanding reels', text: 'The reels grow from 3 to 6 rows, which can take the board from 729 to 46,656 ways in a single chain of wins.' },
      { icon: 'Image', title: 'Golden frames', text: 'When a framed symbol wins, it turns into a WILD with a count of ×1 to ×3, and the count goes down with every win it’s part of.' },
      { icon: 'CloudLightning', title: 'Storm free games', text: 'You get 8 free games that start with 4 rows, and the multiplier goes up on every winning spin.' },
      { icon: 'Repeat', title: 'Autoplay & turbo', text: 'Autoplay you can set up the way you like, with options to stop on free games or big wins, plus turbo spins if you want things faster.' },
      { icon: 'ScrollText', title: 'Round history', text: 'Every round is listed with its stake, how much it paid and the hash that proves the result was fixed before you spun.' },
    ],
    shots: [
      { file: 'home', caption: 'Title screen - the three gods on Olympus' },
      { file: 'board', caption: 'The opening board - six reels, 729 ways' },
      { file: 'divine-win', caption: 'Divine Win celebration' },
      { file: 'zeus-wrath', caption: 'Perfect board - Zeus’s Wrath' },
      { file: 'autoplay', caption: 'Autoplay with stop conditions' },
      { file: 'how-to-play', caption: 'In-game rules' },
    ],
    role: [
      'I designed the game, including how the board grows, how the gods step in, what triggers the free games and the paytable.',
      'I programmed the gameplay and the UI in C#, building every screen in code with UI Toolkit.',
      'I wrote the slot engine and random number generator as a standalone C# package, which the game provider also compiles and uses.',
      'I built a procedural art pipeline in Blender Python that creates the gods, symbols, logo, skies and temple.',
      'I also handled the audio mixing, the test that takes screenshots on different devices, and the RTP simulator.',
    ],
    tech: [
      { title: 'Rules outside the engine', text: 'The slot rules and random number generator live in a separate C# package (com.aetherdynasty.core) that doesn’t depend on Unity at all. The same code runs in the game’s demo mode and on the game provider for real rounds, so the two can never get out of sync.' },
      { title: 'Code-built UI', text: 'There’s no hand-built scene. A director script builds the 3D stage, the screens and the HUD while the game runs, using UI Toolkit and styled from a single USS stylesheet. That meant supporting eight different device layouts was a styling job rather than building eight separate scenes.' },
      { title: 'Measured, not guessed, RTP', text: 'A .NET simulator plays tens of millions of rounds. The declared return is 94.1%, and three runs of 10 million rounds came out at 94.21%, 94.30% and 93.80%. About a third of rounds pay something, and free games come up roughly once every 193 spins.' },
      { title: 'Provably fair demo', text: 'Demo rounds use HMAC-SHA256(serverSeed, clientSeed:nonce:block) with rejection sampling, never a simple modulo, so there’s no bias. You’re shown the hash of the seed before you play, and the seed itself is revealed in your History.' },
    ],
    pipeline: [
      { title: '3D gods from a kit', text: 'build_gods.py takes KayKit characters and turns them into Zeus, Athena and Aphrodite, adding Greek props, recoloured textures and six animations (Idle, Summon, Celebrate, Wave, Jump and Hit).' },
      { title: 'Everything else, scripted', text: 'The medallion symbols, the logo, two skies, the temple, the gems, the WILD and the golden frame are all generated by Blender Python scripts, so any of them can be rebuilt with one command.' },
      { title: 'UI kit & sound', text: 'Buttons and paper cards from the Kenney UI Pack, lettering in Lilita One and Fjalla One, and music and sound effects put together from Kenney and OpenGameArt packs by a Python build script.' },
    ],
    challenges: [
      { title: 'Foldables, flips and tablets', icon: 'Ruler', problem: 'Even though it’s designed for phones first, it still has to look right on foldables, flip phones and tablets.', solution: 'A PlayMode test captures the loading, home, rules, game, spin, big win and autoplay screens on 8 device profiles every time it runs, so layout problems show up as images I can look at, not as bug reports.' },
      { title: 'Demo money that teaches', icon: 'Coins', problem: 'If demo money never runs out, players learn nothing about the real odds.', solution: 'Demo losses stay lost. When your balance can’t cover the minimum stake, the game offers you a refill. Measured over 21 million rounds, it pays back about 95%.' },
      { title: 'Leaving Firebase', icon: 'Cloud', problem: 'The old web version relied on Firebase, which tied it to one host.', solution: 'I removed Firebase completely. Single-player now runs on the device, and real rounds go through the game provider’s audited random number generator.' },
    ],
    stack: ['Unity 6 · URP', 'C#', 'UI Toolkit', 'Blender 5.2 (Python)', '.NET RTP simulator', 'HMAC-SHA256 fairness', 'WebGL · Android'],
    learned: [
      'Keeping the game rules in a plain C# package was the best decision I made, because this game has to run in two different places.',
      'Simulating millions of rounds is the only honest way to state a return to player.',
      'Generating assets with scripts makes it cheap to change the art direction. I rebuilt the gods several times.',
    ],
    credits: 'It only uses free CC0, CC-BY and OFL assets (from KayKit, Kenney, game-icons.net, OpenGameArt and Google Fonts), and they’re all credited on the in-game About screen. There’s no AI-generated art or audio anywhere in the game.',
  },

  /* ═══════════════════════════════ VOID ARMADA ═══════════════════════════════ */
  {
    slug: 'void-armada',
    title: 'Void Armada',
    tagline: 'Battleship set among the asteroids. It’s a space marine fleet battle you can play on your phone or in a browser.',
    accent: '#ffd23f',
    accent2: '#a46bff',
    orientation: 'landscape',
    facts: [
      { label: 'Engine', value: 'Unity 6 (URP)' },
      { label: 'Platforms', value: 'WebGL · Windows · Android/iOS' },
      { label: 'Genre', value: 'Turn-based naval strategy' },
      { label: 'Modes', value: 'vs AI · Play a friend' },
      { label: 'Role', value: 'Solo developer' },
      { label: 'Year', value: '2026' },
    ],
    links: [{ label: 'Play in the browser', href: `${SHOWCASE}/void-armada` }],
    pitch: [
      'Void Armada is a landscape rebuild of the Battleship game from Family Games, reimagined as a space marine fleet battle. Both 10×10 grids are on screen at the same time, asteroid fields block some of the cells, and every hit lands with pop-art HIT! and SUNK! stickers, giving it the bright, chunky feel of games like BattleTabs.',
      'Instead of taking one shot per turn, you spend energy on five different weapon systems. You lock onto a target and then hit FIRE!. The server is in charge of the game. In the arcade, the game provider places the fleets, runs the AI and settles the bet, and the Unity client just draws whatever state it’s sent, which makes every battle cheat-proof.',
    ],
    pillars: [
      { title: 'Readable at a glance', text: 'Both boards are always visible, with big HUD bars and stickers that tell you exactly what just happened.' },
      { title: 'Choices every turn', text: 'The energy system turns "pick a cell" into "pick a weapon, then pick a cell".' },
      { title: 'Server is the referee', text: 'All the rules live on the backend, so single-player and online games play by exactly the same honest rules.' },
    ],
    loop: [
      { title: 'Choose your enemy', text: 'Choose to play against Veteran or Warlord and set your stake. Both fleets are placed around the asteroid sectors for you.' },
      { title: 'Charge', text: 'Your energy builds up every turn, and with every hit or ship you sink.' },
      { title: 'Strike', text: 'Fire the Plasma Lance for free, or spend energy on a barrage, railgun, scan or shield, and then hit FIRE!.' },
      { title: 'Sink the fleet', text: 'When you score a hit, you get to fire again. The first commander to sink the other fleet wins the battle and the payout.' },
    ],
    features: [
      { icon: 'Crosshair', title: 'Five weapon systems', text: 'The Plasma Lance is free and lets you fire again on a hit. There’s also an Orbital Barrage that hits in a plus shape, a railgun that sweeps a row or column, a 3×3 scan and a shield that blocks one hit.' },
      { icon: 'Bot', title: 'AI commanders', text: 'Veteran goes after damaged ships and finishes them off, and beating it pays 1.30×. Warlord uses heat-map targeting and special abilities, and beating it pays 1.80×.' },
      { icon: 'Globe', title: 'Play a friend', text: 'Open a private room, send your friend the 4-character code, and the battle starts as soon as they join. It’s free to play, with a move timer and a rematch option.' },
      { icon: 'Orbit', title: 'Asteroid sectors', text: 'Blocked cells change where fleets can hide and how the weapons sweep across the board.' },
      { icon: 'Smartphone', title: 'Always landscape', text: 'If your phone is stuck in portrait, a "virtual landscape" mode rotates the UI and the camera for you, so you don’t have to unlock screen rotation.' },
      { icon: 'Bomb', title: 'Pop-art feedback', text: 'HIT!, FIRE AGAIN! and ENEMY HIT! stickers, a turn timer and a live fleet tracker for both commanders.' },
    ],
    shots: [
      { file: 'menu', caption: 'Main menu' },
      { file: 'how-to-play', caption: 'How to play - fleet, energy and arsenal' },
      { file: 'choose-enemy', caption: 'Choose your enemy - Veteran or Warlord' },
      { file: 'your-turn', caption: 'Your turn - both fleets among the asteroids' },
      { file: 'barrage', caption: 'Aiming an Orbital Barrage' },
      { file: 'fire-again', caption: 'Direct hit - fire again' },
      { file: 'enemy-turn', caption: 'Enemy turn - incoming fire' },
    ],
    role: [
      'I designed the game, including the set of weapons, the energy system and the asteroid rules.',
      'I built the server-side backend in TypeScript, and later moved the game over to the game provider’s staked battle API and SignalR rooms hub.',
      'I built the Unity client in C#, including the UI, camera framing, the lock-target-then-FIRE input and the code that draws the server’s state.',
      'I generated the ship models, commander portraits and logo with Blender Python.',
      'I designed the weapon and impact sounds, and built an autopilot harness for visual testing.',
    ],
    tech: [
      { title: 'Thin client, authoritative server', text: 'The client never holds the rules. It sends what the player wants to do, such as fire, scan or shield, and draws whatever state comes back. The first server was a TypeScript GameDefinition (validated with zod, using REST and WebSocket). The arcade version plays on the game provider, which places the fleets, runs the AI and settles the bet.' },
      { title: 'Virtual landscape', text: 'On native builds, the operating system locks the game to landscape. On the web, the page asks the host to rotate, then goes fullscreen and locks the orientation. If the screen is still held in portrait, the UI is rotated −90° and the camera is rolled 90° to make up for it.' },
      { title: 'One layout for every screen', text: 'The UI is laid out on a canvas of at least 1280×720 at a fixed pixel scale and stays clear of notches and rounded corners. It was tested at 19.5:9, 16:9 and 4:3, on unfolded foldables and in rotated portrait.' },
      { title: 'Rooms over SignalR', text: 'Play a Friend runs on the provider’s /hubs/rooms SignalR hub. It has private rooms you join with a 4-character code, a move timer, a forfeit if you leave, and a rematch once both commanders ask for one.' },
    ],
    pipeline: [
      { title: 'Ships from code', text: 'generate_ships.py builds the five warship classes from a shared kit in Blender, and the same scripts render the portraits and the Void Armada logo.' },
      { title: 'Layered weapon sounds', text: 'tools/build_sfx.py layers free recordings from OpenGameArt with a generated deep bass thump to create each firing and impact sound.' },
      { title: 'Music & fonts', text: 'The music and fonts are free and credited, both on the in-game About screen and in CREDITS.md.' },
    ],
    challenges: [
      { title: 'Getting into landscape', icon: 'Smartphone', problem: 'Mobile browsers won’t reliably rotate a page into landscape.', solution: 'I used three layers of fallback. First the game asks the host app to rotate, then it locks the orientation after the first tap, and if that still doesn’t work it rotates the game itself.' },
      { title: 'Two boards on a short screen', icon: 'LayoutGrid', problem: 'Fitting two full boards and a HUD on a short phone screen.', solution: 'The camera framing keeps the active board between the HUD bars at any screen shape.' },
      { title: 'Checking every battle stage', icon: 'ClipboardList', problem: 'Checking every stage of a battle by hand after each build.', solution: 'An autopilot mode (-autopilot ai -shots <dir>) plays a whole battle against the AI and takes a screenshot of every stage at any window size.' },
    ],
    stack: ['Unity 6 · URP', 'C#', 'Node.js · TypeScript', 'SignalR · WebSocket', 'zod', 'Blender (Python)', 'Python SFX tooling'],
    learned: [
      'Designing the server protocol first meant single-player and multiplayer could share exactly the same code.',
      'On the mobile web, screen orientation is something you have to negotiate, not something you can simply set.',
      'An autopilot that takes screenshots is the cheapest QA team you’ll ever have.',
    ],
    credits: 'The ship models, portraits and logo are all original and made in Blender. The third-party music, sound effects and fonts are free to use and credited in the game and in CREDITS.md.',
  },

  /* ═══════════════════════════════ GLACIER GLIDE ═══════════════════════════════ */
  {
    slug: 'glacier-glide',
    title: 'Glacier Glide',
    tagline: 'Pip’s Downhill Dash is an endless sledding game with blasters, big air jumps and a full shop to spend your coins in.',
    accent: '#5fd4ff',
    accent2: '#ff9a3c',
    orientation: 'landscape',
    facts: [
      { label: 'Engine', value: 'Unity 6 (URP)' },
      { label: 'Platforms', value: 'Android · Windows · WebGL' },
      { label: 'Genre', value: 'Endless runner' },
      { label: 'Release', value: 'Play Store-ready bundle' },
      { label: 'Role', value: 'Solo developer' },
      { label: 'Year', value: '2026' },
    ],
    links: [{ label: 'Play in the browser', href: `${SHOWCASE}/glacier-glide` }],
    pitch: [
      'Glacier Glide is an endless downhill sledding game for phones that you play in landscape. You pick a hero and ride down a winding snowy slope, dodging trees, ice spikes, fences, crevasses and rolling snowballs, while blasting bats, wolves, snow golems and yetis with your blaster.',
      'You can launch off ramps for BIG AIR, then spend your coins and gems on heroes, sleds, hats, trails, blasters and power-ups. Every 3D model and every shop icon in the game is made by a single Blender script.',
    ],
    pillars: [
      { title: 'Easy to pick up', text: 'Drag to steer, tap to jump and hold to fire. The further you go, the faster it gets.' },
      { title: 'Always something to buy', text: 'There’s always something to save up for, with five heroes, ten sleds, seven hats, five trails, four blasters and five power-ups.' },
      { title: 'Come back later', text: 'A reward chest refills every 15 minutes, even while the game is closed.' },
    ],
    loop: [
      { title: 'Gear up', text: 'Choose a difficulty and pick which boosts to bring from your stockpile on the Get Ready screen.' },
      { title: 'Ride', text: 'Steer down an endless slope, jumping over hazards and shooting enemies as it gets faster and faster.' },
      { title: 'Earn', text: 'Collect coins and gems during the run, from enemies you beat, from big air landings and from the distance bonus.' },
      { title: 'Upgrade', text: 'Spend them on heroes, sleds, cosmetics, blasters and upgrades, and then head back out for another run.' },
    ],
    features: [
      { icon: 'Award', title: 'Five heroes with perks', text: 'Pip, Kit the fox, Hoot the owl, Bjorn the polar bear and Yeti Jr each have their own perk that gets stronger over 5 levels.' },
      { icon: 'Crosshair', title: 'Four blasters', text: 'The Snow Blaster, the Icicle Rifle that shoots straight through enemies, the 3-way Frost Shotgun and the rapid-fire Plasma Freezer.' },
      { icon: 'Rocket', title: 'Power-ups', text: 'Shield, Coin Magnet, Double Coins, Rocket (which lets you fly over everything) and Rapid Fire.' },
      { icon: 'Mountain', title: 'Four difficulties', text: 'From Easy to Insane, with speeds from 12 up to 48 m/s. Harder levels have more hazards and bigger rewards as you unlock them.' },
      { icon: 'Gift', title: 'Reward chest', text: 'It refills every 15 minutes in real time with coins, gems and 2 or 3 power-ups.' },
      { icon: 'Clapperboard', title: 'Studio intro', text: 'A Zenitron Gaming startup sequence and a 3D logo that flies in, with a loading bar that tracks real loading work.' },
    ],
    shots: [
      { file: 'get-ready', caption: 'Get Ready - difficulty and boosts' },
      { file: 'coin-run', caption: 'Collecting coins down the run' },
      { file: 'big-air', caption: 'BIG AIR off a kicker ramp' },
      { file: 'double-coins', caption: 'Double Coins power-up' },
      { file: 'wipeout', caption: 'Wipeout - the run summary' },
      { file: 'shop-heroes', caption: 'The shop - heroes and perks' },
    ],
    role: [
      'I designed the game, including the controls, the difficulty curve, the hazards, the enemies and the whole in-game economy.',
      'I programmed the gameplay in C#, including the player controller, combat and the endless track generation.',
      'I built every screen of the uGUI interface in code, including the screen that asks you to rotate your phone.',
      'I made all the 3D models and icons with a single Blender Python generator, and all the sound is generated in code.',
      'I handled the builds and the release, including a Windows installer, an Android APK and a signed bundle for the Play Store.',
    ],
    tech: [
      { title: 'Endless track generation', text: 'A mathematically defined slope, plus a chunk generator that streams hazards, enemies, pickups and scenery in ahead of the player, and gets busier the further you go.' },
      { title: 'Generated, not modelled', text: 'generate_assets.py builds the low-poly heroes, hats, sleds (with 10 paint jobs), blasters, enemies, hazards and scenery, and renders every shop icon with Cycles. The colours are passed to Unity through the material names.' },
      { title: 'Synthesised audio', text: 'There aren’t any audio files at all. The AudioManager generates every sound effect while the game is running.' },
      { title: 'Automated QA', text: 'An autopilot rides down the slope and saves screenshots, a scripted tour tests the chest, shop, upgrades and power-ups, and a responsive check captures 7 screens on 18 different phone, foldable and tablet displays.' },
    ],
    pipeline: [
      { title: 'One Blender script', text: 'Five heroes, seven hats, three sled bodies, four blasters, four types of enemy, coins, gems, power-ups, the chest and all the scenery come from one script, Tools/Blender/generate_assets.py.' },
      { title: 'Command-line builds', text: 'Tools/unity.sh rebuilds the assets, sets up the project and builds the WebGL, Android or Windows version straight from Git Bash.' },
      { title: 'Store package', text: 'A signed App Bundle, debug symbols, the icon, a feature graphic, screenshots, the store listing text and a privacy policy for Google Play.' },
    ],
    challenges: [
      { title: 'Held upright, built sideways', icon: 'Smartphone', problem: 'Someone opening a landscape-only game while holding their phone upright.', solution: 'A "Rotate your phone" screen automatically pauses the run, and on Android browsers the first tap also goes fullscreen and locks the screen to landscape.' },
      { title: 'First-run stutter', icon: 'Gauge', problem: 'The game stuttered on the first run whenever a new model appeared for the first time.', solution: 'The 3D logo’s loading bar tracks real work. Every model is drawn once during the intro, so the first run never stutters.' },
      { title: 'Keeping player progress', icon: 'History', problem: 'Keeping existing players’ progress through a big update.', solution: 'Saves from version 1 are migrated, so gems, sleds and best distance all carry over.' },
    ],
    stack: ['Unity 6 · URP', 'C#', 'uGUI', 'Blender 5.2 (Python + Cycles)', 'Runtime audio synthesis', 'Android · WebGL · Windows'],
    learned: [
      'An in-game economy needs all its numbers in one place. Catalog.cs is where every price and perk lives.',
      'Autopilot screenshots across 18 screen sizes catch layout bugs that testing on one device never would.',
      'Shipping a game means installers, store listings and privacy policies, not just a build.',
    ],
    credits: 'All the 3D models and icons are original and generated in Blender. The fonts are Luckiest Guy (Apache 2.0) and Fredoka (OFL), and all the sound is generated in code.',
  },

  /* ═══════════════════════════════ GLASS BRIDGE ═══════════════════════════════ */
  {
    slug: 'glass-bridge',
    title: 'Glass Bridge',
    tagline: 'One of these two panes will hold. It’s a manga-style crossing game that’s provably fair.',
    accent: '#ff3b4e',
    accent2: '#ffd23f',
    orientation: 'portrait',
    facts: [
      { label: 'Engine', value: 'Unity 6 (URP)' },
      { label: 'Platforms', value: 'Android · WebGL · Windows' },
      { label: 'Genre', value: 'Cash-out risk game' },
      { label: 'Style', value: 'Manga, toon-shaded 3D' },
      { label: 'Role', value: 'Solo developer' },
      { label: 'Year', value: '2026' },
    ],
    links: [{ label: 'Play in the browser', href: `${SHOWCASE}/glass-bridge` }],
    pitch: [
      'Three chibi runners stand at the edge of a gorge. Between them and the platform on the other side is a bridge made of pairs of glass panes. In every pair, one pane is tempered and the other shatters. You choose left or right, the runner at the front jumps, and either the glass holds or someone falls.',
      'Every pane you get past raises your payout, and you can cash out whenever you like, as long as you still have runners left. The whole bridge is locked in before the first step, so every run can be checked afterwards.',
    ],
    pillars: [
      { title: 'Tension in every hop', text: 'A runner in mid-air, the glass creaking, and then either a CRASH or a safe landing.' },
      { title: 'Manga energy', text: 'Speed lines, comic sound-effect lettering, a UI styled like manga panels and cherry blossoms drifting through the gorge.' },
      { title: 'Fair by construction', text: 'It returns exactly 97% at every step, and the bridge is sealed in advance so you can check it.' },
    ],
    loop: [
      { title: 'Stake', text: 'Choose Easy, Normal or Hard (10, 18 or 24 pairs of panes) and set your stake on the stake sheet.' },
      { title: 'Choose a pane', text: 'Pick left or right. Every pair is a fair 50/50.' },
      { title: 'Hold or fall', text: 'If it’s safe, the multiplier goes up. If it breaks, the next runner walks out onto the pane you now know is safe.' },
      { title: 'Cash out or cross', text: 'You can cash out from the third pair onwards, or cross every pair to win the top prize.' },
    ],
    features: [
      { icon: 'AppWindow', title: 'Runtime glass fracture', text: 'Panes shatter outwards from where the runner lands, breaking into real prism-shaped shards.' },
      { icon: 'Footprints', title: 'Procedural animation', text: 'The runners hop, squash, stretch, flail and cheer without a single pre-made animation clip.' },
      { icon: 'LayoutDashboard', title: 'Manga-panel UI', text: 'The UI is built entirely in code, and it rebuilds itself when you rotate the screen, fold or unfold a foldable, use split-screen or switch to a cover display.' },
      { icon: 'TrendingUp', title: 'Live payout ladder', text: 'The multiplier for every step is shown on screen, and you can set it to cash out automatically at a step you choose.' },
      { icon: 'Timer', title: 'Run clock', text: 'There’s a 16-minute timer. If it runs out, your runners walk off and you’re paid at the step you’ve reached.' },
      { icon: 'Settings', title: 'Comfort settings', text: 'Options for vibration, flashing effects and gore, which are saved between sessions.' },
    ],
    shots: [
      { file: 'title', caption: 'Title screen' },
      { file: 'stake-sheet', caption: 'The stake sheet - difficulty, stake and ladder' },
      { file: 'first-pair', caption: 'Pair 1 - left or right?' },
      { file: 'jump', caption: 'Runner 1 jumps' },
      { file: 'crash', caption: 'CRASH - through the glass' },
      { file: 'relay', caption: 'The relay - runner 2 takes over' },
      { file: 'far-side', caption: 'The far side - bridge crossed' },
    ],
    role: [
      'I designed the game and worked out the payout maths, treating three runners as three lives, with a 97% return at every step.',
      'I wrote all the gameplay, world and UI code in C#, and the whole game is built while it runs by a single bootstrap script.',
      'I wrote custom Toon, Glass, Sky, Water and Particle shaders, and the glass shattering effect.',
      'I built a procedural Blender asset generator for the runners, the bridge and the floating islands.',
      'I built the fairness seal and the connection to the game provider.',
    ],
    tech: [
      { title: 'The payout math', text: 'A run reaches pair n if it makes no more than two wrong guesses in n flips. Each step pays 0.97 divided by the chance of reaching it, cut down to four significant figures, so every cash-out point has the same 97% expected return. On Hard, the top payout is 54,060×.' },
      { title: 'Sealed bridges', text: 'The bridge layout is decided before the first step. A seed taken from a blockchain block feeds a Mulberry32 random generator, a SHA-256 commitment of the seed and layout is shown before you start, and the full draw is revealed when the run is settled.' },
      { title: 'No scene authoring', text: 'GameBootstrap builds the world, the director, the UI and the audio while the game runs, behind a manga-style loading screen. The material names are how it talks to Blender: ToonLibrary replaces each imported material with the right toon material.' },
      { title: 'Adaptive camera & UI', text: 'The camera framing adjusts to the screen shape, from tall phones to foldables and desktop windows, and the panel UI rebuilds itself when the display changes shape.' },
    ],
    pipeline: [
      { title: 'Procedural assets', text: 'Blender/build_assets.py creates the runners, bridge, islands, spires, lanterns and props and exports them straight into the Unity project.' },
      { title: 'Shaders', text: 'Hand-written Toon, Glass, Sky, Water and Particle shaders give the game its cel-shaded manga look.' },
      { title: 'Sound & type', text: 'Koto and taiko music, sound effects from Kenney and other Creative Commons sources, and the Bangers, Comic Neue and Dela Gothic One fonts for the manga lettering.' },
    ],
    challenges: [
      { title: 'Drama from a 50/50', icon: 'Drama', problem: 'Making a simple 50/50 choice feel dramatic every single time.', solution: 'The game asks the server for the result while the runner is still in the air. The landing waits for the answer, and if it takes a moment, you see "the glass creaks…".' },
      { title: 'A bridge you can trust', icon: 'Shield', problem: 'Players can’t trust a bridge they never saw being built.', solution: 'A commitment is shown before you play and a fairness card after, so the result can be worked out again and checked.' },
      { title: 'Foldables changing shape', icon: 'Ruler', problem: 'Foldable phones can change shape in the middle of a run.', solution: 'The UI is built in code, so it tears itself down and rebuilds when you rotate, fold or unfold the phone, use split-screen or switch to a cover display.' },
    ],
    stack: ['Unity 6 · URP', 'C#', 'Custom HLSL shaders', 'Blender (Python)', 'SHA-256 commit-reveal', 'Mulberry32 PRNG', 'Android · WebGL'],
    learned: [
      'Pricing every step from one formula keeps the game honest without making it boring.',
      'Procedural animation gave the runners more personality than pre-made animation clips would have.',
      'Building the UI in code pays off the moment someone unfolds their phone.',
    ],
    credits: 'The Blender assets and shaders are all original. Sound effects come from Kenney and others (CC0 and CC-BY 3.0), the music is "koto" by fx10243 and "Taiko drums" by jobro, and the fonts are Bangers, Comic Neue and Dela Gothic One (OFL). The game only uses virtual coins, and there’s no real-money betting.',
  },

  /* ═══════════════════════════════ TIC-TAC-TOE SHOWDOWN ═══════════════════════════════ */
  {
    slug: 'tic-tac-toe-showdown',
    title: 'Tic-Tac-Toe Showdown',
    tagline: 'Three in a row, partner! Noughts and crosses played in a Wild West corral at sunset.',
    accent: '#ff8a3d',
    accent2: '#2ec4b6',
    orientation: 'portrait',
    facts: [
      { label: 'Engine', value: 'Unity 6 (URP)' },
      { label: 'Platforms', value: 'Android · WebGL' },
      { label: 'Genre', value: 'Board / party game' },
      { label: 'Modes', value: 'vs AI · Pass & play · Online' },
      { label: 'Role', value: 'Solo developer' },
      { label: 'Year', value: '2026' },
    ],
    links: [{ label: 'Play in the browser', href: `${SHOWCASE}/tic-tac-toe` }],
    pitch: [
      'This is a complete mobile rebuild of the Tic-Tac-Toe game from Family Games, turned into a Wild West showdown. It’s planks and nails for X against a lasso rope for O, on a wooden board inside a roped-off corral, with swaying cacti, rolling tumbleweeds and mesas in the distance.',
      'It keeps the original online multiplayer, talking to the same server and the same game, so people playing on their phones and people playing on the web end up in the same rooms. On top of that, it adds an outlaw AI, new modes, series play and a quick-draw timer.',
    ],
    pillars: [
      { title: 'A classic, re-dressed', text: 'The rules everyone already knows, with a whole world built around them.' },
      { title: 'Depth for regulars', text: 'Tumbleweed and Big Ranch modes, series, timers and a proper AI to beat, so regular players have plenty to dig into.' },
      { title: 'Play anyone, anywhere', text: 'Play against the AI, pass one phone back and forth with a friend, or go online against people playing on the web.' },
    ],
    loop: [
      { title: 'Pick a showdown', text: 'Choose Classic 3×3, Tumbleweed or 5×5 Big Ranch, and play against the AI, a friend or an online posse.' },
      { title: 'Draw', text: 'Drag to aim and place your mark, with an optional quick-draw timer for each turn.' },
      { title: 'Outsmart', text: 'Use hints and undo, or keep an eye on the flickering mark that’s about to blow away.' },
      { title: 'Win the series', text: 'Play best of 3 or best of 5, with lifetime stats and win streaks.' },
    ],
    features: [
      { icon: 'Crosshair', title: 'Outlaw AI', text: 'Greenhorn, Deputy and Sheriff difficulty levels, powered by alpha-beta search.' },
      { icon: 'TreePalm', title: 'Three modes', text: 'Classic, Tumbleweed (once you have 3 marks on the board, your oldest one blows away) and Big Ranch, a 5×5 board where you need four in a row.' },
      { icon: 'Globe', title: 'Online Posse', text: 'Public and private rooms you can join with a code or an invite link, reactions shown in speech bubbles, rematches and automatic reconnection.' },
      { icon: 'Smartphone', title: 'Every phone shape', text: 'Portrait, square and landscape layouts that switch on the fly, all the way down to the cover screens on flip phones.' },
      { icon: 'Music', title: 'Country soundtrack', text: 'Music for the menu, the match and the quick-draw timer, with wood, rope, whip and coin sounds on every interaction.' },
      { icon: 'Star', title: 'Game feel', text: 'Vibration, screen shake, puffs of dust, a shower of coins and a brass sheriff’s star trophy.' },
    ],
    shots: [
      { file: 'menu', caption: 'Main menu - the corral at sunset' },
      { file: 'setup', caption: 'Showdown setup - mode, AI skill, series, timer' },
      { file: 'classic', caption: 'A classic 3×3 match' },
      { file: 'big-ranch', caption: 'Big Ranch 5×5 - a win' },
      { file: 'tumbleweed', caption: 'Tumbleweed mode' },
      { file: 'online-posse', caption: 'Online Posse - rooms and codes' },
    ],
    role: [
      'I designed the new modes, the series play and the quick-draw timer.',
      'I wrote the rules engine and the alpha-beta AI in pure C#, with unit tests.',
      'I built the network client, a REST and WebSocket port of the web client, plus a SignalR rooms hub for the arcade.',
      'I generated all the 3D assets and UI art in Blender, and built the UI Toolkit interface so it scales to any screen.',
      'I wrote EditMode and PlayMode tests, device screenshot tests and online end-to-end tests.',
    ],
    tech: [
      { title: 'Two multiplayer backends, one game', text: 'On phones and in the standalone web version, it uses the Family Games protocol (REST rooms plus WebSocket with tickets). In the Showcase arcade, it plays on the game provider’s SignalR hub instead. Both feed into the same session object, so the match code doesn’t need to care which one it’s using.' },
      { title: 'Hand-rolled SignalR', text: 'RoomsHubSocket speaks SignalR’s JSON hub protocol over whichever WebSocket the build has, which is the browser’s in WebGL and System.Net.WebSockets everywhere else. It handles pings, backing off between retries and refreshing tokens.' },
      { title: 'Protocol parity', text: 'The message format {type, roomId, seq, ts, payload} and the reconnect approach (starting at 500 ms and doubling up to 30 s, with 10 attempts) match the web client exactly, so web and phone players meet in the same rooms.' },
      { title: 'Tested end to end', text: 'There are unit tests for the rules, the AI’s strength and the protocol parsing, PlayMode tests that take screenshots on 10 device profiles, and an online end-to-end test that plays the Unity game against a Node bot running without a screen.' },
    ],
    pipeline: [
      { title: 'Procedural 3D', text: 'generate_assets.py builds the board, the plank X, the lasso O, the fence, cacti, tumbleweeds, mesas, the sheriff’s star and the app icon in Blender, running without a window.' },
      { title: 'Rendered UI art', text: 'generate_ui_art.py renders the 3D signboard logo, the loading background, the piece medallions and the parchment texture used for the "wanted poster" style UI.' },
      { title: 'Sound & type', text: 'Music by Kevin MacLeod, sound effects from Kenney and OpenGameArt, and the Rye and Arvo fonts for the frontier-style lettering.' },
    ],
    challenges: [
      { title: 'A server that couldn’t change', icon: 'Server', problem: 'The rules on the shared server couldn’t change without breaking the web version of the game.', solution: 'The new modes are only available offline, and online matches use the classic rules that the server controls.' },
      { title: 'Old servers, one-time tickets', icon: 'Ticket', problem: 'Older servers didn’t support one-time WebSocket tickets.', solution: 'If the server returns a 404, the client falls back to the room’s JWT, and it switches to tickets automatically once the server has been updated.' },
      { title: 'Tiny flip-phone covers', icon: 'Smartphone', problem: 'The cover screens on flip phones are tiny.', solution: 'Scaling based on screen density, with an extra fitting factor and a compact layout just for cover screens.' },
    ],
    stack: ['Unity 6 · URP', 'C#', 'UI Toolkit', 'WebSocket · SignalR', 'Alpha-beta AI', 'Blender (Python)', 'Unity Test Framework'],
    learned: [
      'Matching an existing network protocol exactly, byte for byte, is what lets two different clients share one world.',
      'Even tic-tac-toe needs a well-tuned AI. A perfect one isn’t any fun, so the difficulty comes from what it deliberately chooses not to see.',
      'Device screenshot tests turn "does it fit on a Razr cover screen?" into something CI can answer.',
    ],
    credits: 'The Blender models and the icon are original. The music is by Kevin MacLeod (CC BY 4.0), the sound effects come from Kenney (CC0) and OpenGameArt creators (CC0 and CC BY), and the fonts are Rye and Arvo (OFL). Everything is credited on the in-game About screen.',
  },

  /* ═══════════════════════════════ PROPBET ═══════════════════════════════ */
  {
    slug: 'propbet',
    title: 'PropBet',
    tagline: 'A two-seat biplane climbs from an airfield, through the clouds and out into space while the multiplier rises. Cash out before it busts.',
    accent: '#f6b73c',
    accent2: '#3d9bff',
    orientation: 'portrait',
    facts: [
      { label: 'Engine', value: 'Unity 6 (URP)' },
      { label: 'Platforms', value: 'Android · WebGL · Windows' },
      { label: 'Genre', value: 'Crash game · cash-out' },
      { label: 'Orientation', value: 'Portrait, mobile-first' },
      { label: 'Role', value: 'Solo developer' },
      { label: 'Year', value: '2026' },
    ],
    links: [{ label: 'Play in the browser', href: `${SHOWCASE}/propbet` }],
    pitch: [
      'PropBet started out as a 2D canvas crash game in my Next.js arcade. This version is a complete 3D rebuild in Unity 6. A two-seat, open-cockpit biplane waits on the airfield with a pilot in each seat, one for each of your bet panels. It rolls down the runway, lifts off and climbs over farmland and mountains, through the clouds and the stratosphere and out into space, while the multiplier rises until the round busts.',
      'Cash out and your pilot stands up, leaps over the side, free-falls and drifts away under a parachute. In the arcade, it plays on the game provider’s shared crash table, so everyone at the table watches the same flight, with a live list of real players’ bets, and stakes are settled through the operator’s wallet. Offline, it runs the same rules as a demo with a simulated crowd.',
    ],
    pillars: [
      { title: 'Altitude is the multiplier', text: 'The higher the plane climbs, the more it pays, so you can read the odds just by looking out of the cockpit.' },
      { title: 'Your pilot is your bet', text: 'Each bet panel has its own pilot, and cashing out is something you see happen, not just a number that changes.' },
      { title: 'Provably fair', text: 'Every round’s seed hash is shown before take-off and the seed after the bust, so anyone can check the result.' },
    ],
    loop: [
      { title: 'Bet in the countdown', text: 'During the 6-second countdown, stake one or both bet panels, with an optional auto cash-out anywhere from 1.01× to 1,000×.' },
      { title: 'Take off', text: 'The plane rolls down the runway for 1.5 seconds at 1.00× with no cash-out, then lifts off.' },
      { title: 'Climb', text: 'The multiplier rises along e^(0.1·t) from lift-off, reaching 2× after about 7 seconds in the air and 10× after about 23.' },
      { title: 'Cash out or bust', text: 'Cash out on a panel at any moment to get stake × multiplier. When the round busts, every stake still riding is lost.' },
    ],
    features: [
      { icon: 'Wind', title: 'Physics-driven bail-out', text: 'When you cash out, the pilot stands up, leaps over the side, falls arched, throws the pilot chute and swings under a ram-air canopy.' },
      { icon: 'Earth', title: 'A flight that changes with altitude', text: 'The airfield and farmland, then balloons and an airship, a sea of clouds with airliners, the stratosphere, and finally black space with the curve of the Earth and the planets.' },
      { icon: 'Target', title: 'Two bet panels', text: 'Two stakes ride the same flight, each with its own auto cash-out, just like in the original game.' },
      { icon: 'Users', title: 'Live All bets list', text: 'Real players’ stakes and cash-outs on the provider’s table, or a simulated crowd in the demo.' },
      { icon: 'Plane', title: 'Hangar & missions', text: 'XP across 30 pilot levels, daily missions, a leaderboard and 8 liveries for the plane, which change how it looks and never the odds.' },
      { icon: 'KeyRound', title: 'Provably Fair screen', text: 'Every past round can be recomputed from its revealed seed, right inside the game.' },
    ],
    shots: [
      { file: 'home', caption: 'Home - the biplane on the airfield' },
      { file: 'betting', caption: 'The countdown, with two bet panels' },
      { file: 'bail-out', caption: 'One panel cashed out, the other still riding' },
      { file: 'space', caption: 'Into space at high multipliers' },
      { file: 'big-win', caption: 'A Super Win celebration' },
      { file: 'hangar', caption: 'The hangar and its liveries' },
      { file: 'provably-fair', caption: 'The Provably Fair screen' },
    ],
    role: [
      'I designed the round flow, the two-panel betting, the progression and how the cash-out is shown.',
      'I programmed the gameplay and every screen in C#, building the UI in code with UI Toolkit.',
      'I wrote the crash rules, the fairness and the progression as a standalone C# package, which a script syncs into the game provider.',
      'I built the Blender Python pipeline that makes the 3D logo, the whole world from the airfield to space, the biplane and the pilots’ outfits and parachutes.',
      'I also mixed the plane’s sounds from recordings, built the device screenshot tests and wrote the simulator that checks the return.',
    ],
    tech: [
      { title: 'One rulebook', text: 'The crash rules, the round, the fairness, the crowd and the progression live in Shared/PropBetCore, a pure C# package. The demo runs it locally, and the provider runs the same files, kept in step by sync_rules.py.' },
      { title: 'The bust distribution', text: 'The chance of reaching x is RTP / x, so about 3% of rounds bust at 1.00×, and the cap is 5,000×. The demo returns 97%, and on the provider each RTP level an operator can pick (90% to 96%) has its own table.' },
      { title: 'A shared table over SignalR', text: 'On the provider, one table runs the countdown, the flight and the bust for every player. The game joins it through a small SignalR hub client, sending bets and cash-outs and receiving the round events.' },
      { title: 'Provable fairness', text: 'The bust point comes from a uniform draw u as floor(RTP / u). Its seed hash is published before take-off and the seed is revealed after the bust, so the Provably Fair screen can recompute any past round.' },
    ],
    pipeline: [
      { title: 'A whole sky in Blender', text: 'build_world.py makes the airfield, hangars, tower, farms, windmill, mountains, clouds and cloud deck, balloons, an airship, airliners, the Earth, the planets, a space station and a satellite.' },
      { title: 'The biplane & its pilots', text: 'build_plane.py builds the two-seat biplane and its eight liveries, and build_people.py dresses Quaternius’ rigged man with helmets, goggles, harnesses and the parachutes.' },
      { title: 'Recorded sound', text: 'The propeller, wind, take-off roar, explosions and the parachute catching the air are cut and mixed from CC0 and CC BY recordings by a Python script, under Kevin MacLeod music and Montserrat lettering.' },
    ],
    challenges: [
      { title: 'A bust on the runway', icon: 'Plane', problem: 'A round that busts at 1.00× while the plane is still on the runway looks broken.', solution: 'Every flight starts with a 1.5-second take-off roll held at 1.00× with no cash-out, and a 1.00× bust happens at lift-off, never before the plane is in the air.' },
      { title: 'Cash-outs that feel flat', icon: 'Zap', problem: 'In most crash games, cashing out is just a number changing colour, which feels flat.', solution: 'Each bet panel has a pilot in the plane, and cashing out triggers a full, physics-driven bail-out, so you see your win happen.' },
      { title: 'Demo money that teaches', icon: 'Coins', problem: 'Demo money that can be edited, or that never runs out, teaches players nothing.', solution: 'The balance and the next seed are sealed on the device, and a top-up is only offered once the balance has run out.' },
    ],
    stack: ['Unity 6 · URP', 'C#', 'UI Toolkit', 'Blender 5.2 (Python)', 'SignalR · WebSocket', '.NET crash simulator', 'WebGL · Android'],
    learned: [
      'Giving the multiplier a place in the world (the altitude) made the maths easier for players to feel.',
      'A shared table changes the game: watching other people cash out is half the tension.',
      'Small rules, like the take-off roll, matter as much to whether a game feels fair as the maths does.',
    ],
    credits: 'The pilots are built on Quaternius’ rigged man (CC0). The music is by Kevin MacLeod (CC BY 4.0), the sound effects come from Kenney, OpenGameArt, Freesound and Wikimedia Commons creators (CC0, CC BY 3.0 and CC BY 4.0), the font is Montserrat (OFL) and the logo reflections use a Poly Haven HDRI (CC0). The logo, the world, the plane and the interface were made for the game, with no AI-generated art or audio. Everything is credited on the in-game About screen.',
  },
];

export const gameBySlug = (slug: string): GameData => {
  const g = GAMES.find((x) => x.slug === slug);
  if (!g) throw new Error(`Unknown game: ${slug}`);
  return g;
};
