import type { ReactNode } from 'react';
import { Glow, Sheet, Stars, scatter } from './kit';

// Berlin in winter light: concrete, brick, lamp yellow and the postman's blue.
const SKY = '#cdd5d6';
const PLASTER = '#c9b79c';
const PLASTER_DARK = '#a89478';
const BRICK = '#a5604a';
const CONCRETE = '#b4b5b0';
const CONCRETE_DARK = '#94968f';
const STREET = '#8d8f8c';
const STREET_DARK = '#777a78';
const POST = '#2f4a63';
const YELLOW = '#e3b23c';
const RED = '#b1443a';
const GREEN = '#66745a';
const SKIN = '#e0b896';
const DARK = '#262a2e';
const WOOD = '#77563c';
const NIGHT = '#1f2a3d';
const PAPER = '#f6f0e0';

interface FigureProps {
  x: number;
  y: number;
  s?: number;
  c?: string;
  /** cap = postman, helmet = soldier, felt = man in a hat, scarf = woman in a headscarf. */
  hat?: 'cap' | 'helmet' | 'felt' | 'scarf' | 'none';
  bag?: boolean;
  gun?: boolean;
  arm?: boolean;
  skirt?: boolean;
  sit?: boolean;
  grey?: boolean;
  flip?: boolean;
}

/** A Berliner in a coat, 40 units tall like `Person`. */
function Figure({ x, y, s = 1, c = POST, hat = 'none', bag, gun, arm, skirt, sit, grey, flip }: FigureProps) {
  const hair = grey ? '#d7d5cf' : '#5a4030';
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {sit ? (
        <path d="M-6-15H12V0H7V-8H-6z" fill={DARK} />
      ) : (
        <path d="M-3.5-12V0M3.5-12V0" stroke={skirt ? SKIN : DARK} strokeWidth={4} />
      )}
      <path d={sit ? 'M-6-29Q0-32 6-29L7-12H-7z' : skirt ? 'M-6-28Q0-31 6-28L10-8H-10z' : 'M-7-28Q0-31 7-28L7-10H-7z'} fill={c} />
      {arm && <path d="M5-26 15-36" stroke={c} strokeWidth={4} strokeLinecap="round" />}
      <circle cy={-34} r={4.8} fill={SKIN} />
      {hat === 'none' && <path d="M-5.4-33Q-6-40 0-40T5-35Q0-37-5.4-33z" fill={hair} />}
      {hat === 'cap' && <path d="M-6-36Q-6-42 0-42T6-37H10V-35H-6z" fill={POST} />}
      {hat === 'cap' && <circle cx={1} cy={-39} r={1.3} fill={YELLOW} />}
      {hat === 'helmet' && <path d="M-8-34Q-6-42 0-42T8-34z" fill={GREEN} />}
      {hat === 'felt' && <path d="M-9-36H9V-38H5L4-43H-4L-5-38H-9z" fill={DARK} />}
      {hat === 'scarf' && <path d="M-6-31Q-7-41 0-41T5-37Q-1-37-2-30z" fill={RED} />}
      {bag && <path d="M-6-28 8-15" stroke={WOOD} strokeWidth={1.8} />}
      {bag && <path d="M3-18H15V-8H3z" fill={WOOD} />}
      {gun && <path d="M-7-10 9-28" stroke={DARK} strokeWidth={2.4} />}
    </g>
  );
}

const Sky = ({ c = SKY }: { c?: string }) => <rect width={350} height={200} fill={c} />;
const Street = ({ y = 152, c = STREET, d = STREET_DARK }: { y?: number; c?: string; d?: string }) => (
  <>
    <path d={`M0 ${y}H350V200H0z`} fill={c} />
    <path d={`M0 ${y}H350v6H0z`} fill={d} />
  </>
);

interface HouseProps {
  x: number;
  y: number;
  w?: number;
  floors?: number;
  c?: string;
  /** Windows by index, counted from the top left. */
  lit?: number[];
  bricked?: boolean;
  dark?: string;
}

