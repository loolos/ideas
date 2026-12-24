import type { ReactNode } from 'react';
import { Glow, Stars, scatter } from './kit';

// A clean future in jade and pearl, against deep space.
const SKY = '#cfe6e2';
const JADE = '#4f8f86';
const JADE_DARK = '#2f5f5c';
const LEAF = '#a9d6c6';
const PEARL = '#f3f4ee';
const DARK = '#182326';
const SPACE = '#121a2c';
const AMBER = '#e9a94f';
const RED = '#c4493d';
const DUST = '#c97f52';
const DUST_DARK = '#a86341';
const STEEL = '#8c9ba3';
const SKIN = '#dcb393';

interface FolkProps {
  x: number;
  y: number;
  s?: number;
  c?: string;
  hair?: string;
  beard?: boolean;
  arm?: boolean;
  sit?: boolean;
  suit?: boolean;
  flip?: boolean;
}

/** A person in a plain future coat, 40 units tall like `Person`. */
function Folk({ x, y, s = 1, c = JADE, hair = DARK, beard, arm, sit, suit, flip }: FolkProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {sit ? <path d="M-5-13H12V0H7V-7H-5z" fill={DARK} /> : <path d="M-4-14H-.5V0H-5zM.5-14H4L5 0H.5z" fill={DARK} />}
      <path d="M-6-28Q0-31 6-28L8-10H-8z" fill={c} />
      {arm && <path d="M5-26 15-35" stroke={c} strokeWidth={4} strokeLinecap="round" />}
      <circle cy={-34} r={4.8} fill={SKIN} />
      <path d="M-5-33Q-6-40 0-40T5-34Q1-38-3-36L-4-29z" fill={hair} />
      {beard && <path d="M-3-32H5Q4-27 1-27T-3-32z" fill={hair} />}
      {suit && <circle cy={-34} r={7.5} fill="#dff1f5" stroke={STEEL} strokeWidth={1.4} opacity={0.55} />}
    </g>
  );
}

const Sky = ({ c = SKY }: { c?: string }) => <rect width={350} height={200} fill={c} />;
const Floor = ({ y = 160, c = '#86aaa0' }: { y?: number; c?: string }) => <rect y={y} width={350} height={200 - y} fill={c} />;

/** A tree-shaped tower: the homes hang from the branches like leaves. */
function TreeTower({ x, y, s = 1, c = JADE, leaf = LEAF }: { x: number; y: number; s?: number; c?: string; leaf?: string }) {
  const spots = [[-34, -92], [-20, -112], [0, -122], [22, -110], [36, -90], [-26, -74], [28, -70]];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0V-118M0-56-34-86M0-70 36-86M0-84-20-108M0-90 22-106M0-50 28-66M0-46-26-70" stroke={c} strokeWidth={6} strokeLinecap="round" />
      {spots.map(([a, b]) => (
        <g key={`${a}${b}`}>
          <ellipse cx={a} cy={b} rx={13} ry={7} fill={leaf} />
          <path d={`M${a - 6} ${b}h12`} stroke={PEARL} strokeWidth={2} />
        </g>
      ))}
    </g>
  );
}

const Droplet = ({ x, y, s = 1, r = 0 }: { x: number; y: number; s?: number; r?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-34 0Q-8-3 4-9A10 10 0 1 1 4 9Q-8 3-34 0z" fill="#dfe8ee" />
    <path d="M-4-4Q4-8 10-6" stroke="#fff" strokeWidth={2} fill="none" />
  </g>
);

const Hut = ({ x, y, s = 1, c = PEARL }: { x: number; y: number; s?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-18 0V-16H18V0z" fill={c} />
    <path d="M-21-15 0-26 21-15z" fill={STEEL} />
    <path d="M-5 0V-11H5V0z" fill={DARK} />
  </g>
);

const Crowd = ({ y, n, seed, s = 0.8, colours }: { y: number; n: number; seed: number; s?: number; colours: string[] }) => {
  const r = scatter(n * 2, seed);
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <Folk key={i} x={12 + (i * 328) / (n - 1)} y={y + r[i] * 8} s={s} c={colours[i % colours.length]} flip={r[n + i] > 0.5} />
      ))}
    </>
  );
};

