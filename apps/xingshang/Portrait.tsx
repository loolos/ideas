import type { ReactNode } from 'react';
import type { PersonId } from './data';
import type { CrewId } from './venice/data';
import type { ManagerId } from './tea/data';

type Who = PersonId | 'leader' | 'master' | CrewId | ManagerId;

interface Look {
  skin: string;
  coat: string;
  brow: string;
  /** Behind the head: long hair, a hood, a bow. */
  back?: ReactNode;
  /** Over the face: hair, beard, hat. */
  front: ReactNode;
}

const beard = (fill: string, long = 0) => <path d={`M20.5 33 Q21 40 25 39 Q32 35 39 39 Q43 40 43.5 33 Q45 ${46 + long} 32 ${50 + long} Q19 ${46 + long} 20.5 33Z`} fill={fill} />;
const moustache = (fill: string, wide = 0) => <path d={`M32 37.5 Q${26 - wide} 36.5 ${24 - wide} 41 Q29 41.5 32 39.5 Q35 41.5 ${40 + wide} 41 Q${38 + wide} 36.5 32 37.5Z`} fill={fill} />;
const mouth = (y = 41) => <path d={`M28.5 ${y} Q32 ${y + 2.5} 35.5 ${y}`} fill="none" stroke="#8c4a3a" strokeWidth="1.5" strokeLinecap="round" />;
/** Short hair as a cap over the top of the head. */
const crop = (fill: string) => <path d="M20 33 Q18 17 32 17 Q46 17 44 33 Q42 25 32 25 Q22 25 20 33Z" fill={fill} />;