/** A Berlin tenement: three windows to a floor, a door in the middle. */
function House({ x, y, w = 78, floors = 4, c = PLASTER, lit = [], bricked, dark = '#55606a' }: HouseProps) {
  const h = floors * 27 + 6;
  return (
    <g>
      <rect x={x} y={y - h} width={w} height={h} fill={c} />
      <path d={`M${x - 3} ${y - h}h${w + 6}v-5h${-w - 6}z`} fill={PLASTER_DARK} />
      {Array.from({ length: floors * 3 }, (_, i) => {
        const wx = x + 9 + (i % 3) * ((w - 30) / 2);
        const wy = y - h + 8 + Math.floor(i / 3) * 27;
        const door = i === floors * 3 - 2;
        const fill = lit.includes(i) ? '#f4cf72' : bricked ? BRICK : door ? WOOD : dark;
        return (
          <g key={i}>
            <rect x={wx} y={wy} width={12} height={door ? y - wy : 16} fill={fill} />
            {bricked && !lit.includes(i) && <path d={`M${wx} ${wy + 5}h12M${wx} ${wy + 10}h12`} stroke="#c98a74" strokeWidth={1} />}
          </g>
        );
      })}
    </g>
  );
}

const Wire = ({ y, x = 0, w = 350 }: { y: number; x?: number; w?: number }) => {
  const n = Math.round(w / 24);
  return (
    <g stroke={DARK} strokeWidth={1.5} fill="none">
      <path d={Array.from({ length: n }, (_, i) => `M${x + i * 24} ${y}a12 9 0 1 1 22 0a12 9 0 1 1-22 0`).join('')} />
      <path d={`M${x} ${y - 14}H${x + w}M${x} ${y + 2}H${x + w}`} />
      <path d={Array.from({ length: Math.ceil(n / 3) + 1 }, (_, i) => `M${x + i * 72} ${y + 16}V${y - 22}`).join('')} strokeWidth={4} stroke={WOOD} />
    </g>
  );
};

const Wall = ({ y, h = 40 }: { y: number; h?: number }) => (
  <g>
    <rect y={y - h} width={350} height={h} fill={CONCRETE} />
    <path d={Array.from({ length: 8 }, (_, i) => `M${20 + i * 44} ${y - h}v${h}`).join('')} stroke={CONCRETE_DARK} strokeWidth={2} />
    <rect y={y - h - 5} width={350} height={8} rx={4} fill={CONCRETE_DARK} />
  </g>
);

const Letter = ({ x, y, w = 30, r = 0, open }: { x: number; y: number; w?: number; r?: number; open?: boolean }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    {open && <path d={`M0 0 ${w / 2} ${-w * 0.36} ${w} 0z`} fill="#e3d8bf" />}
    <rect width={w} height={w * 0.64} fill={PAPER} stroke="#c8b896" />
    <rect x={w - 8} y={3} width={5} height={6} fill={RED} />
    <path d={`M5 ${w * 0.3}h${w * 0.45}M5 ${w * 0.44}h${w * 0.35}`} stroke={DARK} strokeWidth={1.2} />
  </g>
);

const Bike = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={DARK} strokeWidth={2.4}>
    <circle cx={-18} cy={-11} r={11} />
    <circle cx={18} cy={-11} r={11} />
    <path d="M-18-11-6-27H12L0-11H-18M0-11-8-31M18-11 10-34H17M-13-31H-4" stroke={YELLOW} />
    <path d="M14-30H28V-19H14z" fill={WOOD} stroke="none" />
  </g>
);

function Room({ wall = '#b9b08f', floor = '#806a52', children }: { wall?: string; floor?: string; children?: ReactNode }) {
  return (
    <>
      <rect width={350} height={200} fill={wall} />
      <rect y={150} width={350} height={50} fill={floor} />
      {children}
    </>
  );
}
const Table = ({ x, y, w }: { x: number; y: number; w: number }) => <path d={`M${x} ${y}h${w}v7H${x}zM${x + 7} ${y + 7}h7v34h-7zM${x + w - 14} ${y + 7}h7v34h-7z`} fill={WOOD} />;

