import type { ReactNode } from 'react';
import { Candle, Glow, Sheet, Stars, scatter } from './kit';

// Limestone, olive, sea and saffron, with a madder red for the Franks and green for the Ayyubids.
const SKY = '#dbe6e4';
const HAZE = '#f0d6a8';
const STONE = '#e6d2a8';
const STONE_DARK = '#c9b07f';
const GROUND = '#d6bd8a';
const GROUND_DARK = '#bea06c';
const SEA = '#4b93a3';
const SEA_LIGHT = '#8fc4c9';
const OLIVE = '#74804f';
const RED = '#a93f34';
const GREEN = '#3f6f5a';
const BLUE = '#3f5c80';
const SAFFRON = '#d99a3a';
const DARK = '#2f2622';
const SKIN = '#cf9c74';
const WOOD = '#7a5637';
const PAPER = '#f8f0dc';
const NIGHT = '#27304c';

interface FigureProps {
  x: number;
  y: number;
  s?: number;
  c?: string;
  /** turban, helm = Frankish knight, hood, crown, veil = woman, tonsure = friar. */
  hat?: 'turban' | 'helm' | 'hood' | 'crown' | 'veil' | 'tonsure' | 'none';
  cross?: boolean;
  spear?: boolean;
  arm?: boolean;
  short?: boolean;
  sit?: boolean;
  grey?: boolean;
  bundle?: boolean;
  flip?: boolean;
}

/** A figure in a long robe, 40 units tall like `Person`. */
function Figure({ x, y, s = 1, c = BLUE, hat = 'turban', cross, spear, arm, short, sit, grey, bundle, flip }: FigureProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {spear && <path d="M12-54V0" stroke={DARK} strokeWidth={1.6} />}
      {!sit && <path d="M-3.5-8V0M3.5-8V0" stroke={SKIN} strokeWidth={3.4} />}
      <path d={sit ? 'M-7-28Q0-32 7-28L14 0H-12z' : short ? 'M-6-28Q0-31 6-28L8-11H-8z' : 'M-6-28Q0-31 6-28L9-3H-9z'} fill={c} />
      {cross && <path d="M0-26V-13M-4-21H4" stroke={RED} strokeWidth={2.6} />}
      {arm && <path d="M5-26 15-34" stroke={c} strokeWidth={4} strokeLinecap="round" />}
      <circle cy={-34} r={4.8} fill={SKIN} />
      {grey && <path d="M-4-32Q0-22 4-32z" fill="#e4e0d6" />}
      {hat === 'turban' && <path d="M-6.5-35Q-8-43 0-43T6.5-35Q0-39-6.5-35z" fill={PAPER} />}
      {hat === 'helm' && <path d="M-5.6-33V-39Q0-45 5.6-39V-33H3V-36H-3V-33z" fill="#a7adb0" />}
      {hat === 'hood' && <path d="M-6-29Q-8-42 0-42T5-36Q-1-37-2-29z" fill={WOOD} />}
      {hat === 'veil' && <path d="M-7-27Q-8-42 0-42T5-36Q-1-37-2-27z" fill={PAPER} />}
      {hat === 'crown' && <path d="M-5-37V-44L-2.5-41 0-45 2.5-41 5-44V-37z" fill={SAFFRON} />}
      {hat === 'tonsure' && <path d="M-5-33Q-6-38-3-38H3Q6-38 5-33L3-36H-3z" fill="#5b4030" />}
      {hat === 'none' && <path d="M-5.4-33Q-6-40 0-40T5-35Q0-37-5.4-33z" fill="#4a3326" />}
      {bundle && <ellipse cx={8} cy={-19} rx={7} ry={5} fill={PAPER} />}
    </g>
  );
}

const Sky = ({ c = SKY }: { c?: string }) => <rect width={350} height={200} fill={c} />;
const Ground = ({ y = 150, c = GROUND, d = GROUND_DARK }: { y?: number; c?: string; d?: string }) => (
  <>
    <path d={`M0 ${y}Q170 ${y - 7} 350 ${y}V200H0z`} fill={c} />
    <path d={`M0 ${y + 28}Q120 ${y + 20} 220 ${y + 29}T350 ${y + 25}V200H0z`} fill={d} />
  </>
);