const LOOKS: Record<Who, Look> = {
  // Level 1. The pointed felt cap of a Sogdian caravan leader.
  leader: {
    skin: '#e3b48c', coat: '#c8963a', brow: '#3a2a20',
    front: <>
      {beard('#3a2a20')}{mouth(42)}
      <path d="M19 27 Q24 8 35 4 Q42 12 45 27Z" fill="#f1e3c4" /><path d="M18 24 H46 V30 Q32 26 18 30Z" fill="#a63d2f" />
    </>,
  },
  // The old master: the same cap, worn dark, and a long white beard.
  master: {
    skin: '#d9a67c', coat: '#5a6b4a', brow: '#e8e4da',
    front: <>
      {beard('#efece4', 5)}{mouth(42)}
      <path d="M19 27 Q24 8 35 4 Q42 12 45 27Z" fill="#7d6a52" /><path d="M18 24 H46 V30 Q32 26 18 30Z" fill="#4c3d2d" />
    </>,
  },
  // Fur-brimmed hat and two braids.
  camel: {
    skin: '#d59f72', coat: '#6f4a2c', brow: '#2a211c',
    back: <path d="M19 30 Q15 42 17 54 H22 V30Z M45 30 Q49 42 47 54 H42 V30Z" fill="#2a211c" />,
    front: <>
      {moustache('#2a211c')}{mouth(43)}
      <path d="M21 24 Q22 9 32 9 Q42 9 43 24Z" fill="#b5533a" /><rect x="16" y="20" width="32" height="9" rx="4.5" fill="#8a6748" />
    </>,
  },
  // High bun and a silver hairpin.
  smith: {
    skin: '#f0c9a6', coat: '#d98a6a', brow: '#2b2020',
    back: <><circle cx="32" cy="11" r="8" fill="#2b2020" /><path d="M20 12 H44" stroke="#e8e8ee" strokeWidth="2.5" strokeLinecap="round" /><circle cx="45" cy="12" r="2.5" fill="#e0564a" /></>,
    front: <><path d="M19 35 Q17 17 32 16 Q47 17 45 35 Q43 25 32 22 Q21 25 19 35Z" fill="#2b2020" /><circle cx="32" cy="26" r="1.4" fill="#d9483b" />{mouth()}</>,
  },
  // Black 幞头 of a Tang soldier, and a scar.
  guard: {
    skin: '#dba678', coat: '#5b6470', brow: '#1f1a18',
    back: <path d="M22 16 L12 24 M42 16 L52 24" stroke="#26262b" strokeWidth="4" strokeLinecap="round" />,
    front: <>
      <path d="M20 27 Q19 19 24 17 Q23 8 32 8 Q41 8 40 17 Q45 19 44 27 Q32 23 20 27Z" fill="#26262b" />
      <path d="M38.5 34 L42 40" stroke="#a8604a" strokeWidth="1.6" strokeLinecap="round" />
      {moustache('#1f1a18')}<path d="M29 44 H35 L32 50Z" fill="#1f1a18" />
    </>,
  },
  // A young townsman in a round white cap.
  interp: {
    skin: '#e6b98f', coat: '#3f8f86', brow: '#4a2f20',
    front: <>
      {crop('#4a2f20')}<path d="M20 24 Q20 11 32 11 Q44 11 44 24 Q32 20 20 24Z" fill="#f3efe4" /><path d="M20 24 Q32 20 44 24" fill="none" stroke="#c8963a" strokeWidth="2.5" />
      <path d="M27 38.5 Q32 36.5 37 38.5" fill="none" stroke="#4a2f20" strokeWidth="1.8" strokeLinecap="round" />{mouth(42)}
    </>,
  },
  // Kucha: short parted auburn hair, scarf against the wind.
  guide: {
    skin: '#e9bd97', coat: '#4f6f9a', brow: '#7a3f22',
    front: <>
      <path d="M19 34 Q17 15 32 16 Q47 15 45 34 Q43 26 32 19 Q21 26 19 34Z" fill="#8a4826" />
      <path d="M18 24 Q32 18 46 24" fill="none" stroke="#e8d9a8" strokeWidth="2.6" />{mouth()}
      <path d="M19 47 Q32 54 45 47 L47 54 Q32 60 17 54Z" fill="#d9b04a" />
    </>,
  },
  // A physician-monk of the Church of the East: white hood, grey beard, cross.
  doctor: {
    skin: '#e0b088', coat: '#f0ece0', brow: '#8f8a86',
    back: <path d="M15 52 Q12 14 32 11 Q52 14 49 52Z" fill="#f0ece0" />,
    front: <>
      {beard('#a9a4a0', 4)}{mouth(42)}<path d="M19 33 Q19 15 32 15 Q45 15 45 33 Q41 23 32 23 Q23 23 19 33Z" fill="#dcd5c2" />
      <path d="M32 55 V63 M28.5 58 H35.5" stroke="#b8862b" strokeWidth="2" />
    </>,
  },
  // Long loose hair, headband, a bow over the shoulder.
  archer: {
    skin: '#cf9a6c', coat: '#7b5a34', brow: '#1f1a18',
    back: <><path d="M18 28 Q14 46 18 54 H46 Q50 46 46 28Z" fill="#1f1a18" /><path d="M50 14 Q62 34 50 58" fill="none" stroke="#d8a656" strokeWidth="3" /><path d="M50 14 V58" stroke="#f0e6d0" strokeWidth="1" /></>,
    front: <>
      <path d="M19 34 Q17 15 32 15 Q47 15 45 34 Q43 25 32 23 Q21 25 19 34Z" fill="#1f1a18" /><path d="M19 25 Q32 20 45 25" fill="none" stroke="#d2473a" strokeWidth="3.5" />{mouth()}
    </>,
  },
  // Khotan: tall cap set with a piece of jade, curled moustache.
  jade: {
    skin: '#e4b78e', coat: '#e0d6bd', brow: '#3a2a20',
    front: <>
      <path d="M20 27 L23 9 Q32 6 41 9 L44 27 Q32 22 20 27Z" fill="#2f5f78" /><circle cx="32" cy="17" r="3.6" fill="#8fd6a8" />
      <path d="M32 38 Q26 37 23.5 40 Q22 42 20.5 39.5 M32 38 Q38 37 40.5 40 Q42 42 43.5 39.5" fill="none" stroke="#3a2a20" strokeWidth="2" strokeLinecap="round" />{mouth(42.5)}
    </>,
  },

  // Level 2. An old sailor: red knitted cap, white beard.
  luka: {
    skin: '#d79c74', coat: '#e6dfcf', brow: '#d8d5cf',
    front: <>{beard('#e8e5df', 1)}{mouth(42)}<path d="M19 27 Q18 9 34 9 Q48 10 49 20 Q46 20 45 27Z" fill="#c2402f" /><rect x="18" y="23" width="28" height="6" rx="3" fill="#a33425" /></>,
  },
  // A Greek pilot: straw hat, dark curls, moustache.
  manoli: {
    skin: '#d8a378', coat: '#f0ead8', brow: '#2a201b',
    back: <path d="M18 26 Q16 38 21 42 H43 Q48 38 46 26Z" fill="#2a201b" />,
    front: <>{moustache('#2a201b')}{mouth(43)}<path d="M22 23 Q22 10 32 10 Q42 10 42 23Z" fill="#e5c06c" /><ellipse cx="32" cy="23.5" rx="20" ry="4.5" fill="#d3a94f" /><path d="M22 20 H42" stroke="#7a4a2a" strokeWidth="2.5" /></>,
  },
  // White felt cap and a broad moustache of the Albanian hills.
  stefan: {
    skin: '#e2b08a', coat: '#3b3b42', brow: '#5a3a22',
    front: <>{crop('#5a3a22')}<path d="M21 24 Q21 9 32 9 Q43 9 43 24 Q32 20 21 24Z" fill="#f5f1e6" />{moustache('#5a3a22', 3)}<path d="M20 50 L32 60 L44 50" fill="none" stroke="#c2402f" strokeWidth="3" /></>,
  },
  // A physician's soft dark cap, brown beard, white collar.
  jacob: {
    skin: '#e6b993', coat: '#2f3350', brow: '#5a3d2a',
    front: <>{crop('#5a3d2a')}{beard('#5a3d2a')}{mouth(42)}<path d="M18 24 Q18 11 32 11 Q46 11 46 24 Q32 19 18 24Z" fill="#33304a" /><path d="M23 52 L32 59 L41 52" fill="none" stroke="#f4f0e6" strokeWidth="3.5" /></>,
  },
  // Page-boy hair and a feathered cap: what is left of the family fortune.
  bene: {
    skin: '#f0c8a4', coat: '#7a2436', brow: '#9a6428',
    back: <path d="M17 26 Q14 44 20 45 H44 Q50 44 47 26Z" fill="#b57a34" />,
    front: <><path d="M20 32 Q19 22 32 21 Q45 22 44 32 Q38 26 32 27 Q26 26 20 32Z" fill="#b57a34" /><path d="M18 23 Q19 12 33 12 Q47 12 47 22 Q32 18 18 23Z" fill="#2a2a33" /><path d="M42 17 Q50 4 57 7 Q53 16 43 19Z" fill="#f5f1e6" />{mouth()}</>,
  },
  // Dark hair under a veil.
  sofia: {
    skin: '#f0c9a8', coat: '#4a3f78', brow: '#3a251c',
    back: <path d="M14 56 Q12 12 32 11 Q52 12 50 56Z" fill="#e9d9ef" />,
    front: <><path d="M19.5 34 Q18 17 32 17 Q46 17 44.5 34 Q43 25 32 20 Q21 25 19.5 34Z" fill="#3a251c" /><path d="M16 36 Q14 12 32 12 Q50 12 48 36 Q46 17 32 17 Q18 17 16 36Z" fill="#cdb4db" />{mouth()}</>,
  },
  // Level 3. A boatman's wide bamboo hat.
  cheng: {
    skin: '#cf9566', coat: '#3f6f86', brow: '#231a16',
    front: <>{mouth()}<path d="M8 27 Q24 20 32 6 Q40 20 56 27 Q32 33 8 27Z" fill="#d9b566" /><path d="M20 23.5 Q32 27 44 23.5 M26 16 Q32 18 38 16" fill="none" stroke="#a98436" strokeWidth="1.4" /></>,
  },
  // A carter: towel around the head, stubble.
  guo: {
    skin: '#c98d60', coat: '#6b5a48', brow: '#231a16',
    front: <><path d="M23 40 Q32 50 41 40 Q38 46 32 46.5 Q26 46 23 40Z" fill="#6b4a38" opacity="0.6" />{mouth(41.5)}<path d="M19 28 Q18 14 32 14 Q46 14 45 28 Q32 21 19 28Z" fill="#efe9dc" /><path d="M43 19 L52 15 L49 24Z" fill="#dcd4c2" /></>,
  },
  // A boat woman of the Min river: hair in a bun with a flower, a blue kerchief.
  weng: {
    skin: '#dba67a', coat: '#2f7f78', brow: '#231a16',
    back: <><circle cx="32" cy="10" r="7" fill="#231a16" /><path d="M17 40 Q14 14 32 14 Q50 14 47 40Z" fill="#231a16" /></>,
    front: <><path d="M19 32 Q18 15 32 15 Q46 15 45 32 Q41 22 32 21 Q23 22 19 32Z" fill="#2f5d8a" /><path d="M20.5 27 Q24 20.5 32 20 Q40 20.5 43.5 27" fill="none" stroke="#e9dfc8" strokeWidth="1.6" /><circle cx="43.5" cy="17.5" r="3.4" fill="#e0564a" /><circle cx="43.5" cy="17.5" r="1.2" fill="#f3cf5a" />{mouth()}</>,
  },
  // A Mongol caravan leader: fur hat with ear flaps.
  bater: {
    skin: '#cf935f', coat: '#8a2f2a', brow: '#1f1a18',
    back: <path d="M15 24 H23 V44 Q17 44 15 36Z M49 24 H41 V44 Q47 44 49 36Z" fill="#7a5636" />,
    front: <>{moustache('#1f1a18')}{mouth(43)}<path d="M21 22 Q24 8 32 5 Q40 8 43 22Z" fill="#2f5d8a" /><rect x="16" y="19" width="32" height="8.5" rx="4" fill="#7a5636" /><circle cx="32" cy="5.5" r="2.6" fill="#d9483b" /></>,
  },
  // A bookkeeper: skullcap with a red knot, round glasses.
  duan: {
    skin: '#ecc49c', coat: '#2f3b52', brow: '#231a16',
    front: <>{mouth()}<path d="M20 26 Q20 11 32 11 Q44 11 44 26 Q32 22 20 26Z" fill="#23232b" /><circle cx="32" cy="10.5" r="2.4" fill="#d9483b" /><g fill="none" stroke="#6b5a48" strokeWidth="1.3"><circle cx="27" cy="33" r="4.2" /><circle cx="37" cy="33" r="4.2" /><path d="M31.2 33 H32.8" /></g></>,
  },
  // Kerchief, short black beard, gold earring.
  joao: {
    skin: '#c98f64', coat: '#efe6d2', brow: '#1f1a18',
    front: <><path d="M20.5 34 Q22 41 26 39.5 Q32 37 38 39.5 Q42 41 43.5 34 Q44 47 32 48 Q20 47 20.5 34Z" fill="#1f1a18" />{mouth(42.5)}<path d="M19 27 Q18 12 32 12 Q46 12 45 27 Q32 21 19 27Z" fill="#e0a52f" /><path d="M44 23 L53 27 L46 30Z" fill="#c78d1f" /><circle cx="20" cy="39" r="2.2" fill="none" stroke="#f3cf5a" strokeWidth="1.6" /></>,
  },
};

/** A drawn head and shoulders, filling the round frame `xs-face`. */
export function PortraitArt({ who }: { who: Who }) {
  const l = LOOKS[who];
  return (
    <svg viewBox="0 0 64 64" className="xs-face__art">
      {l.back}
      <path d="M6 66 Q7 51 24 49 L32 53 L40 49 Q57 51 58 66Z" fill={l.coat} />
      <path d="M27 42 H37 V50 L32 54 L27 50Z" fill={l.skin} />
      <ellipse cx="32" cy="33" rx="12" ry="13.5" fill={l.skin} />
      <path d="M24.5 29.5 Q27 28 29.5 29.5 M34.5 29.5 Q37 28 39.5 29.5" fill="none" stroke={l.brow} strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="27.2" cy="33" r="1.6" fill="#241c18" />
      <circle cx="36.8" cy="33" r="1.6" fill="#241c18" />
      {l.front}
    </svg>
  );
}