export function BarbedWire() {
  return (
    <>
      <Sky c="#e3d8c4" />
      <House x={8} y={132} />
      <House x={92} y={132} w={70} floors={3} c="#bfae9f" />
      <House x={196} y={132} w={70} floors={3} c="#c7b48b" />
      <House x={272} y={132} c="#b9a59a" />
      <Street y={130} />
      <Figure x={236} y={150} s={0.95} c={RED} skirt arm flip />
      <Wire y={160} />
      <Figure x={62} y={192} s={1.45} hat="cap" bag />
      <Figure x={150} y={190} s={1.3} c={GREEN} hat="helmet" gun />
      <Figure x={306} y={190} s={1.3} c={GREEN} hat="helmet" gun />
    </>
  );
}

export function EmptiedHouses() {
  return (
    <>
      <Sky c="#aab3bb" />
      <House x={6} y={150} w={92} floors={5} bricked />
      <House x={104} y={150} w={92} floors={5} c="#bfae9f" lit={[4, 7]} bricked />
      <Street y={150} />
      <path d="M216 164V104h84v60z" fill={GREEN} />
      <path d="M300 164V122h26l14 18v24z" fill="#55634c" />
      <path d="M308 128h15l8 12h-23z" fill="#d5dfe0" />
      <path d="M226 104V88h20v16zM252 104V80h12v24zM270 104V92h24v12z" fill={WOOD} />
      <circle cx={238} cy={166} r={11} fill={DARK} />
      <circle cx={316} cy={166} r={11} fill={DARK} />
      <Figure x={134} y={192} s={1.35} c="#7a6a86" skirt grey sit />
      <path d="M116 192v-22h34v22z" fill={WOOD} />
      <path d="M116 178h34M130 170v-5h8v5" stroke={YELLOW} strokeWidth={2} fill="none" />
      <Figure x={72} y={192} s={1.45} hat="cap" bag />
      <Figure x={196} y={186} s={1.15} c={GREEN} hat="helmet" gun flip />
    </>
  );
}

export function PermitDesk() {
  return (
    <Room wall="#c8bf9d">
      <path d="M22 18h84v54H22z" fill="#d7e2ea" stroke={PAPER} strokeWidth={5} />
      <path d="M64 18v54M22 45h84" stroke={PAPER} strokeWidth={4} />
      <circle cx={42} cy={32} r={2} fill="#fff" />
      <circle cx={84} cy={56} r={2} fill="#fff" />
      <circle cx={78} cy={30} r={2} fill="#fff" />
      <path d="M288 150 314 60 340 150z" fill={GREEN} />
      <path d="M314 52l3 7h7l-6 5 2 7-6-4-6 4 2-7-6-5h7z" fill={YELLOW} />
      <circle cx={308} cy={104} r={3} fill={RED} />
      <circle cx={322} cy={126} r={3} fill={YELLOW} />
      <circle cx={302} cy={136} r={3} fill={RED} />
      <Figure x={62} y={176} s={1.45} hat="cap" />
      <Table x={34} y={146} w={104} />
      <Sheet x={84} y={122} w={20} h={24} r={3} c={PAPER} />
      <Sheet x={110} y={126} w={20} h={20} r={-5} c={PAPER} />
      <Figure x={164} y={184} s={1.4} c={RED} hat="scarf" skirt flip />
      <Figure x={198} y={184} s={1.4} c="#6b5a4a" hat="felt" flip />
      <Figure x={232} y={184} s={1.4} c="#58727f" skirt grey flip />
      <Figure x={264} y={184} s={1.35} c="#7d7461" flip />
    </Room>
  );
}