const Planet = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#d9a878" />
    <g stroke="#b97f55" strokeWidth={r * 0.1} fill="none">
      <path d={`M${x - r * 0.9} ${y - r * 0.35}Q${x} ${y - r * 0.2} ${x + r * 0.9} ${y - r * 0.35}`} />
      <path d={`M${x - r * 0.98} ${y + r * 0.08}Q${x} ${y + r * 0.26} ${x + r * 0.98} ${y + r * 0.08}`} />
      <path d={`M${x - r * 0.8} ${y + r * 0.52}Q${x} ${y + r * 0.68} ${x + r * 0.8} ${y + r * 0.52}`} />
    </g>
    <ellipse cx={x + r * 0.36} cy={y + r * 0.34} rx={r * 0.17} ry={r * 0.09} fill={RED} />
  </g>
);

function Room({ wall, floor, children }: { wall: string; floor: string; children?: ReactNode }) {
  return (
    <>
      <rect width={350} height={200} fill={wall} />
      <rect y={152} width={350} height={48} fill={floor} />
      {children}
    </>
  );
}

export function TreeCity() {
  return (
    <>
      <Sky />
      <circle cx={286} cy={40} r={15} fill="#f6e3a8" />
      <TreeTower x={60} y={166} s={0.8} c="#7fb0a6" leaf="#c2e0d6" />
      <TreeTower x={312} y={166} s={0.85} c="#7fb0a6" leaf="#c2e0d6" />
      <TreeTower x={222} y={172} s={1.15} />
      <path d="M96 60h20l6 4-6 4H96zM140 34h16l5 3-5 3h-16z" fill={PEARL} />
      <Floor y={164} />
      <Folk x={122} y={188} s={1.2} c={AMBER} />
      <Folk x={152} y={188} s={1.35} c={JADE_DARK} />
    </>
  );
}

export function Cinema() {
  return (
    <>
      <Sky c={DARK} />
      <rect x={60} y={18} width={230} height={104} fill="#e9d6c4" />
      <circle cx={226} cy={48} r={16} fill={AMBER} />
      <path d="M60 104Q170 84 290 104V122H60z" fill="#7d9d94" />
      <Folk x={158} y={118} s={1.6} c={RED} />
      <Folk x={188} y={118} s={1.6} c={JADE_DARK} flip />
      <path d="M60 122 20 200H330L290 122z" fill="#e9d6c4" opacity={0.1} />
      {[0, 1].map((row) =>
        Array.from({ length: 8 }, (_, i) => (
          <g key={`${row}${i}`} fill={row ? '#0c1315' : '#26373a'}>
            <circle cx={34 + i * 40 + row * 14} cy={156 + row * 22} r={9} />
            <rect x={20 + i * 40 + row * 14} y={165 + row * 22} width={28} height={36} rx={8} />
          </g>
        )),
      )}
    </>
  );
}

export function Neighbour() {
  return (
    <Room wall="#dfe9e2" floor="#8fb0a5">
      <path d="M30 152V44q34-22 68 0v108z" fill="#a9c9be" />
      <path d="M214 152V44q34-22 68 0v108z" fill={JADE_DARK} />
      <Folk x={248} y={178} s={1.7} c="#8a5a3c" hair="#5a4a40" beard />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={294} y={164 - i * 18} width={36} height={17} fill="#b98d57" stroke="#8a643a" strokeWidth={1.6} />
          <path d={`M308 ${164 - i * 18}v17`} stroke="#e3c79a" strokeWidth={4} />
        </g>
      ))}
      <Folk x={134} y={182} s={1.55} c="#d7a9b5" />
      <Folk x={98} y={182} s={1.5} c={LEAF} />
      <Folk x={62} y={182} s={1.5} c="#b9b2dc" />
    </Room>
  );
}

export function Wallfacer() {
  return (
    <>
      <Sky c="#e8ebe8" />
      <path d="M0 0H350L300 40H50zM0 200H350L300 150H50z" fill="#cdd4d2" />
      <rect x={50} y={40} width={250} height={110} fill="#f7f8f5" />
      <g transform="translate(175 172)">
        <path d="M-26 0Q-22-14-10-14H10Q22-14 26 0z" fill="#2b2f33" />
        <path d="M-11-12Q-13-42 0-44T11-12z" fill="#2b2f33" />
        <circle cy={-52} r={8} fill={SKIN} />
        <path d="M-9-50Q-10-62 0-62T9-50Q10-34 6-30H-6Q-10-34-9-50z" fill="#eceae4" />
      </g>
      <circle cx={232} cy={178} r={6} fill={RED} />
      <path d="M220 184h24v5h-24z" fill={STEEL} />
    </>
  );
}

