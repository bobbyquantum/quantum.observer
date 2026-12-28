import github from './github.json';

export interface RepoStats {
  weeks: number[];
  weekStart: string | null;
  commitsYear: number;
  lastCommit: string | null;
  release: { tag: string; date: string } | null;
  prsMergedYear?: number;
}

export const stats = github.repos as Record<string, RepoStats>;

export interface Feature {
  name: string;
  repo: string;
  label: string;
  description: string;
  aside: string;
  source: string;
  live: { href: string; label: string };
  image: { src: string; width: number; height: number; alt: string; caption: string };
}

export const innards: Feature = {
  name: 'innards',
  repo: 'innards',
  label: 'New · Rust · browser and Mac',
  description: 'Music studio with guts. You can open it all the way down.',
  aside:
    'A song is made of tracks, a track of devices, a device of wired parts, and a part of more wired parts, until you reach a single multiplication or a single transistor.',
  source: 'https://github.com/bobbyquantum/innards',
  live: { href: 'https://innards.quantum.observer', label: 'Open it in your browser' },
  image: {
    src: '/images/innards-wiring.webp',
    width: 1600,
    height: 1000,
    alt: 'The wiring of a bass in innards: boxes named three saws, filter, mouth and grit, joined by glowing pink cables',
    caption: 'The inside of a drum and bass sound',
  },
};

export const inkweld: Feature = {
  name: 'Inkweld',
  repo: 'inkweld',
  label: 'Mostly working on · TypeScript · active',
  description:
    'A writing and world-building app. You host it yourself, it works offline first, and you can write with other people, then publish or export.',
  aside: 'It’s also how I procrastinate instead of finishing the book I’ve been working on for a long time.',
  source: 'https://github.com/bobbyquantum/inkweld',
  live: { href: 'https://inkweld.app', label: 'Try it at inkweld.app' },
  image: {
    src: '/images/inkweld-editor.webp',
    width: 1280,
    height: 720,
    alt: 'Inkweld’s editor: a project tree on the left, and a chapter in the middle with character and place names highlighted as links',
    caption: 'The editor, with a project tree and linked characters and places',
  },
};

/** The panels at the top of the home page. The first one is the main callout. */
export const features: Feature[] = [innards, inkweld];

export interface Thing {
  name: string;
  status: string;
  /** Highlight the status (used for new things). */
  fresh?: boolean;
  description: string;
  href: string;
  repo: string;
  /** Show a Vesica type sample instead of the commit bars. */
  sample?: string;
  /** Text after the date on the last line when there is no release. */
  note?: string;
}

/** Everything else, in the column beside the updates. */
export const things: Thing[] = [
  {
    name: 'Vesica',
    status: 'new · typeface',
    fresh: true,
    description: 'A geometric monoline typeface built from the Quantum Observer mark. Free under the OFL.',
    href: 'https://fonts.quantum.observer',
    repo: 'fonts.quantum.observer',
    sample: 'Aa Bb Gg Qq Ss 0123',
    note: '0.15.1',
  },
  {
    name: 'Pomegranate',
    status: 'experimental · unstable',
    description: 'A reactive TypeScript database, with docs and an Expo example.',
    href: 'https://github.com/bobbyquantum/pomegranate',
    repo: 'pomegranate',
  },
  {
    name: 'Fracticons',
    status: 'stable · well tested',
    description: 'Deterministic fractal avatars.',
    href: 'https://bobbyquantum.github.io/fracticons/',
    repo: 'fracticons',
  },
];

/** Everything, for the Things page: the featured things first. */
export const allThings: Thing[] = [
  {
    name: innards.name,
    status: 'new · music studio',
    fresh: true,
    description: innards.description,
    href: innards.live.href,
    repo: innards.repo,
    note: 'latest commit',
  },
  {
    name: inkweld.name,
    status: 'active · main project',
    fresh: true,
    description: inkweld.description,
    href: inkweld.live.href,
    repo: inkweld.repo,
    note: 'latest commit',
  },
  ...things,
];