export function NumberFiftyFive() {
  return (
    <>
      <Sky c="#46506a" />
      <House x={4} y={140} w={96} floors={4} c="#7b7282" lit={[3]} dark="#343b4c" />
      <House x={216} y={140} w={130} floors={4} c="#716a7a" lit={[5]} dark="#343b4c" />
      <rect x={104} y={26} width={108} height={114} fill="#8a7d83" />
      <path d="M132 140V86a26 26 0 0 1 52 0v54z" fill="#1d2230" />
      <Glow x={158} y={70} r={42} />
      <rect x={144} y={36} width={28} height={18} rx={2} fill="#f5f1e2" />
      <text x={158} y={51} fontSize={15} textAnchor="middle" fill={DARK}>
        55
      </text>
      <Street y={138} c="#5b6070" d="#4c5162" />
      <path d="M60 178H350V200H60z" fill="#3e3630" />
      <path d="M150 178h26v8H350v12H150z" fill="#15171e" />
      <Figure x={88} y={176} s={1.35} hat="cap" bag />
      <Figure x={236} y={176} s={1.25} c="#7d6a52" hat="felt" flip />
      <Figure x={264} y={176} s={1.2} c={RED} skirt flip />
      <Figure x={286} y={176} s={0.75} c={YELLOW} flip />
    </>
  );
}

export function CoffeeWithGrey() {
  return (
    <Room wall="#8f9a8a" floor="#5f5347">
      <path d="M120 22h112v76H120z" fill={SKY} stroke={WOOD} strokeWidth={6} />
      <path d="M172 98V58l3-34 3 34v40z" fill={CONCRETE_DARK} />
      <circle cx={175} cy={54} r={8} fill={CONCRETE_DARK} />
      <path d="M124 98V82h24v16zM204 98V76h22v22z" fill={PLASTER_DARK} />
      <Figure x={104} y={186} s={1.8} hat="cap" sit />
      <Figure x={246} y={186} s={1.8} c="#7e8286" hat="felt" sit flip />
      <Table x={132} y={144} w={86} />
      <path d="M142 134h14v10h-14zM194 134h14v10h-14z" fill={PAPER} />
      <path d="M149 130q-4-6 0-12M201 130q-4-6 0-12" stroke={PAPER} strokeWidth={2} fill="none" />
      <path d="M166 141h20v3h-20z" fill={RED} />
    </Room>
  );
}

export function BrokenParcel() {
  return (
    <Room wall="#a9a58d">
      <path d="M176 150v-40h50v40zM226 150v-54h46v54zM272 150v-36h60v36zM196 110V76h52v34zM262 96V62h48v34zM214 76V48h40v28z" fill="#b98f5e" />
      <path d="M201 110v40M176 130h50M249 96v54M302 114v36M222 76v34M286 62v34M234 48v28" stroke="#e8dcc0" strokeWidth={2.4} />
      <Figure x={56} y={190} s={1.8} hat="cap" arm />
      <path d="M86 178v-28h62v28z" fill="#b98f5e" />
      <path d="M86 150 74 138 100 142zM148 150l14-10-26 2z" fill="#9c7447" />
      <path d="M96 150v-20h16v20z" fill={RED} />
      <path d="M98 138h12" stroke={YELLOW} strokeWidth={4} />
      <path d="M118 150V126h20v24z" fill={POST} />
      <path d="M121 131h14M121 136h10" stroke={YELLOW} strokeWidth={1.6} />
      <path d="M160 186h36l4-8h-36z" fill={PAPER} />
      <path d="M170 182h18" stroke={DARK} strokeWidth={1.2} />
    </Room>
  );
}