export function Vote() {
  return (
    <>
      <Sky />
      <TreeTower x={40} y={150} s={0.8} c="#7fb0a6" leaf="#c2e0d6" />
      <TreeTower x={316} y={150} s={0.8} c="#7fb0a6" leaf="#c2e0d6" />
      <rect x={78} y={22} width={194} height={88} rx={6} fill={JADE_DARK} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} transform={`translate(${98 + (i % 3) * 30} ${58 + Math.floor(i / 3) * 40})`}>
          <path d="M-9 8Q0-2 9 8z" fill="#30363a" />
          <circle cy={-6} r={6} fill={SKIN} />
          <path d="M-6-7Q-6-14 0-14T6-7z" fill="#30363a" />
        </g>
      ))}
      <g transform="translate(224 96)">
        <path d="M-24 6Q0-22 24 6z" fill={PEARL} />
        <circle cy={-26} r={14} fill={SKIN} />
        <path d="M-15-14Q-18-44 0-44T15-14L11-26Q2-34-9-28z" fill="#3b2c28" />
      </g>
      <Floor y={150} />
      <Crowd y={186} n={11} seed={21} s={1} colours={['#d7a9b5', JADE, AMBER, '#b9b2dc', PEARL]} />
    </>
  );
}

export function DropletSky() {
  return (
    <>
      <Sky c="#e7b98f" />
      <path d="M0 0H350V60Q170 90 0 50z" fill="#c98a72" />
      {[[250, 40, 1.1], [176, 64, 0.8], [306, 88, 0.7]].map(([x, y, s]) => (
        <g key={x}>
          <path d={`M${x - 30 * s} ${y - 16 * s}L${x - 170} ${y - 92}`} stroke="#fff3df" strokeWidth={3 * s} opacity={0.7} />
          <Droplet x={x} y={y} s={s} r={28} />
        </g>
      ))}
      <TreeTower x={42} y={166} s={0.85} c="#6d6a62" leaf="#a89a84" />
      <TreeTower x={308} y={170} s={0.7} c="#6d6a62" leaf="#a89a84" />
      <Floor y={160} c="#7c6a5c" />
      <Crowd y={186} n={9} seed={13} s={1.05} colours={[JADE_DARK, '#7a5560', '#5a5b78', '#8a6b3e']} />
    </>
  );
}

export function Exodus() {
  return (
    <>
      <Sky c="#b8c4c8" />
      <rect y={112} width={350} height={40} fill="#5d7f88" />
      <path d="M120 126V76H330L346 60V126Q340 140 326 140H142Q126 140 120 126z" fill="#46555e" />
      <path d="M160 76V52h110v24z" fill={PEARL} />
      <path d="M172 60h12v8h-12zM194 60h12v8h-12zM216 60h12v8h-12zM238 60h12v8h-12z" fill="#46555e" />
      <Floor y={146} c="#8f8d84" />
      <path d="M96 160 142 118 154 124 116 164z" fill={STEEL} />
      {[16, 44, 72, 100].map((x, i) => (
        <g key={x}>
          <Folk x={x} y={184 - i * 7} s={1.05} c={['#7a5560', JADE_DARK, '#8a6b3e', '#5a5b78'][i]} />
          <rect x={x + 9} y={174 - i * 7} width={11} height={10} fill="#6b4a38" />
        </g>
      ))}
      <Folk x={232} y={190} s={1.45} c="#3a3f47" flip />
      <Folk x={284} y={190} s={1.45} c="#3a3f47" flip />
      <path d="M216 164v24M268 164v24" stroke={AMBER} strokeWidth={3} />
    </>
  );
}

export function Settlement() {
  return (
    <>
      <Sky c="#efc99a" />
      <path d="M96 92Q104 62 150 60H214Q256 62 264 92z" fill="#b5532f" />
      <path d="M0 90H350V200H0z" fill={DUST} />
      {[0, 1, 2, 3].map((row) =>
        Array.from({ length: 9 - row }, (_, i) => (
          <Hut key={`${row}${i}`} x={14 + i * (40 + row * 6) + row * 8} y={108 + row * 20} s={0.62 + row * 0.17} c={['#d9cdb8', '#c9d0cb', '#cbb79c'][(i + row) % 3]} />
        )),
      )}
      <path d="M0 176H350V200H0z" fill={DUST_DARK} />
      <Folk x={150} y={194} s={1.15} c={JADE_DARK} />
      <Folk x={184} y={194} s={0.75} c={AMBER} />
      <Folk x={262} y={194} s={1.1} c="#5a5b78" flip />
    </>
  );
}

