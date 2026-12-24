import type { ReactNode } from 'react';
import { Candle, Glow, Sheet, Stars, scatter } from './kit';

// Fresco colours: Pompeian red, travertine, umber pine and pale sky.
const SKY = '#d8e4e2';
const DUSK = '#eebf8f';
const STONE = '#efe6d3';
const SHADE = '#cdbfa3';
const RED = '#a63a2c';
const TILE = '#b9623f';
const GROUND = '#cfb78b';
const GROUND_DARK = '#b89d6e';
const GREEN = '#55714f';
const DARK = '#2c2526';
const GOLD = '#d5a443';
const SKIN = '#d9a783';
const WATER = '#5f9fb0';
const WOOD = '#7c5538';
const BLUE = '#46617e';
const NIGHT = '#28304a';
const TOGA = '#fbf6ea';

interface RomanProps {
  x: number;
  y: number;
  s?: number;
  /** toga = senator with a purple edge, tunic = anyone else, armour = soldier. */
  dress?: 'toga' | 'tunic' | 'armour';
  c?: string;
  shield?: boolean;
  spear?: boolean;
  arm?: boolean;
  sit?: boolean;
  grey?: boolean;
  flip?: boolean;
}

/** A Roman, 40 units tall like `Person`. */
function Roman({ x, y, s = 1, dress = 'tunic', c = BLUE, shield, spear, arm, sit, grey, flip }: RomanProps) {
  const long = dress === 'toga';
  const cloth = long ? TOGA : dress === 'armour' ? RED : c;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {spear && <path d="M11-52V0" stroke={DARK} strokeWidth={1.6} />}
      {sit ? (
        <path d="M-6-15H12V0H7V-8H-6z" fill={cloth} />
      ) : (
        <path d="M-4-12V0M4-12V0" stroke={SKIN} strokeWidth={3.4} strokeLinecap="round" />
      )}
      {!sit && <path d={long ? 'M-6-28Q0-31 6-28L9-1H-9z' : 'M-6-28Q0-31 6-28L8-9H-8z'} fill={cloth} />}
      {sit && <path d="M-6-29Q0-32 6-29L7-12H-7z" fill={cloth} />}
      {long && <path d="M5-28Q-6-18-7-4" stroke="#8a3558" strokeWidth={2.2} fill="none" />}
      {dress === 'armour' && <path d="M-6-28Q0-31 6-28L6-16H-6z" fill="#a9a7a3" />}
      {arm && <path d="M5-26 15-35" stroke={SKIN} strokeWidth={3.4} strokeLinecap="round" />}
      <circle cy={-35} r={4.7} fill={SKIN} />
      {dress === 'armour' ? (
        <>
          <path d="M-6-34Q-6-42 0-42T6-34z" fill="#c9a24d" />
          <path d="M-5-42Q0-49 6-42" stroke={RED} strokeWidth={3} fill="none" />
        </>
      ) : (
        <path d="M-5-34Q-6-41 0-41T5-36Q0-38-5-34z" fill={grey ? '#dcd8d0' : '#4b3527'} />
      )}
      {shield && (
        <g>
          <path d="M3-27H15V-5H3z" fill={RED} />
          <path d="M3-27H15V-5H3zM9-27v22" stroke={GOLD} strokeWidth={1.4} fill="none" />
          <circle cx={9} cy={-16} r={2.4} fill={GOLD} />
        </g>
      )}
    </g>
  );
}

const Sky = ({ c = SKY }: { c?: string }) => <rect width={350} height={200} fill={c} />;
const Ground = ({ y = 154, c = GROUND, d = GROUND_DARK }: { y?: number; c?: string; d?: string }) => (
  <>
    <path d={`M0 ${y}Q170 ${y - 6} 350 ${y}V200H0z`} fill={c} />
    <path d={`M0 ${y + 26}Q120 ${y + 18} 220 ${y + 27}T350 ${y + 23}V200H0z`} fill={d} />
  </>
);
const Pine = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0Q3-30 0-56M0-40-12-58M1-40 14-58" stroke={WOOD} strokeWidth={4} fill="none" />
    <path d="M-34-56Q-30-74-8-72 8-82 22-70 38-68 36-56 0-50-34-56z" fill={GREEN} />
  </g>
);