export function EmptyEnvelope() {
  return (
    <>
      <Sky c="#d5cdb9" />
      <House x={10} y={150} w={150} floors={4} c="#c0a98c" />
      <rect x={196} width={154} height={200} fill="#77806f" />
      <rect x={196} y={150} width={154} height={50} fill="#574d42" />
      <path d="M212 26h122v74H212z" fill={WOOD} />
      <path d="M212 50h122M212 75h122M242 26v74M273 26v74M304 26v74" stroke="#4d3829" strokeWidth={3} />
      {[218, 249, 280, 311].map((x, i) => (
        <Letter key={x} x={x} y={32 + (i % 3) * 25} w={18} />
      ))}
      <path d="M0 150H196V200H0z" fill={STREET} />
      <Figure x={84} y={188} s={1.5} c="#8a5a6a" skirt />
      <Figure x={236} y={192} s={1.6} hat="cap" bag />
      <path d="M280 192l-5-34h42l-5 34z" fill={DARK} />
      <path d="M284 158 278 146 292 152 300 142 306 154z" fill={PAPER} />
      <Letter x={256} y={128} w={34} r={-8} open />
      <path d="M194 0h5v200h-5z" fill={DARK} />
    </>
  );
}

export function FallingTower() {
  return (
    <>
      <Sky c="#d9dfe2" />
      <g transform="rotate(17 190 128)">
        <path d="M170 134V54h38v80z" fill={BRICK} />
        <path d="M166 54 189-6 212 54z" fill="#5d7f78" />
        <path d="M182 68h14v24h-14z" fill={DARK} />
        <circle cx={189} cy={106} r={6} fill={PAPER} />
      </g>
      <g fill="#c2bbb0">
        <circle cx={160} cy={130} r={24} />
        <circle cx={196} cy={124} r={30} />
        <circle cx={232} cy={132} r={22} />
        <circle cx={132} cy={138} r={15} />
      </g>
      <path d="M282 136V68h12v68zM272 68V46h32v22z" fill={CONCRETE_DARK} />
      <path d="M276 52h24v9h-24z" fill={DARK} />
      <path d="M0 134H350V170H0z" fill="#e8ebea" />
      <Wall y={174} h={34} />
      <Street y={172} c="#dfe3e3" d="#c6cccc" />
      <Bike x={64} y={194} s={1.05} />
      <Figure x={104} y={194} s={1.4} />
      <path d="M116 170h13v-3h-13zM118 167v-5h9v5z" fill={POST} />
      <Figure x={236} y={194} s={1.3} c="#7a6a86" skirt grey />
      <Figure x={262} y={194} s={1.3} c="#6b5a4a" />
    </>
  );
}

export function BallotBox() {
  return (
    <Room wall="#c4b48f">
      <path d="M20 30H330V44H20z" fill={RED} />
      <path d="M262 150V62h66v88z" fill="#8a7a62" />
      <path d="M268 62h54v78q-14-6-27 0t-27 0z" fill={GREEN} />
      <Table x={104} y={144} w={92} />
      <path d="M126 144v-42h48v42z" fill="#d7c08a" />
      <path d="M138 102h24v4h-24z" fill={DARK} />
      <path d="M142 104l3-20 14 3-4 17z" fill={PAPER} />
      <Figure x={88} y={188} s={1.6} arm />
      <Figure x={48} y={188} s={1.45} c="#8a5a6a" skirt />
      <Figure x={222} y={188} s={1.5} c="#6f7376" flip />
      <path d="M210 150h18v12h-18z" fill={PAPER} />
      <circle cx={232} cy={72} r={11} fill={PAPER} stroke={DARK} strokeWidth={2} />
      <path d="M232 72v-7M232 72h5" stroke={DARK} strokeWidth={1.8} />
    </Room>
  );
}