export function Blackout() {
  return (
    <>
      <Sky c="#1d1a26" />
      <Stars n={34} bottom={70} />
      <Glow x={296} y={104} r={70} c="#e8713a" />
      <path d="M262 112V82h12V60h14v22h28v30z" fill="#0f0d14" />
      <path d="M280 60q-10-16 4-26t2-22" stroke="#4c4350" strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M0 108H350V200H0z" fill="#3a2a2c" />
      {[20, 62, 104, 146].map((x) => (
        <Hut key={x} x={x} y={126} s={0.95} c="#5a4a4a" />
      ))}
      <Crowd y={160} n={13} seed={8} s={0.85} colours={['#4c4756', '#554441', '#3f4d50']} />
      <Folk x={170} y={194} s={1.2} c={JADE} />
      <Folk x={196} y={194} s={0.75} c={AMBER} flip />
      <Folk x={146} y={194} s={0.75} c="#d7a9b5" />
    </>
  );
}

export function Alarm() {
  return (
    <>
      <Sky c="#5b3038" />
      <circle cx={76} cy={44} r={8} fill="#fff2cc" />
      <Glow x={76} y={44} r={40} c="#ffe6a0" />
      <TreeTower x={36} y={160} s={0.72} c="#3b2229" leaf="#6e4048" />
      <TreeTower x={150} y={160} s={0.72} c="#3b2229" leaf="#6e4048" />
      <path d="M252 150V62q14-34 28 0v88z" fill={PEARL} />
      <path d="M252 122l-14 28h14zM280 122l14 28h-14z" fill={RED} />
      <circle cx={266} cy={76} r={6} fill={JADE_DARK} />
      <Glow x={266} y={158} r={56} c="#ffb35c" />
      <path d="M254 150h24l-12 26z" fill={AMBER} />
      <Floor y={164} c="#3a2329" />
      <Crowd y={190} n={10} seed={31} s={0.95} colours={['#8a5a62', '#6d7f7a', '#9a7a4a']} />
    </>
  );
}

export function Shelter() {
  return (
    <>
      <Sky c={SPACE} />
      <Stars n={40} bottom={200} />
      <circle cx={16} cy={100} r={34} fill="#f6d27a" />
      <Glow x={16} y={100} r={84} />
      <Planet x={206} y={100} r={50} />
      <path d="M206 50H350V150H206A50 50 0 0 0 206 50z" fill="#0a0f1c" opacity={0.75} />
      {[[286, 72], [312, 104], [280, 130]].map(([x, y]) => (
        <g key={y}>
          <rect x={x - 17} y={y - 6} width={34} height={12} rx={5} fill={STEEL} />
          <path d={`M${x - 11} ${y}h22`} stroke={AMBER} strokeWidth={2} strokeDasharray="3 2" />
        </g>
      ))}
    </>
  );
}

export function Uniform() {
  return (
    <Room wall="#59605f" floor="#3f4443">
      <path d="M196 158V28H312V158z" fill="#6f553f" />
      <path d="M204 36H252V152H204z" fill="#2a2320" />
      <path d="M260 36H304V152H260z" fill="#836649" />
      <path d="M228 44v10M212 60 228 52 244 60" stroke={STEEL} strokeWidth={2} fill="none" />
      <path d="M212 60H244L248 116H208z" fill="#3a3f47" />
      <path d="M228 60v56M216 74h7" stroke={AMBER} strokeWidth={2} />
      <circle cx={265} cy={96} r={3} fill={AMBER} />
      <Folk x={112} y={186} s={1.75} c="#6d7f7a" hair="#d8d5cd" sit />
      <path d="M92 172h42v5H92zM96 177v14M130 177v14" stroke="#6f553f" strokeWidth={4} fill="#6f553f" />
    </Room>
  );
}