/** A crenellated wall, with an optional gate at `gate` from its left end. */
function Rampart({ x = 0, y, w = 350, h = 60, gate, c = STONE, d = STONE_DARK }: { x?: number; y: number; w?: number; h?: number; gate?: number; c?: string; d?: string }) {
  const n = Math.floor(w / 18);
  return (
    <g>
      <path d={`M${x} ${y - h}h${w}v${h}h${-w}z`} fill={c} />
      <path d={Array.from({ length: n }, (_, i) => `M${x + i * 18} ${y - h}v-9h11v9z`).join('')} fill={c} />
      <path d={Array.from({ length: Math.floor(h / 15) }, (_, r) => Array.from({ length: Math.floor(w / 46) }, (_, i) => `M${x + 8 + i * 46 + (r % 2) * 20} ${y - h + 11 + r * 15}h13`).join('')).join('')} stroke={d} strokeWidth={2} />
      {gate !== undefined && <path d={`M${x + gate} ${y}v-30a18 18 0 0 1 36 0v30z`} fill={DARK} />}
    </g>
  );
}
const Dome = ({ x, y, s = 1, c = SAFFRON }: { x: number; y: number; s?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-28 0V-20H28V0z" fill={BLUE} />
    <path d="M-20-20V-28H20V-20z" fill={STONE} />
    <path d="M-20-28Q-20-54 0-58 20-54 20-28z" fill={c} />
    <path d="M0-58v-8" stroke={DARK} strokeWidth={2} />
  </g>
);
const Minaret = ({ x, y, h = 80 }: { x: number; y: number; h?: number }) => (
  <g>
    <path d={`M${x - 7} ${y}V${y - h}h14V${y}zM${x - 10} ${y - h}h20v-5h-20zM${x - 5} ${y - h - 5}v-13h10v13z`} fill={STONE} />
    <path d={`M${x - 6} ${y - h - 18}q6-12 12 0z`} fill={GREEN} />
  </g>
);
const Tent = ({ x, y, s = 1, c, flag }: { x: number; y: number; s?: number; c: string; flag?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-32 0-26-24 0-46 26-24 32 0z" fill={c} />
    <path d="M-26-24Q0-16 26-24L0-46z" fill={PAPER} opacity={0.4} />
    <path d="M-8 0 0-24 8 0z" fill={DARK} />
    {flag && <path d="M0-46V-64L15-59 0-54" stroke={DARK} strokeWidth={1.6} fill={c} />}
  </g>
);
const Tree = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-4 0Q2-14-3-28L3-28Q6-12 5 0z" fill={WOOD} />
    <g fill={OLIVE}>
      <circle cx={-12} cy={-34} r={13} />
      <circle cx={10} cy={-36} r={15} />
      <circle cx={-1} cy={-48} r={13} />
    </g>
  </g>
);
const House = ({ x, y, w = 60, h = 44, door = true, c = STONE }: { x: number; y: number; w?: number; h?: number; door?: boolean; c?: string }) => (
  <g>
    <path d={`M${x} ${y}V${y - h}H${x + w}V${y}z`} fill={c} />
    <path d={`M${x - 3} ${y - h}h${w + 6}v-5h${-w - 6}z`} fill={STONE_DARK} />
    <path d={`M${x + w - 18} ${y - h + 20}v-8a5 5 0 0 1 10 0v8z`} fill={DARK} />
    {door && <path d={`M${x + 9} ${y}v-20a8 8 0 0 1 16 0v20z`} fill={BLUE} />}
  </g>
);
/** The inside of a tent, striped in the host's colour. */
function Pavilion({ c, children }: { c: string; children?: ReactNode }) {
  return (
    <>
      <rect width={350} height={200} fill="#ecd9b0" />
      <path d="M0 0H350V20Q175 74 0 20zM0 0H24L10 156H0zM350 0H326L340 156H350z" fill={c} />
      <path d="M60 32 40 154M118 42 108 154M232 42 242 154M290 32 310 154" stroke={c} strokeWidth={6} opacity={0.28} />
      <path d="M0 154H350V200H0z" fill={GROUND_DARK} />
      <path d="M40 170H310L330 194H20z" fill={RED} />
      <path d="M58 175H292L304 189H46z" fill="none" stroke={SAFFRON} strokeWidth={3} />
      {children}
    </>
  );
}
const Room = ({ children }: { children?: ReactNode }) => (
  <>
    <rect width={350} height={200} fill="#e0c897" />
    <path d="M0 152H350V200H0z" fill="#a9824f" />
    {children}
  </>
);
const Table = ({ x, y, w }: { x: number; y: number; w: number }) => <path d={`M${x} ${y}h${w}v7H${x}zM${x + 7} ${y + 7}h7v32h-7zM${x + w - 14} ${y + 7}h7v32h-7z`} fill={WOOD} />;

export function CustomsBench() {
  return (
    <>
      <Sky />
      <path d="M0 84H350V150H0z" fill={SEA} />
      <path d="M20 100h34M280 98h40M150 94h30" stroke={SEA_LIGHT} strokeWidth={2} strokeLinecap="round" />
      <path d="M236 112h92l-14 20h-64z" fill={WOOD} />
      <path d="M282 112V34" stroke={WOOD} strokeWidth={4} />
      <path d="M286 38Q326 60 288 104z" fill={PAPER} />
      <path d="M0 150V26H196V150H160V88a26 26 0 0 0-52 0v62H84V88a26 26 0 0 0-52 0v62z" fill={STONE} />
      <path d="M0 26H196v-7H0z" fill={STONE_DARK} />
      <Ground y={146} />
      <path d="M22 170h92v12H22z" fill={STONE_DARK} />
      <Figure x={48} y={176} s={1.4} c={RED} hat="none" sit />
      <Figure x={92} y={176} s={1.2} sit />
      <path d="M62 146h20v5H62z" fill={DARK} />
      <path d="M66 146v-6h9v6z" fill={SAFFRON} />
      <Figure x={182} y={190} s={1.55} c={GREEN} arm flip />
      <path d="M206 190v-13h50v13zM212 177v-12h40v12zM218 165v-11h30v11z" fill={BLUE} />
      <path d="M206 183h50M212 171h40M218 159h30" stroke={SAFFRON} strokeWidth={3} />
      <Figure x={296} y={192} s={1.45} c={SAFFRON} flip />
    </>
  );
}

export function RansomGate() {
  return (
    <>
      <Sky c={HAZE} />
      <Dome x={92} y={78} s={0.9} />
      <Minaret x={150} y={80} h={48} />
      <Rampart y={146} h={74} gate={190} />
      <Ground y={144} />
      <path d="M34 162h62v24H34z" fill={WOOD} />
      <Figure x={64} y={172} s={1.35} c={GREEN} grey />
      <path d="M34 164h62v24H34z" fill={WOOD} />
      <g fill={SAFFRON}>
        <circle cx={52} cy={162} r={4} />
        <circle cx={62} cy={161} r={4} />
        <circle cx={57} cy={155} r={4} />
        <circle cx={82} cy={162} r={4} />
      </g>
      <Figure x={124} y={192} s={1.45} />
      <Figure x={166} y={192} s={1.35} c="#7d6a80" hat="veil" flip />
      {[216, 246, 276, 306, 334].map((x, i) => (
        <Figure key={x} x={x} y={184 + (i % 2) * 6} s={i === 2 ? 0.85 : 1.2} c={[RED, WOOD, SAFFRON, '#8a8d7a', BLUE][i]} hat={i % 2 ? 'veil' : 'hood'} flip />
      ))}
    </>
  );
}

export function TyreGate() {
  return (
    <>
      <Sky c="#aebcc4" />
      <path d="M0 98H350V150H0z" fill="#41717f" />
      <path d="M12 112h40M20 130h30M314 112h30" stroke={SEA_LIGHT} strokeWidth={2} strokeLinecap="round" />
      <Rampart x={74} y={144} w={276} h={84} gate={120} />
      <Rampart x={176} y={144} w={74} h={104} gate={18} />
      <path d="M212 32V10l18 6-18 7" stroke={DARK} strokeWidth={2} fill={RED} />
      <Ground y={142} />
      <Figure x={190} y={164} s={1.2} c={PAPER} hat="helm" cross spear />
      <Figure x={238} y={164} s={1.2} c={PAPER} hat="helm" cross spear flip />
      <Figure x={150} y={190} s={1.5} arm />
      {[24, 52, 82, 108].map((x, i) => (
        <Figure key={x} x={x} y={192 - (i % 2) * 6} s={i === 1 ? 0.8 : 1.25} c={['#7d6a80', SAFFRON, WOOD, '#8a8d7a'][i]} hat={i % 2 ? 'none' : 'veil'} grey={i === 2} />
      ))}
      <Figure x={296} y={192} s={1.3} c={WOOD} hat="hood" sit flip />
    </>
  );
}

export function TwoCamps() {
  return (
    <>
      <Sky c={HAZE} />
      <path d="M116 88h118V62h-12v8h-14v-8h-14v8h-14v-8h-14v8h-14v-8h-14v8h-14v-8h-8z" fill={STONE_DARK} />
      <Ground y={90} />
      <Tent x={40} y={128} s={1.1} c={RED} flag />
      <Tent x={96} y={114} s={0.7} c={RED} />
      <Tent x={308} y={128} s={1.1} c={GREEN} flag />
      <Tent x={252} y={114} s={0.7} c={GREEN} />
      <path d="M160 92Q188 130 158 200H198Q222 130 188 92z" fill="#7d6240" />
      <path d="M156 164 212 154v7l-56 10z" fill={WOOD} />
      <Figure x={184} y={164} s={1.5} arm />
      <Figure x={124} y={184} s={1.45} c="#8a4a5a" hat="veil" arm />
      <Figure x={40} y={186} s={1.25} c={PAPER} hat="helm" cross spear />
      <Figure x={308} y={186} s={1.25} c={GREEN} spear flip />
    </>
  );
}

export function LastDays() {
  return (
    <>
      <Sky c="#e8b987" />
      <path d="M0 110Q60 74 130 100T260 92 350 104V160H0z" fill="#b8955f" />
      <Rampart x={214} y={150} w={136} h={82} gate={50} />
      <path d="M246 68V40l18 6-18 7M320 68V44l16 6-16 6" stroke={DARK} strokeWidth={2} fill={RED} />
      <Ground y={146} />
      {[232, 252, 272, 292, 312, 332].map((x, i) => (
        <Figure key={x} x={x} y={170} s={1} c={['#8a7f6a', '#9b8a62', '#7c7a68'][i % 3]} hat="none" />
      ))}
      <path d="M226 156H342" stroke={DARK} strokeWidth={2} />
      <Figure x={62} y={192} s={1.75} c={RED} hat="crown" />
      <Figure x={114} y={192} s={1.55} />
      <Figure x={166} y={192} s={1.55} c={GREEN} arm grey flip />
      <circle cx={52} cy={48} r={16} fill="#d9643a" />
    </>
  );
}

export function RoyalWedding() {
  return (
    <Pavilion c={RED}>
      <Figure x={62} y={176} s={1.75} c={RED} hat="crown" arm />
      <Figure x={112} y={178} s={1.4} c={PAPER} hat="helm" cross />
      <Figure x={174} y={180} s={1.6} />
      <Figure x={286} y={178} s={1.6} c={GREEN} sit flip />
      <Figure x={242} y={178} s={1.35} c={SAFFRON} flip />
      <path d="M196 186h34l-6-10h-22z" fill={SAFFRON} />
      <circle cx={206} cy={172} r={5} fill={RED} />
      <circle cx={215} cy={170} r={5} fill={SAFFRON} />
      <circle cx={222} cy={173} r={5} fill={OLIVE} />
      <path d="M132 86a9 9 0 1 1 1 0zM147 86a9 9 0 1 1 1 0z" fill="none" stroke={SAFFRON} strokeWidth={3.4} transform="translate(35 -8)" />
    </Pavilion>
  );
}

export function SickKing() {
  return (
    <Pavilion c={RED}>
      <path d="M30 172V142H142v30z" fill={WOOD} />
      <path d="M30 144q0-14 18-14H142v14z" fill={PAPER} />
      <circle cx={54} cy={124} r={9} fill={SKIN} />
      <path d="M45 121v-12l5 5 5-7 5 7 5-5v10z" fill={SAFFRON} />
      <path d="M66 132Q100 114 142 130V146H66z" fill={RED} />
      <Figure x={182} y={184} s={1.7} />
      <Sheet x={194} y={122} w={28} h={38} r={6} c={PAPER} />
      <Figure x={252} y={182} s={1.55} c={GREEN} grey flip />
      <Figure x={294} y={182} s={1.55} c={PAPER} hat="none" cross flip />
      <Candle x={156} y={172} h={16} />
    </Pavilion>
  );
}

export function PilgrimLine() {
  return (
    <>
      <Sky />
      <Dome x={238} y={78} s={1.05} />
      <Minaret x={302} y={82} h={52} />
      <House x={116} y={100} w={52} h={34} door={false} />
      <Rampart y={144} h={58} gate={196} />
      <Ground y={142} />
      {[22, 52, 82, 112].map((x, i) => (
        <Figure key={x} x={x} y={186 - (i % 2) * 5} s={1.25} c={i % 2 ? '#8a8d7a' : PAPER} hat={i === 1 ? 'veil' : 'hood'} cross={i % 2 === 0} />
      ))}
      <Figure x={156} y={190} s={1.55} arm />
      <Figure x={246} y={172} s={1.2} c={GREEN} spear flip />
      <Figure x={288} y={190} s={1.35} c={SAFFRON} flip />
      <Figure x={322} y={190} s={1.35} c={GREEN} grey flip />
    </>
  );
}

export function BarefootFriar() {
  return (
    <>
      <Sky c={HAZE} />
      <path d="M0 98H350V128H0z" fill={SEA} />
      <path d="M30 110h40M150 114h50M270 108h34" stroke={SEA_LIGHT} strokeWidth={2} strokeLinecap="round" />
      <path d="M18 98q4-30-2-46M16 52q-18-8-26 6M16 52q14-12 28 0M16 52q-10-16-22-12M16 52q10-18 24-14M322 98q-4-26 2-40M324 58q-16-10-26 2M324 58q14-10 24 4M324 58q0-16 14-16" stroke={OLIVE} strokeWidth={5} fill="none" strokeLinecap="round" />
      <Ground y={126} />
      <Tent x={284} y={156} s={1.25} c={GREEN} flag />
      <Tent x={226} y={142} s={0.7} c={GREEN} />
      <Figure x={248} y={176} s={1.2} c={GREEN} spear flip />
      <Figure x={132} y={190} s={1.7} c="#8b6f50" hat="tonsure" short arm />
      <path d="M122 160h22" stroke={PAPER} strokeWidth={2.6} />
      <Figure x={88} y={188} s={1.55} grey />
      <Figure x={46} y={188} s={1.4} c="#8b6f50" hat="tonsure" />
    </>
  );
}

export function SilentDawn() {
  return (
    <>
      <Sky c="#e6b9a0" />
      <circle cx={252} cy={92} r={24} fill="#f6dc9c" />
      <Dome x={226} y={122} s={1.25} />
      <Minaret x={138} y={126} h={78} />
      <Minaret x={300} y={126} h={64} />
      <House x={20} y={134} w={62} h={30} door={false} />
      <House x={160} y={136} w={46} h={22} door={false} />
      <House x={262} y={136} w={76} h={20} door={false} />
      <path d="M0 134H350V200H0z" fill={STONE_DARK} />
      <path d="M0 150H350V158H0z" fill={STONE} />
      <path d={Array.from({ length: 12 }, (_, i) => `M${8 + i * 30} 150v-9h14v9z`).join('')} fill={STONE} />
      <Figure x={98} y={194} s={1.75} c={RED} hat="crown" />
      <Figure x={150} y={194} s={1.6} grey />
      <Figure x={284} y={194} s={1.5} c={GREEN} grey flip />
    </>
  );
}

export function AnnasKey() {
  return (
    <>
      <Sky />
      <rect x={96} y={22} width={176} height={132} fill={STONE} />
      <path d="M90 22h188v-7H90z" fill={STONE_DARK} />
      <path d="M150 154V92a30 30 0 0 1 60 0v62z" fill={BLUE} />
      <path d="M180 64v90" stroke={DARK} strokeWidth={2} />
      <circle cx={188} cy={116} r={3} fill={SAFFRON} />
      <path d="M112 74V60a8 8 0 0 1 16 0v14zM234 74V60a8 8 0 0 1 16 0v14z" fill={DARK} />
      <Tree x={308} y={154} s={1.4} />
      <Ground y={152} />
      <path d="M22 178v-24h48v24z" fill={STONE_DARK} />
      <path d="M22 156h48v-5H22zM28 152V118h36v34M46 118v18" stroke={WOOD} strokeWidth={4} fill="none" />
      <Figure x={136} y={194} s={1.6} grey arm />
      <Figure x={206} y={194} s={1.5} c="#8a8d7a" hat="hood" arm flip />
      <path d="M163 138a5 5 0 1 1 .1 0M168 138h14v6M176 138v5" stroke={SAFFRON} strokeWidth={3} fill="none" />
    </>
  );
}

export function ExactWord() {
  return (
    <Room>
      <path d="M130 22h90v66h-90z" fill={SKY} />
      <path d="M130 88V48a45 34 0 0 1 90 0v40z" fill={HAZE} />
      <Dome x={176} y={88} s={0.7} />
      <path d="M122 88h106v7H122z" fill={STONE_DARK} />
      <Figure x={92} y={186} s={1.8} sit grey />
      <Figure x={214} y={188} s={1.45} c={RED} hat="none" sit flip />
      <Figure x={262} y={188} s={1.45} c={GREEN} sit flip />
      <Figure x={308} y={188} s={1.4} c={SAFFRON} sit flip />
      <path d="M128 188h52l-7-22h-38z" fill={WOOD} />
      <Sheet x={140} y={150} w={26} h={18} r={-4} c={PAPER} />
    </Room>
  );
}

export function TwoCups() {
  return (
    <Room>
      <path d="M36 26h70v58H36zM244 26h70v58h-70z" fill="#c9ab73" />
      <path d="M36 54h70M244 54h70" stroke={WOOD} strokeWidth={4} />
      <path d="M46 52V38h12v14zM66 52V34h10v18zM86 52V40h12v12zM254 52V36h12v16zM276 52V40h10v12zM296 52V34h10v18z" fill={GREEN} />
      <Figure x={174} y={160} s={1.7} grey />
      <Figure x={72} y={188} s={1.6} c={PAPER} hat="none" cross sit />
      <Figure x={278} y={188} s={1.6} c={GREEN} sit flip />
      <Table x={114} y={146} w={122} />
      <path d="M128 146v-15h16v15zM144 134h5v8h-5z" fill={RED} />
      <path d="M204 146l-4-13h20l-4 13z" fill={BLUE} />
      <path d="M162 146q-6-20 12-20t12 20zM186 132l12-7M170 126v-6h8v6z" fill={SAFFRON} stroke={SAFFRON} strokeWidth={3} />
      <path d="M136 126q-4-6 0-12M210 128q-4-6 0-12" stroke={PAPER} strokeWidth={2} fill="none" />
    </Room>
  );
}

export function RoadsideInn() {
  return (
    <>
      <Sky c={NIGHT} />
      <Stars n={30} bottom={76} />
      <path d="M0 118Q80 86 170 108T350 98V160H0z" fill="#39405a" />
      <House x={150} y={154} w={132} h={78} door={false} c="#c0a777" />
      <path d="M172 154v-34a14 14 0 0 1 28 0v34z" fill="#f6cf74" />
      <Glow x={186} y={134} r={60} />
      <path d="M214 92h54v30h-54z" fill={PAPER} />
      <path d="M220 99h42M220 105h34M220 111h40M220 117h28" stroke={BLUE} strokeWidth={2} />
      <Ground y={152} c="#6d6350" d="#5b523f" />
      <Figure x={206} y={186} s={1.55} grey arm flip />
      <Figure x={112} y={190} s={1.4} c="#8a8d7a" hat="hood" />
      <Figure x={78} y={190} s={1.35} c={GREEN} />
      <Figure x={48} y={190} s={0.85} c={SAFFRON} hat="none" />
      <path d="M284 176v-20h40v20z" fill={STONE_DARK} />
      <path d="M288 160h32v5h-32z" fill={SEA_LIGHT} />
    </>
  );
}

export function WordList() {
  const r = scatter(40, 6);
  return (
    <Room>
      <rect width={350} height={200} fill="#c79f66" />
      <path d="M42 26Q108 12 175 30 242 12 308 26V172Q242 158 175 176 108 158 42 172z" fill={PAPER} />
      <path d="M175 30V176" stroke={STONE_DARK} strokeWidth={3} />
      {Array.from({ length: 7 }, (_, i) =>
        i === 4 ? null : (
          <g key={i} stroke={DARK} strokeWidth={2.6} strokeLinecap="round" fill="none">
            <path d={`M${66} ${50 + i * 16}h${(34 + r[i] * 44).toFixed()}`} />
            <path d={`M${284} ${50 + i * 16}q-8 5-16 0t-16 0${r[i + 9] > 0.4 ? 't-16 0' : ''}`} stroke={GREEN} />
          </g>
        ),
      )}
      <path d="M60 106H160V122H60zM190 106H292V122H190z" fill="#ecd9ac" />
      <path d="M70 118l20-8M100 118l16-8M212 118l18-8" stroke={STONE_DARK} strokeWidth={2} />
      <path d="M262 190 320 118l6 5-56 70-12 4z" fill={WOOD} />
      <path d="M20 190v-22h26v22z" fill={BLUE} />
      <path d="M24 168h18v-5H24z" fill={DARK} />
    </Room>
  );
}