export function BridgeNight() {
  const r = scatter(60, 4);
  return (
    <>
      <Sky c={NIGHT} />
      <Stars n={18} bottom={50} />
      <path d="M0 126Q175-14 350 126" stroke="#5b6d78" strokeWidth={9} fill="none" />
      <path d={[40, 80, 120, 160, 200, 240, 280, 314].map((x) => `M${x} 128V${(126 - (4 * 70 * x * (350 - x)) / 122500).toFixed()}`).join('')} stroke="#5b6d78" strokeWidth={3.5} />
      <path d="M0 126H350V200H0z" fill="#434b57" />
      <Glow x={92} y={74} r={52} />
      <Glow x={262} y={74} r={52} />
      <path d="M92 128V72M262 128V72" stroke={DARK} strokeWidth={4} />
      <circle cx={92} cy={70} r={6} fill="#ffe9ac" />
      <circle cx={262} cy={70} r={6} fill="#ffe9ac" />
      <path d="M36 132 122 82" stroke={RED} strokeWidth={6} />
      <path d="M58 119l14-8M86 103l14-8" stroke={PAPER} strokeWidth={6} />
      <path d="M26 144v-24h16v24z" fill={CONCRETE} />
      {Array.from({ length: 22 }, (_, i) => (
        <Figure
          key={i}
          x={14 + ((i * 47) % 326)}
          y={150 + Math.floor(i / 8) * 15}
          s={0.95 + Math.floor(i / 8) * 0.12}
          c={[RED, '#58727f', YELLOW, '#7a6a86', GREEN, '#8a7358'][Math.floor(r[i] * 6)]}
          arm={r[i + 22] > 0.45}
          flip={r[i + 30] > 0.6}
        />
      ))}
      <Figure x={176} y={198} s={1.5} hat="cap" bag />
    </>
  );
}

export function ReadingRoom() {
  return (
    <Room wall="#a3aaa6" floor="#6a665e">
      <path d="M12 20h136v130H12z" fill="#6c7370" />
      {Array.from({ length: 24 }, (_, i) => (
        <rect key={i} x={18 + (i % 8) * 16} y={26 + Math.floor(i / 8) * 42} width={13} height={34} fill={['#c3a878', '#b18f63', '#d0bd95'][i % 3]} />
      ))}
      <path d="M12 62h136M12 104h136M12 146h136" stroke="#4c5250" strokeWidth={3} />
      <Figure x={214} y={186} s={1.7} c="#8a5a6a" skirt sit grey />
      <Table x={208} y={148} w={96} />
      <Sheet x={240} y={126} w={26} h={22} r={-3} c={PAPER} />
      <path d="M272 146V132h22v14z" fill="#c3a878" />
      <Figure x={326} y={192} s={1.6} c="#6f7376" grey flip />
    </Room>
  );
}

export function LateMail() {
  return (
    <>
      <Sky c="#e9dfc6" />
      <House x={6} y={150} w={90} floors={4} />
      <rect x={200} width={150} height={150} fill="#bd8f74" />
      <path d="M236 150V46h66v104z" fill="#f0d79a" />
      <path d="M230 150V40h78v110h-6V46h-66v104z" fill={PAPER} />
      <Street y={150} c="#b9b19d" d="#a39b88" />
      <path d="M226 158v-8h86v8z" fill={CONCRETE} />
      <Figure x={268} y={156} s={1.6} c="#7a6a86" skirt grey flip />
      <Figure x={192} y={190} s={1.65} hat="cap" bag grey arm />
      <Letter x={210} y={118} w={26} r={-10} />
      <Bike x={92} y={190} s={1.25} />
      <Letter x={108} y={146} w={18} r={12} />
      <path d="M318 150v-16h16v16z" fill={BRICK} />
      <path d="M326 134q-12-6-8-16 8 2 8 10 0-10 9-12 3 12-9 18z" fill={GREEN} />
    </>
  );
}