export function NameWall() {
  const r = scatter(200, 17);
  return (
    <>
      <Sky c="#e2dccb" />
      <path d="M40 26H350V150H40z" fill="#46534f" />
      <path
        d={Array.from({ length: 84 }, (_, i) => `M${52 + (i % 7) * 42} ${38 + Math.floor(i / 7) * 9}h${(14 + r[i] * 18).toFixed()}`).join('')}
        stroke="#c9d3c8"
        strokeWidth={2}
      />
      <Floor y={150} c="#a89f86" />
      <Folk x={118} y={184} s={1.6} c="#8a6b3e" hair="#d8d5cd" />
      <Folk x={156} y={184} s={0.95} c={AMBER} arm />
      <Folk x={262} y={184} s={1.5} c="#7a5560" arm />
      <path d="M196 184l-3-14M200 184v-17M204 184l4-13" stroke={JADE} strokeWidth={2} />
      <path d="M190 168a4 4 0 1 0 8 0 4 4 0 1 0-8 0zM204 168a4 4 0 1 0 8 0 4 4 0 1 0-8 0z" fill={PEARL} />
    </>
  );
}

export function LastPainting() {
  return (
    <>
      <Sky c={SPACE} />
      <Stars n={50} bottom={200} />
      <g transform="translate(206 84) rotate(-14)">
        <ellipse rx={112} ry={50} fill="#2f6f9a" />
        <ellipse rx={100} ry={43} fill="none" stroke="#bfe0e6" strokeWidth={3} />
        <path d="M-60-20Q-30-36-8-18T-20 10-50 8-60-20zM16-22Q50-32 70-8T44 20 20 6z" fill="#7fae6c" />
        <path d="M-90 4Q-50 30 0 28T86 8" stroke="#e8f3f1" strokeWidth={4} fill="none" />
        <ellipse rx={74} ry={31} fill="none" stroke="#9fcbd8" strokeWidth={1.5} />
      </g>
      <circle cx={40} cy={36} r={17} fill="#d9a878" />
      <path d="M20 34h40M22 42h36" stroke="#b97f55" strokeWidth={2.4} />
      <path d="M0 168Q170 154 350 168V200H0z" fill="#3c4350" />
      <Folk x={74} y={184} s={1.5} c={PEARL} />
      <Folk x={110} y={186} s={1.4} c={AMBER} />
    </>
  );
}

export function JupiterCity() {
  return (
    <>
      <Sky c={SPACE} />
      <circle cx={175} cy={104} r={132} fill="#33505a" />
      <circle cx={175} cy={104} r={98} fill="#a9d0cf" />
      <circle cx={175} cy={104} r={13} fill="#fff3cf" />
      <Glow x={175} y={104} r={46} />
      {Array.from({ length: 22 }, (_, i) => (
        <g key={i} transform={`translate(175 104) rotate(${i * 16.36 + 8}) translate(0 98)`}>
          <rect x={-8} y={-16 - ((i * 7) % 14)} width={16} height={18 + ((i * 7) % 14)} fill={i % 3 ? JADE : PEARL} />
          <path d="M-3-10h6M-3-5h6" stroke={i % 3 ? PEARL : JADE} strokeWidth={1.6} />
        </g>
      ))}
      <path d="M0 176Q175 200 350 176V200H0z" fill={JADE_DARK} />
      <Folk x={150} y={194} s={1.35} c="#8a6b3e" hair="#d8d5cd" arm />
      <Folk x={188} y={194} s={0.8} c={AMBER} />
      <Folk x={210} y={194} s={0.8} c="#d7a9b5" />
    </>
  );
}

export function Garden() {
  return (
    <>
      <Sky c="#25344c" />
      <Stars n={44} bottom={90} />
      <TreeTower x={58} y={160} s={0.85} c="#3b5a5c" leaf="#4d6f6c" />
      <TreeTower x={304} y={160} s={0.95} c="#3b5a5c" leaf="#4d6f6c" />
      <Floor y={150} c="#4a6650" />
      {[164, 176, 188].map((y) => (
        <path key={y} d={`M176 ${y}h150`} stroke="#8fc06f" strokeWidth={7} strokeDasharray="7 8" strokeLinecap="round" />
      ))}
      <Folk x={120} y={188} s={1.55} c={AMBER} hair="#d8d5cd" sit />
      <path d="M104 166h22v4h-22zM106 170v18M124 170v18M104 166v-24" stroke="#8a643a" strokeWidth={3} fill="#8a643a" />
      <g fill="#b98a5c" stroke="#b98a5c">
        <ellipse cx={224} cy={134} rx={15} ry={7} />
        <path d="M212 138v18M218 139v17M230 139v17M236 137v19M236 131l8-14" strokeWidth={3} />
        <ellipse cx={247} cy={115} rx={6} ry={4} />
        <path d="M245 111l-4-11M245 104l5-6M248 111l5-10" strokeWidth={1.6} fill="none" />
      </g>
    </>
  );
}