/** A columned front; `w` is the width of the steps. */
function Temple({ x, y, w = 140, h = 64, n = 6, c = STONE, d = SHADE }: { x: number; y: number; w?: number; h?: number; n?: number; c?: string; d?: string }) {
  const gap = (w - 24) / (n - 1);
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M10-8H${w - 10}V${-h}H10z`} fill={d} />
      {Array.from({ length: n }, (_, i) => (
        <path key={i} d={`M${7 + i * gap}-8h10v${8 - h}h-10z`} fill={c} />
      ))}
      <path d={`M0 0H${w}V-4H0zM4-4H${w - 4}V-9H4zM2 ${-h}H${w - 2}v-8H2z`} fill={c} />
      <path d={`M0 ${-h - 8}L${w / 2} ${-h - 32}L${w} ${-h - 8}z`} fill={TILE} />
      <path d={`M16 ${-h - 10}L${w / 2} ${-h - 26}L${w - 16} ${-h - 10}z`} fill={c} />
    </g>
  );
}

/** A run of aqueduct arches with water in the channel on top. */
function Arches({ x = 0, y, n = 7, w = 50, h = 74, c = STONE, d = SHADE }: { x?: number; y: number; n?: number; w?: number; h?: number; c?: string; d?: string }) {
  return (
    <g>
      <path d={`M${x} ${y - h}h${n * w}v14h${-n * w}z`} fill={c} />
      <path d={`M${x} ${y - h - 4}h${n * w}v5h${-n * w}z`} fill={WATER} />
      {Array.from({ length: n }, (_, i) => {
        const a = x + i * w;
        return <path key={i} d={`M${a} ${y}V${y - h + 13}H${a + w}V${y}H${a + w - 8}V${y - h + 44}A${w / 2 - 8} ${w / 2 - 8} 0 0 0 ${a + 8} ${y - h + 44}V${y}z`} fill={i % 2 ? c : d} />;
      })}
    </g>
  );
}

const Insula = ({ x, y, w = 60, floors = 4 }: { x: number; y: number; w?: number; floors?: number }) => (
  <g>
    <rect x={x} y={y - floors * 24} width={w} height={floors * 24} fill="#d79b72" />
    <path d={`M${x - 5} ${y - floors * 24}h${w + 10}l-8-10h${-w + 6}z`} fill={TILE} />
    {Array.from({ length: floors * 3 }, (_, i) => (
      <rect key={i} x={x + 8 + (i % 3) * ((w - 24) / 2)} y={y - 18 - Math.floor(i / 3) * 24} width={8} height={11} fill={DARK} opacity={0.75} />
    ))}
  </g>
);
function Room({ wall = '#b5503c', floor = '#8c6d50', children }: { wall?: string; floor?: string; children?: ReactNode }) {
  return (
    <>
      <rect width={350} height={200} fill={wall} />
      <path d="M0 118H350V152H0z" fill={DARK} opacity={0.25} />
      <path d="M0 116H350v3H0z" fill={GOLD} />
      <rect y={152} width={350} height={48} fill={floor} />
      {children}
    </>
  );
}
const Table = ({ x, y, w }: { x: number; y: number; w: number }) => <path d={`M${x} ${y}h${w}v7H${x}zM${x + 7} ${y + 7}h7v32h-7zM${x + w - 14} ${y + 7}h7v32h-7z`} fill={WOOD} />;
const Tablet = ({ x, y, r = 0 }: { x: number; y: number; r?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect width={26} height={18} fill={WOOD} />
    <rect x={3} y={3} width={20} height={12} fill="#3d3a30" />
    <path d="M5 7h14M5 11h10" stroke="#d9c98f" strokeWidth={1.2} />
  </g>
);
const Statue = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#e3ddcf">
    <path d="M-17 0V-20H17V0z" fill={SHADE} />
    <path d="M-9-20-7-62Q0-66 7-62L10-20z" />
    <circle cy={-71} r={7} />
    <path d="M6-58 20-72" stroke="#e3ddcf" strokeWidth={5} strokeLinecap="round" />
  </g>
);

export function Forum() {
  return (
    <>
      <Sky c="#d9cfc0" />
      <path d="M236 60q-16-22 2-34t-2-30M262 58q-10-18 6-30" stroke="#7a706a" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.7} />
      <Temple x={16} y={136} w={132} />
      <path d="M200 136V72l16 8 14-18 18 14 20-10 18 16V136z" fill="#5b4a44" />
      <path d="M218 136v-26h16v26zM250 136v-26h16v26z" fill="#e8813c" />
      <Ground y={134} />
      {[126, 156, 186, 216].map((x) => (
        <Roman key={x} x={x} y={176} s={1.25} dress="armour" shield />
      ))}
      {[18, 46, 74].map((x, i) => (
        <Roman key={x} x={x} y={192} s={1.2} c={[BLUE, GREEN, WOOD][i]} arm />
      ))}
      <circle cx={104} cy={128} r={3.4} fill={DARK} />
      <circle cx={92} cy={112} r={3} fill={DARK} />
      <Roman x={300} y={186} s={1.3} dress="toga" />
    </>
  );
}

export function RubiconNight() {
  return (
    <>
      <Sky c={NIGHT} />
      <Stars />
      <Pine x={318} y={146} s={1.2} />
      <path d="M36 150V72H192V150z" fill="#a98a72" />
      <path d="M26 74 44 54H184L202 74z" fill="#7a4433" />
      <path d="M96 150V98h36v52z" fill="#f3cf7c" />
      <path d="M54 92h16v16H54zM158 92h16v16h-16z" fill={DARK} />
      <Ground y={148} c="#5a5a5c" d="#4b4b50" />
      <Glow x={114} y={136} r={60} />
      <Roman x={98} y={184} s={1.5} dress="armour" />
      <Roman x={134} y={184} s={1.5} dress="toga" flip />
      <path d="M220 170h72v-24h-72z" fill={WOOD} />
      <circle cx={238} cy={174} r={12} fill="none" stroke={DARK} strokeWidth={4} />
      <circle cx={276} cy={174} r={12} fill="none" stroke={DARK} strokeWidth={4} />
      <path d="M226 146v-12h22v12zM252 146v-18h16v18z" fill="#c9a67a" />
    </>
  );
}

const Tent = ({ x, y, s = 1, c = STONE }: { x: number; y: number; s?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-40 0 0-46 40 0z" fill={c} />
    <path d="M-12 0 0-30 12 0z" fill={DARK} />
  </g>
);

export function Pharsalus() {
  return (
    <>
      <Sky c={DUSK} />
      <path d="M0 96 60 64 130 92 210 58 290 90 350 70V140H0z" fill="#a58f78" />
      <Ground y={124} />
      <path d="M0 122h110v-12H0zM240 122h110v-12H240z" fill={WOOD} />
      <path d="M6 110V98M22 110V98M38 110V98M54 110V98M70 110V98M86 110V98M102 110V98M246 110V98M262 110V98M278 110V98M294 110V98M310 110V98M326 110V98" stroke={WOOD} strokeWidth={6} />
      <Tent x={62} y={158} s={0.9} />
      <Tent x={292} y={160} s={1} />
      <Tent x={176} y={166} s={1.7} c="#c25b45" />
      <path d="M116 168h34v-3h-34zM206 168h34v-3h-34z" fill={GOLD} />
      <Roman x={176} y={180} s={1.35} c="#8d8578" sit grey />
      <Roman x={222} y={192} s={1.45} dress="armour" flip />
      <path d="M58 190q16-14 36 0z" fill={RED} />
      <circle cx={54} cy={186} r={6} fill={SKIN} />
      <path d="M256 190h26" stroke="#8b8b8b" strokeWidth={3} />
      <path d="M318 192V150l14 6-14 6" stroke={DARK} strokeWidth={2.4} fill={RED} />
    </>
  );
}

export function Pelusium() {
  return (
    <>
      <Sky c="#ecd9a8" />
      <circle cx={292} cy={40} r={15} fill="#e7a04c" />
      <rect y={96} width={350} height={60} fill={WATER} />
      <path d="M30 108h40M120 118h50M260 106h40M90 140h46" stroke="#b7dadd" strokeWidth={2.2} strokeLinecap="round" />
      <path d="M20 110V52M20 56H86L80 96H20z" fill={STONE} stroke={WOOD} strokeWidth={2} />
      <path d="M-6 100H104L92 120H-6z" fill={WOOD} />
      <path d="M150 130H232L222 144H162z" fill="#8a6440" />
      <Roman x={172} y={134} s={0.85} dress="toga" sit grey />
      <Roman x={196} y={134} s={0.85} dress="armour" />
      <Roman x={214} y={134} s={0.85} c={WOOD} />
      <path d="M0 176Q160 150 350 146V200H0z" fill="#e4c98c" />
      {[272, 296, 320].map((x) => (
        <Roman key={x} x={x} y={174} s={1} c="#e9dfc6" spear />
      ))}
      <path d="M92 190q26 6 54-6l-6 12h-42z" fill={WOOD} />
    </>
  );
}

export function Scribes() {
  return (
    <Room>
      <path d="M218 24h104v76H218z" fill={WOOD} />
      <path d="M222 48H318M222 74H318" stroke={DARK} strokeWidth={3} />
      {Array.from({ length: 15 }, (_, i) => (
        <circle key={i} cx={232 + (i % 5) * 19} cy={38 + Math.floor(i / 5) * 25} r={7} fill={STONE} stroke={SHADE} strokeWidth={2} />
      ))}
      {[46, 122, 198].map((x, i) => (
        <g key={x}>
          <Roman x={x} y={166} s={1.35} c={[BLUE, GREEN, '#8a6f9a'][i]} sit />
          <Table x={x - 6} y={150} w={52} />
          <Tablet x={x + 8} y={134} r={-4} />
        </g>
      ))}
      <Roman x={294} y={192} s={1.7} dress="toga" flip />
      <Sheet x={256} y={134} w={22} h={30} r={-6} />
    </Room>
  );
}

export function Ides() {
  return (
    <Room wall="#cdbfa3" floor="#a59272">
      {[14, 74, 256, 316].map((x) => (
        <g key={x}>
          <path d={`M${x} 152V20h20v132z`} fill={STONE} />
          <path d={`M${x - 5} 20h30v-9h-30zM${x - 5} 152h30v-8h-30z`} fill="#fbf6ea" />
        </g>
      ))}
      <Statue x={175} y={152} s={1.5} />
      <Roman x={175} y={188} s={1.4} dress="toga" />
      <Sheet x={184} y={146} w={11} h={13} r={12} />
      {[106, 134].map((x) => (
        <Roman key={x} x={x} y={182} s={1.2} dress="toga" />
      ))}
      {[222, 252].map((x) => (
        <Roman key={x} x={x} y={182} s={1.2} dress="toga" flip />
      ))}
      <Roman x={44} y={194} s={1.4} c={BLUE} />
      <Tablet x={54} y={150} r={6} />
    </Room>
  );
}

export function Proscription() {
  return (
    <>
      <Sky c="#59607a" />
      <Temple x={196} y={142} w={136} c="#b9b5b4" d="#8f8b90" />
      <Ground y={140} c="#7d7672" d="#6b6562" />
      <path d="M52 156V58H60V156zM148 156V58H156V156z" fill={WOOD} />
      <path d="M44 50H164V126H44z" fill="#f7f3ea" stroke={WOOD} strokeWidth={4} />
      <path d="M56 64h42M56 74h36M56 84h44M56 94h38M56 104h42M56 114h34M112 64h40M112 74h34M112 84h42M112 94h30M112 104h38" stroke={DARK} strokeWidth={2} />
      <Roman x={104} y={186} s={1.5} c={BLUE} arm />
      <path d="M36 190h22l-3-14H39z" fill={DARK} />
      <Glow x={186} y={128} r={34} />
      <path d="M186 188V136" stroke={WOOD} strokeWidth={3} />
      <path d="M186 138q9-10 0-22-9 12 0 22z" fill="#f0a63c" />
      <Roman x={232} y={186} s={1.3} dress="armour" spear flip />
      <Roman x={296} y={190} s={1.35} dress="toga" flip />
    </>
  );
}

export function AgrippaSewer() {
  return (
    <>
      <rect width={350} height={200} fill="#5c5147" />
      <path d="M50 200V104A125 92 0 0 1 300 104V200z" fill="#2f2a28" />
      <path d="M50 104A125 92 0 0 1 300 104H278A103 72 0 0 0 72 104z" fill="#8a7a66" />
      <path d="M175 12v22M112 26l10 18M238 26l-10 18M72 58l16 12M278 58l-16 12" stroke="#5c5147" strokeWidth={3} />
      <path d="M0 158H350V200H0z" fill="#4d7480" />
      <path d="M22 172h50M110 186h70M230 176h60" stroke="#86aab0" strokeWidth={2.2} strokeLinecap="round" />
      <Glow x={236} y={96} r={62} />
      <path d="M100 156H254L238 178H118z" fill={WOOD} />
      <path d="M236 158V110" stroke={WOOD} strokeWidth={3} />
      <path d="M236 112q8-10 0-22-8 12 0 22z" fill="#f0a63c" />
      <Roman x={210} y={162} s={1.4} c={RED} arm />
      <Roman x={160} y={162} s={1.35} c={BLUE} />
      <Tablet x={168} y={122} r={8} />
      <path d="M126 172 96 120" stroke={WOOD} strokeWidth={3} />
      <Roman x={126} y={162} s={1.2} c={GREEN} />
    </>
  );
}

export function VirgoDig() {
  return (
    <>
      <Sky />
      <path d="M0 74Q90 56 180 72T350 62V120H0z" fill="#9fb08a" />
      <path d="M226 74V44h84v30z" fill={STONE} />
      <path d="M218 46 236 30h64l18 16z" fill={TILE} />
      <path d="M240 74V54h9v20zM264 74V54h9v20zM288 74V54h9v20z" fill={RED} />
      <Pine x={196} y={78} s={0.7} />
      <Pine x={332} y={76} s={0.75} />
      <path d="M0 84Q170 74 350 78V200H0z" fill={GROUND} />
      <path d="M0 96Q170 88 350 92V200H0z" fill="#9b7d54" />
      <path d="M0 132H222Q236 132 236 146V186H0z" fill="#4a3a2d" />
      <path d="M0 126H150V134H0zM0 180H150V188H0z" fill={STONE} />
      <path d="M0 172H136V180H0z" fill={WATER} />
      <path d="M84 126V80h20v46z" fill="#4a3a2d" />
      <path d="M78 80h32M94 80v34" stroke={WOOD} strokeWidth={3} />
      <path d="M88 114h12v9H88z" fill={WOOD} />
      <Glow x={186} y={150} r={34} />
      <Roman x={170} y={184} s={1.05} c={BLUE} />
      <Roman x={206} y={184} s={1.05} c={GREEN} arm />
      <path d="M218 150l14-12" stroke={DARK} strokeWidth={3} />
      <Roman x={52} y={86} s={1} c={RED} />
    </>
  );
}

export function SecretPipes() {
  return (
    <>
      <Sky />
      <Arches y={112} n={4} w={44} h={72} />
      <Insula x={196} y={124} w={60} floors={4} />
      <path d="M276 124V84h70v40z" fill={STONE} />
      <path d="M270 86 284 72h66v14z" fill={TILE} />
      <path d="M302 124V96h16v28z" fill={RED} />
      <path d="M0 122H350V138H0z" fill="#a9a08e" />
      <path d="M36 122v16M82 122v16M128 122v16M176 122v16M224 122v16M272 122v16M318 122v16" stroke="#8b8372" strokeWidth={2} />
      <path d="M0 138H350V200H0z" fill="#8a6b4a" />
      <path d="M0 162H350" stroke={WATER} strokeWidth={13} />
      <path d="M112 162V180H310V130M226 180V130" stroke="#6c737c" strokeWidth={7} fill="none" strokeLinejoin="round" />
      <path d="M58 138H112V200H58z" fill="#6f5338" />
      <Roman x={82} y={192} s={1.25} c={BLUE} arm grey />
      <Roman x={150} y={122} s={0.9} c={GREEN} />
    </>
  );
}

export function LockedChest() {
  return (
    <Room wall="#4e3b40" floor="#3a2d2f">
      <Glow x={176} y={132} r={92} />
      <path d="M130 176V136h92v40z" fill={WOOD} />
      <path d="M130 136 120 106h112l-10 30z" fill="#93683f" />
      <path d="M168 136h16v14h-16z" fill={GOLD} />
      <path d="M144 136V122h10v14zM160 136V114h9v22zM178 136V120h12v16zM196 136V112h10v24z" fill={STONE} />
      <Sheet x={82} y={168} w={26} h={18} r={-8} />
      <Tablet x={238} y={174} r={6} />
      <Roman x={78} y={186} s={1.5} c="#8a6f9a" sit />
      <Roman x={284} y={188} s={1.5} c={GREEN} sit flip />
      <Candle x={112} y={152} h={12} />
      <path d="M104 152h16v4h-16z" fill={GOLD} />
    </Room>
  );
}

export function CornerFountain() {
  return (
    <>
      <Sky />
      <Insula x={8} y={150} w={72} floors={5} />
      <Insula x={270} y={150} w={72} floors={5} />
      <Arches x={92} y={122} n={4} w={42} h={62} />
      <Ground y={146} c="#cbbfa9" d="#b6aa94" />
      <path d="M140 178V148h84v30z" fill={STONE} />
      <path d="M146 152h72v8h-72z" fill={WATER} />
      <path d="M170 148V112h24v36z" fill={SHADE} />
      <path d="M182 128Q198 130 198 152" stroke={WATER} strokeWidth={5} fill="none" />
      <path d="M154 148q-2-9 7-9t7 9z" fill={GREEN} />
      <Roman x={108} y={188} s={1.3} c={RED} />
      <path d="M116 152q-7-9 0-16h10q7 7 0 16z" fill={TILE} />
      <Roman x={244} y={190} s={0.8} c={GOLD} arm />
      <Roman x={266} y={190} s={0.8} c={GREEN} arm flip />
      <Roman x={56} y={190} s={1.4} c={TOGA} grey sit />
      <path d="M40 178h34v5H40zM44 183v12M70 183v12" stroke={SHADE} strokeWidth={4} />
    </>
  );
}

export function BeachAshes() {
  const r = scatter(30, 2);
  return (
    <>
      <Sky c={NIGHT} />
      <Stars n={34} bottom={80} />
      <rect y={92} width={350} height={46} fill="#34506a" />
      <path d="M70 106h50M190 114h60M280 102h40" stroke="#7f9db0" strokeWidth={2} strokeLinecap="round" />
      <path d="M0 134Q170 120 350 136V200H0z" fill="#6f634f" />
      <Glow x={176} y={148} r={88} c="#ffb35c" />
      <path d="M134 172 218 156M134 156 218 172M142 178h70" stroke={WOOD} strokeWidth={7} strokeLinecap="round" />
      <path d="M176 164Q144 148 164 118 172 132 178 104 200 126 194 142 206 154 176 164z" fill="#ef9440" />
      <path d="M176 162q-14-10-2-26 14 12 2 26z" fill="#ffdc86" />
      <Roman x={92} y={188} s={1.45} dress="armour" />
      <Roman x={252} y={188} s={1.4} c="#8d8578" flip />
      <Roman x={286} y={188} s={1.35} c={WOOD} grey flip />
      <g fill="#f4b05c">
        {Array.from({ length: 10 }, (_, i) => (
          <circle key={i} cx={(140 + r[i * 2] * 76).toFixed()} cy={(40 + r[i * 2 + 1] * 60).toFixed()} r={1.6} />
        ))}
      </g>
    </>
  );
}

export function MarbleLine() {
  return (
    <>
      <Sky c="#cfdde4" />
      <path d="M40 160V34H310V160H238V104A63 58 0 0 0 112 104V160z" fill={STONE} />
      <path d="M30 34V22H320V34z" fill="#fbf6ea" />
      <path d="M64 46H286V74H64z" fill={SHADE} />
      <path d="M76 53h22M106 53h34M148 53h26M182 53h40M230 53h42M84 61h30M122 61h44M174 61h34M216 61h50" stroke={DARK} strokeWidth={3.4} />
      <path d="M148 69h54" stroke={DARK} strokeWidth={1.4} />
      <path d="M56 160V84h18v76zM276 160V84h18v76z" fill="#fbf6ea" />
      <Ground y={158} />
      <Pine x={176} y={160} s={0.7} />
      <Roman x={174} y={194} s={1.4} dress="toga" grey />
      <Roman x={92} y={192} s={1.1} c={BLUE} />
      <Roman x={258} y={192} s={1.1} c={GREEN} flip />
    </>
  );
}

export function TwoBrothers() {
  return (
    <>
      <Sky c="#e9d6b0" />
      <path d="M0 44H350V150H0z" fill="#b5503c" />
      <path d="M0 34H350L338 50H12z" fill={TILE} />
      {[22, 96, 234, 308].map((x) => (
        <path key={x} d={`M${x} 150V56h18v94zM${x - 4} 50h26v8h-26z`} fill={STONE} />
      ))}
      <Pine x={176} y={148} s={1.1} />
      <Ground y={148} c="#d8c7a2" d="#c3b088" />
      <path d="M128 168h94v7h-94zM146 175h8v19h-8zM196 175h8v19h-8z" fill={STONE} />
      <path d="M146 168v-5h58v5z" fill={WOOD} />
      <circle cx={158} cy={161} r={3} fill={TOGA} />
      <circle cx={172} cy={161} r={3} fill={DARK} />
      <circle cx={188} cy={161} r={3} fill={TOGA} />
      <Roman x={112} y={192} s={1.5} dress="toga" grey sit />
      <Roman x={240} y={192} s={1.5} dress="toga" grey sit flip />
      <path d="M286 192V170h56v22z" fill={STONE} />
      <path d="M291 173h46v7h-46z" fill={WATER} />
      <path d="M314 170Q306 146 298 170M314 170Q322 146 330 170" stroke={WATER} strokeWidth={3} fill="none" />
    </>
  );
}