export function FrogFountain() {
  return (
    <>
      <Sky c="#bcd6dc" />
      <path d="M0 150V36h74v114z" fill="#d79b72" />
      <path d="M-4 38H80L70 26H0z" fill="#b9623f" />
      <path d="M14 56h12v20H14zM46 56h12v20H46zM14 96h12v20H14zM46 96h12v20H46z" fill={GREEN} />
      <path d="M86 150V74H350v76H312v-22a24 24 0 0 0-48 0v22h-26v-22a24 24 0 0 0-48 0v22h-26v-22a24 24 0 0 0-48 0v22z" fill="#e6d6b4" />
      <path d="M86 66H350v10H86z" fill="#d1bd95" />
      <Street y={148} c="#d8c6a2" d="#c4b18a" />
      <path d="M122 188v-36h106v36z" fill="#e6ddc8" />
      <path d="M130 157h90v9h-90z" fill="#6aa7b5" />
      <path d="M200 152q-4-15 11-15t11 15z" fill="#6f8a5e" />
      <circle cx={211} cy={139} r={6.5} fill="#b9c98f" />
      <circle cx={209} cy={137} r={2.2} fill="#f4f6da" />
      <Figure x={250} y={192} s={1.55} grey arm flip />
      <Figure x={288} y={192} s={1.5} c={RED} skirt grey flip />
      <path d="M306 192v-22h20v22zM311 170v-5h10v5" fill={WOOD} />
      <Letter x={90} y={172} w={22} r={-8} />
    </>
  );
}

export function LastRound() {
  return (
    <>
      <Sky c="#f0dcb4" />
      <House x={4} y={150} w={82} floors={4} lit={[1, 4, 6, 9]} />
      <House x={92} y={150} w={82} floors={4} c="#bfae9f" lit={[0, 5, 7, 11]} />
      <House x={180} y={150} w={82} floors={4} c="#c7b48b" lit={[2, 3, 8, 9]} />
      <House x={268} y={150} w={82} floors={4} c="#b9a59a" lit={[1, 6, 8]} />
      <path d="M0 40Q90 66 175 40T350 40" stroke={DARK} strokeWidth={1.4} fill="none" />
      {[24, 62, 100, 138, 200, 238, 276, 314].map((x, i) => (
        <path key={x} d={`M${x - 7} ${i % 4 === 1 || i % 4 === 2 ? 51 : 46}h14l-7 13z`} fill={[RED, YELLOW, POST, GREEN][i % 4]} />
      ))}
      <Street y={150} c="#b9b19d" d="#a39b88" />
      <Figure x={174} y={194} s={1.65} hat="cap" bag grey arm />
      <Figure x={46} y={186} s={1.3} c="#8a5a6a" skirt grey arm />
      <Figure x={84} y={188} s={0.85} c={YELLOW} arm />
      <Figure x={118} y={188} s={1.35} c="#58727f" />
      <Figure x={236} y={188} s={1.35} c={RED} skirt flip arm />
      <Figure x={272} y={188} s={1.35} c="#6b5a4a" hat="felt" flip />
      <Figure x={308} y={186} s={1.3} c="#7a6a86" skirt grey flip />
    </>
  );
}

export function OldStamps() {
  return (
    <Room wall="#d9c99c">
      <path d="M212 18h112v78H212z" fill={SKY} stroke={PAPER} strokeWidth={6} />
      <path d="M264 96V54l3-32 3 32v42z" fill={CONCRETE_DARK} />
      <circle cx={267} cy={50} r={8} fill={CONCRETE_DARK} />
      <path d="M22 26h84v52H22z" fill={YELLOW} />
      <path d="M44 58q0-16 14-16h14v16zM74 48h12M58 42v-6h10" stroke={DARK} strokeWidth={3} fill="none" />
      <Figure x={78} y={190} s={1.7} hat="cap" grey />
      <Table x={106} y={142} w={136} />
      {[RED, GREEN, POST, BRICK].map((c, i) => (
        <g key={c}>
          <rect x={114 + i * 22} y={122 - (i % 2) * 3} width={16} height={19} fill={PAPER} />
          <rect x={117 + i * 22} y={125 - (i % 2) * 3} width={10} height={13} fill={c} />
        </g>
      ))}
      <Figure x={268} y={190} s={1.65} c="#58727f" arm flip />
      <rect x={228} y={108} width={20} height={26} fill={PAPER} />
      <rect x={231} y={111} width={14} height={20} fill="#8fb4c4" />
      <path d="M237 131v-9l1-9 1 9v9z" fill={PAPER} />
      <circle cx={238} cy={120} r={2.8} fill={PAPER} />
    </Room>
  );
}
