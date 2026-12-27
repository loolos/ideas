import type { ReactNode } from 'react';
import { Candle, Glow, Stars, scatter } from './kit';

// Red earth of the Alhambra, whitewash, tile blue and green, pomegranate silk.
const SKY = '#cfe3ea';
const DUSK = '#f0bf94';
const SIERRA = '#a9bfd0';
const HILL = '#8f9d62';
const HILL_DARK = '#6f8050';
const EARTH = '#c67f56';
const EARTH_DARK = '#a5623f';
const WHITE = '#f8f1e2';
const SHADE = '#dfd2ba';
const SILK = '#b3243c';
const SILK_LIGHT = '#d8536a';
const BLUE = '#2b6391';
const GREEN = '#2f7d66';
const GOLD = '#dba640';
const INK = '#2c2325';
const SKIN = '#cc9870';
const WOOD = '#7c5436';
const SAND = '#dcc190';
const SEA = '#3f8b9f';
const NIGHT = '#26304e';
const STONE = '#a9a29a';

interface FigureProps {
  x: number;
  y: number;
  s?: number;
  c?: string;
  /** turban, veil = woman, none = child or young man, beret = foreigner, helm = soldier, crown, mitre = archbishop, tonsure = priest. */
  hat?: 'turban' | 'veil' | 'none' | 'beret' | 'helm' | 'crown' | 'mitre' | 'tonsure';
  red?: boolean;
  beard?: string;
  grey?: boolean;
  arm?: boolean;
  sit?: boolean;
  spear?: boolean;
  bolt?: boolean;
  flip?: boolean;
}

/** A figure in a long robe, 40 units tall like `Person`. */
function Figure({ x, y, s = 1, c = BLUE, hat = 'turban', red, beard, grey, arm, sit, spear, bolt, flip }: FigureProps) {
  const short = hat === 'beret' || hat === 'helm';
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {spear && <path d="M12-56V0" stroke={INK} strokeWidth={1.8} />}
      {!sit && <path d="M-3.5-12V0M3.5-12V0" stroke={INK} strokeWidth={3.6} />}
      <path d={sit ? 'M-7-28Q0-32 7-28L14 0H-12z' : short ? 'M-6-28Q0-31 6-28L8-11H-8z' : 'M-6-28Q0-31 6-28L9-2H-9z'} fill={c} />
      {arm && <path d="M5-26 16-33" stroke={c} strokeWidth={4} strokeLinecap="round" />}
      <circle cy={-34} r={4.8} fill={SKIN} />
      {beard && <path d="M-3-32Q1-19 5-32 1-30-3-32z" fill={beard} />}
      {hat === 'turban' && <path d="M-6.5-35Q-8-43 0-43T6.5-35Q0-39-6.5-35z" fill={WHITE} />}
      {hat === 'veil' && <path d="M-7-26Q-8-42 0-42T5-36Q-1-37-2-26z" fill={WHITE} />}
      {hat === 'none' && <path d="M-5.4-32Q-6-40 0-40T5-35Q0-37-5.4-32z" fill={grey ? '#eee8de' : INK} />}
      {hat === 'beret' && (
        <>
          <path d="M-5.8-30Q-7-39 0-39T5-35L-2-35-3-30z" fill={red ? '#b5542c' : '#4a3326'} />
          <path d="M-8-37Q-7-44 1-43T7-37Q0-39-8-37z" fill={INK} />
        </>
      )}
      {hat === 'helm' && <path d="M-9-36Q0-39 9-36 6-44 0-45-6-44-9-36z" fill={STONE} />}
      {hat === 'crown' && <path d="M-5-37V-44L-2.5-41 0-45 2.5-41 5-44V-37z" fill={GOLD} />}
      {hat === 'mitre' && <path d="M-5-37 0-51 5-37z" fill={WHITE} stroke={GOLD} />}
      {hat === 'tonsure' && <path d="M-5-32Q-6-38-3-38H3Q6-38 5-34L3-36H-3z" fill="#5b4030" />}
      {bolt && (
        <g>
          <path d="M-2-23H15V-16H-2z" fill={SILK} />
          <circle cx={15} cy={-19.5} r={3.5} fill={SILK_LIGHT} />
        </g>
      )}
    </g>
  );
}

const Back = ({ c = SKY }: { c?: string }) => <rect width={350} height={200} fill={c} />;
const Floor = ({ y = 154, c = SAND }: { y?: number; c?: string }) => <path d={`M0 ${y}H350V200H0z`} fill={c} />;
const Sierra = ({ y = 100 }: { y?: number }) => (
  <>
    <path d={`M0 ${y}L60 ${y - 34} 110 ${y - 14} 180 ${y - 58} 240 ${y - 22} 300 ${y - 46} 350 ${y - 18}V${y}z`} fill={SIERRA} />
    <path d={`M150 ${y - 39}L180 ${y - 58} 206 ${y - 42} 192 ${y - 44} 182 ${y - 36} 170 ${y - 46}zM282 ${y - 38}L300 ${y - 46} 318 ${y - 36} 302 ${y - 38}z`} fill="#fff" />
  </>
);
/** The palace on its hill; the flag flies from the tall tower. */
const Alhambra = ({ x, y, s = 1, flag }: { x: number; y: number; s?: number; flag?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-100 0Q-60-24 0-24T100 0z" fill={HILL_DARK} />
    <path d="M-72-14V-44H-44V-60H-20V-40H8V-52H34V-38H66V-14z" fill={EARTH} />
    <path d="M-44-60v-5h6v5zM-34-60v-5h6v5zM-26-60v-5h6v5zM8-52v-5h6v5zM18-52v-5h6v5zM28-52v-5h6v5z" fill={EARTH} />
    <path d="M-36-46a3 3 0 0 1 6 0v8h-6zM16-42a3 3 0 0 1 6 0v8h-6zM42-28a3 3 0 0 1 6 0v8h-6zM-62-34a3 3 0 0 1 6 0v8h-6z" fill={INK} />
    {flag && <path d="M-32-65V-92L-12-85-32-78" stroke={INK} strokeWidth={1.8} fill={flag} />}
  </g>
);
/** A horseshoe arch. */
const Horseshoe = ({ x, y, w, h, c = INK, rim = EARTH }: { x: number; y: number; w: number; h: number; c?: string; rim?: string }) => {
  const r = w * 0.6;
  const top = y - h + r;
  const d = `M${x} ${y}V${top + r * 0.55}A${r} ${r} 0 1 1 ${x + w} ${top + r * 0.55}V${y}z`;
  return <path d={d} fill={c} stroke={rim} strokeWidth={6} />;
};
const House = ({ x, y, w = 56, h = 44, c = WHITE, lit }: { x: number; y: number; w?: number; h?: number; c?: string; lit?: boolean }) => (
  <g>
    <path d={`M${x} ${y}V${y - h}h${w}V${y}z`} fill={c} />
    <path d={`M${x - 4} ${y - h}l5-9h${w - 2}l5 9z`} fill={EARTH} />
    <path d={`M${x + w - 18} ${y - h + 22}v-9h9v9z`} fill={lit ? '#f6bd58' : INK} />
    <path d={`M${x + 9} ${y}v-17a6 6 0 0 1 12 0v17z`} fill={GREEN} />
  </g>
);
const Bolts = ({ x, y, n = 5, w = 44 }: { x: number; y: number; n?: number; w?: number }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const c = [BLUE, GOLD, GREEN, WHITE, '#7a4a78', SILK_LIGHT][i % 6];
      return (
        <g key={i}>
          <path d={`M${x} ${y - i * 10}h${w}v-9h${-w}z`} fill={c} />
          <circle cx={x + w} cy={y - i * 10 - 4.5} r={4.5} fill={c} stroke={INK} strokeWidth={0.8} />
        </g>
      );
    })}
  </g>
);
const Tiles = ({ y, h = 20 }: { y: number; h?: number }) => (
  <g>
    <path d={`M0 ${y}H350v${h}H0z`} fill={WHITE} />
    {Array.from({ length: 18 }, (_, i) => (
      <path key={i} d={`M${i * 20 + 10} ${y + 2}l8 ${h / 2 - 2}-8 ${h / 2 - 2}-8-${h / 2 - 2}z`} fill={[BLUE, GREEN, GOLD][i % 3]} />
    ))}
  </g>
);
const Waves = ({ y, c = SEA }: { y: number; c?: string }) => {
  const r = scatter(24, 9);
  return (
    <>
      <path d={`M0 ${y}H350V200H0z`} fill={c} />
      <path d={Array.from({ length: 12 }, (_, i) => `M${(r[i * 2] * 320).toFixed(0)} ${(y + 8 + r[i * 2 + 1] * (184 - y)).toFixed(0)}h${16 + (i % 3) * 8}`).join('')} stroke="#8fc3cc" strokeWidth={2} />
    </>
  );
};
const Ship = ({ x, y, s = 1, c = WHITE }: { x: number; y: number; s?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-40-14Q0-6 44-18L34 4H-30z" fill={WOOD} />
    <path d="M-6-12V-68" stroke={INK} strokeWidth={2.6} />
    <path d="M-4-66Q26-46 26-20H-4z" fill={c} />
    <path d="M-8-60Q-26-40-28-20H-8z" fill={c} opacity={0.85} />
  </g>
);
const Flames = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-24 0Q-30-24-14-40-10-26-4-30-6-52 8-66 6-46 16-40 32-22 24 0z" fill="#e8722c" />
    <path d="M-13 0Q-16-16-5-28-1-18 4-22 5-34 10-40 10-26 15-20 20-8 13 0z" fill="#ffc957" />
  </g>
);
const Book = ({ x, y, r = 0, c = GREEN }: { x: number; y: number; r?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d="M-13-9H13V9H-13z" fill={c} />
    <path d="M-10-6H10V6H-10z" fill="none" stroke={GOLD} strokeWidth={1.4} />
    <path d="M0-4 4 0 0 4-4 0z" fill={GOLD} />
  </g>
);
const Mulberry = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-5 0-3-34H3L5 0z" fill={WOOD} />
    <circle cx={-14} cy={-44} r={17} fill={HILL_DARK} />
    <circle cx={14} cy={-46} r={18} fill={HILL} />
    <circle cy={-60} r={17} fill={HILL_DARK} />
  </g>
);
const Vat = ({ x, y, s = 1, c = SILK }: { x: number; y: number; s?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-26-24H26L22 0H-22z" fill={EARTH_DARK} />
    <ellipse cy={-24} rx={26} ry={8} fill={c} stroke={SHADE} strokeWidth={3} />
  </g>
);
const Room = ({ children }: { children?: ReactNode }) => (
  <>
    <Back c="#ecdcc0" />
    <Tiles y={128} h={26} />
    <Floor y={154} c={EARTH} />
    {children}
  </>
);

export const SilkMarketGate = () => (
  <>
    <Back c={DUSK} />
    <path d="M40 160V18H310V160z" fill={WHITE} />
    <path d="M34 18H316V8H34z" fill={EARTH} />
    <Horseshoe x={128} y={160} w={94} h={122} c="#4a2f35" />
    <Glow x={175} y={104} r={54} />
    <Bolts x={134} y={160} n={7} w={26} />
    <Bolts x={186} y={160} n={6} w={26} />
    <path d="M128 160V84L104 94V172zM222 160V84L246 94V172z" fill={WOOD} />
    <Floor y={160} />
    <Figure x={272} y={188} s={1.4} c={INK} spear flip />
    <Figure x={56} y={190} s={1.4} c="#8d7358" />
    <Figure x={86} y={190} s={1.35} c="#7a4a78" hat="veil" />
    <Figure x={110} y={192} s={0.8} c={GOLD} hat="none" />
    <Figure x={196} y={186} s={1.5} arm flip />
  </>
);

export const GenoeseBuyer = () => (
  <>
    <Back />
    <Waves y={82} />
    <Ship x={90} y={112} s={0.9} />
    <Ship x={286} y={100} s={0.6} c={SHADE} />
    <Floor y={146} />
    <path d="M118 176V146H246V176z" fill={WOOD} />
    <Bolts x={124} y={146} n={4} w={40} />
    <path d="M178 146H240V138H178z" fill={SILK_LIGHT} />
    <path d="M216 138q-10-14 0-18 10 4 0 18z" fill={GOLD} />
    <Figure x={88} y={188} s={1.6} arm />
    <Figure x={278} y={188} s={1.6} c="#6b2f4a" hat="beret" arm flip />
  </>
);

export const OnlyOne = () => (
  <>
    <Back c="#d8c3a8" />
    <path d="M0 130V70H64V52H96V70H200V40H236V70H350V130z" fill={EARTH_DARK} />
    <path d="M206 40v-7h8v7zM222 40v-7h8v7zM68 52v-7h8v7zM84 52v-7h8v7z" fill={EARTH_DARK} />
    <path d="M120 70l18 24-10 14 16 22h-40l8-24z" fill="#d8c3a8" />
    <Floor y={130} c="#c2a57c" />
    <path d="M150 146H330" stroke={WOOD} strokeWidth={3} />
    <Figure x={176} y={172} s={1.2} c="#8d7a68" hat="veil" />
    <Figure x={214} y={176} s={1.4} c="#7d7468" beard="#e6e0d6" />
    <Figure x={246} y={178} s={0.85} c={GOLD} hat="none" />
    <Figure x={280} y={172} s={1.2} c="#6f665c" />
    <Figure x={322} y={182} s={1.4} c={INK} hat="helm" spear flip />
    <Figure x={74} y={188} s={1.6} arm />
    <path d="M100 130q-9 14 0 17 11-3 0-17z" fill={WOOD} />
  </>
);

export const StoneCamp = () => (
  <>
    <Back c={NIGHT} />
    <Stars bottom={50} />
    <path d="M0 110Q170 98 350 112V200H0z" fill="#5a5a48" />
    <path d="M150 120V76H340V120z" fill={STONE} />
    <path d="M150 76v-7h12v7zM174 76v-7h12v7zM198 76v-7h12v7zM222 76v-7h12v7z" fill={STONE} />
    <path d="M258 76V48H290V76z" fill={STONE} />
    <path d="M254 48V34M262 44h-16v32M246 34h42M288 34v14" stroke={WOOD} strokeWidth={3} fill="none" />
    <path d="M190 120V98a10 10 0 0 1 20 0v22z" fill={INK} />
    <path d="M44 118 62 92 80 118zM96 116 112 94 128 116z" fill={INK} opacity={0.55} />
    <Glow x={240} y={146} r={58} />
    <path d="M236 122h8v26h-8z" fill={WOOD} />
    <Flames x={240} y={126} s={0.35} />
    <Figure x={196} y={182} s={1.5} bolt />
    <Figure x={274} y={182} s={1.5} c="#6b2f4a" hat="beret" flip />
    <path d="M294 184q-6-24 10-24t10 24zM316 184q-6-20 8-20t10 20z" fill={WHITE} />
  </>
);

export const NewBanner = () => (
  <>
    <Back c="#dfe5e6" />
    <Sierra y={84} />
    <Alhambra x={110} y={106} s={1.1} flag={GOLD} />
    <path d="M0 104H350V200H0z" fill={SHADE} />
    <path d="M190 200V44H350V200z" fill={WHITE} />
    <path d="M182 44H350V34H182z" fill={EARTH} />
    <path d="M214 160V74H338V160z" fill="#5b3a3c" />
    <Bolts x={286} y={158} n={7} w={36} />
    <path d="M206 160H350V172H206z" fill={WOOD} />
    <path d="M222 160q18-14 40 0l-4 26h-30z" fill={SILK} />
    <Figure x={270} y={162} s={1.5} flip />
    <Figure x={180} y={194} s={1.7} c={INK} hat="beret" red arm />
    <Figure x={36} y={182} s={1} c="#8d7358" />
    <Figure x={62} y={184} s={1} c="#7a6a78" hat="veil" />
  </>
);

export const DonkeyPrice = () => (
  <>
    <Back />
    <House x={22} y={158} w={116} h={100} />
    <Vat x={164} y={164} s={0.9} />
    <path d="M150 74H246" stroke={WOOD} strokeWidth={2.4} />
    <path d="M160 74h18v34h-18zM184 74h18v40h-18zM208 74h18v30h-18z" fill={SILK} />
    <Floor y={158} />
    <Figure x={136} y={190} s={1.6} c="#54605a" hat="none" beard="#6b5a4a" />
    <Figure x={200} y={190} s={1.6} flip arm />
    <g fill="#8b8279">
      <path d="M250 144H306L318 126 330 118 336 130 326 140 314 158H250z" />
      <path d="M322 122 320 104 328 118zM330 120 334 104 336 122z" />
      <path d="M256 156V186M268 156V186M300 156V186M310 156V186" stroke="#8b8279" strokeWidth={6} />
      <path d="M250 146q-10 8-8 22" stroke={INK} strokeWidth={3} fill="none" />
    </g>
    <path d="M266 144h26v10h-26z" fill={GOLD} />
  </>
);

export const LastShip = () => (
  <>
    <Back c={DUSK} />
    <Waves y={98} />
    <Ship x={56} y={110} s={0.45} />
    <Ship x={110} y={114} s={0.55} />
    <Ship x={236} y={150} s={1.5} />
    <Figure x={224} y={140} s={0.9} c={GREEN} hat="crown" />
    <Figure x={252} y={138} s={0.8} c="#7a4a78" hat="veil" />
    <path d="M0 164H214V200H0z" fill={WOOD} />
    <path d="M0 164H214V169H0z" fill="#9a6c48" />
    <Bolts x={26} y={164} n={3} w={40} />
    <Figure x={112} y={186} s={1.6} />
    <Figure x={164} y={186} s={1.4} c="#8d7358" arm />
  </>
);

export const BooksBurning = () => (
  <>
    <Back c="#5a3a40" />
    <House x={-10} y={134} w={70} h={86} c="#a58a80" />
    <House x={70} y={134} w={60} h={70} c="#a58a80" />
    <House x={244} y={134} w={56} h={76} c="#a58a80" />
    <House x={304} y={134} w={60} h={92} c="#a58a80" />
    <Glow x={190} y={116} r={120} c="#ffb35a" />
    <Floor y={134} c="#8a6552" />
    <Flames x={190} y={156} s={1.4} />
    <Book x={168} y={156} r={-14} />
    <Book x={194} y={162} c={BLUE} />
    <Book x={218} y={156} r={18} c={SILK} />
    <Book x={184} y={146} r={8} c="#7a4a78" />
    <Figure x={264} y={178} s={1.5} c={SILK} hat="mitre" />
    <Figure x={306} y={180} s={1.4} c={INK} hat="helm" spear flip />
    <path d="M56 156H130L122 176H64z" fill={WOOD} />
    <Bolts x={64} y={156} n={3} w={50} />
    <Book x={92} y={122} r={6} />
    <circle cx={74} cy={182} r={10} fill="none" stroke={INK} strokeWidth={4} />
    <circle cx={112} cy={182} r={10} fill="none" stroke={INK} strokeWidth={4} />
    <Figure x={34} y={190} s={1.6} />
  </>
);

export const SilkBarricade = () => (
  <>
    <Back c={NIGHT} />
    <Stars bottom={40} />
    <House x={0} y={120} w={70} h={74} c="#b9b0b4" lit />
    <House x={78} y={104} w={56} h={56} c="#a9a0a8" lit />
    <House x={212} y={104} w={56} h={58} c="#a9a0a8" />
    <House x={276} y={120} w={80} h={80} c="#b9b0b4" lit />
    <path d="M0 120H78L140 104H208L276 120H350V200H0z" fill="#6d5a5a" />
    <Bolts x={92} y={166} n={5} w={48} />
    <Bolts x={148} y={166} n={6} w={48} />
    <Bolts x={204} y={166} n={5} w={48} />
    <path d="M96 118 112 96M244 120 232 92" stroke={WOOD} strokeWidth={5} />
    <Glow x={174} y={90} r={50} />
    <Flames x={174} y={106} s={0.4} />
    <Figure x={58} y={186} s={1.5} arm />
    <Figure x={126} y={192} s={1.4} c={GREEN} hat="none" arm />
    <Figure x={280} y={188} s={1.4} c="#8d7358" arm flip />
    <Figure x={318} y={188} s={1.3} c="#7a4a78" hat="veil" flip />
  </>
);

export const TwoRoads = () => (
  <>
    <Room>
      <Horseshoe x={34} y={128} w={56} h={92} c={NIGHT} rim={GREEN} />
      <path d="M44 128V96h12V76h10v52z" fill={WHITE} />
      <path d="M61 76V60M55 65h12" stroke={GOLD} strokeWidth={2.6} />
      <Horseshoe x={260} y={128} w={56} h={92} c={NIGHT} rim={GREEN} />
      <path d="M256 104h64v24h-64z" fill={SEA} />
      <Ship x={288} y={112} s={0.42} />
      <Glow x={178} y={108} r={70} />
      <path d="M122 142h108v8H122zM132 150h8v34h-8zM212 150h8v34h-8z" fill={WOOD} />
      <Candle x={178} y={142} h={18} />
      {[136, 144, 152, 160, 168].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={139} rx={6} ry={2.6} fill={GOLD} stroke={EARTH_DARK} strokeWidth={0.8} />
          <ellipse cx={x} cy={135} rx={6} ry={2.6} fill={GOLD} stroke={EARTH_DARK} strokeWidth={0.8} />
        </g>
      ))}
      <Figure x={106} y={188} s={1.7} />
      <path d="M192 142q14-8 30 0z" fill={SILK} />
    </Room>
  </>
);

export const BooksInWall = () => (
  <>
    <Back c={SHADE} />
    <path d="M0 0H350V160H0z" fill={WHITE} />
    <path d="M118 44 146 30 186 38 224 28 246 56 236 92 250 118 206 132 160 124 126 134 110 100 122 74z" fill="#5a403c" />
    <path d="M96 60h20v12H96zM246 66h22v12h-22zM92 108h22v12H92zM244 98h22v12h-22z" fill={EARTH} />
    <path d="M136 118Q134 88 178 90T226 116z" fill={SILK} />
    <Book x={158} y={92} r={-10} />
    <Book x={186} y={84} r={6} c={BLUE} />
    <Book x={208} y={96} r={16} c={GOLD} />
    <Glow x={182} y={92} r={60} />
    <Floor y={160} c="#b8a58a" />
    <path d="M130 164h22v11h-22zM166 170h22v11h-22zM214 164h20v11h-20z" fill={EARTH} />
    <g transform="translate(66 192) scale(1.8)">
      <path d="M-3.5-13V0M3.5-13V0" stroke="#3d5577" strokeWidth={4.4} />
      <path d="M-7-28Q0-31 7-28V-11H-7z" fill="#e58a35" />
      <path d="M6-26 18-32" stroke="#e58a35" strokeWidth={4} strokeLinecap="round" />
      <circle cy={-34} r={4.8} fill={SKIN} />
      <path d="M-7-36Q-6-43 0-43T7-36z" fill={GOLD} />
    </g>
    <path d="M294 192 322 124M312 120l20 8" stroke={WOOD} strokeWidth={5} />
  </>
);

export const DiegoSalim = () => (
  <>
    <Back c={DUSK} />
    <House x={6} y={156} w={92} h={98} />
    <path d="M252 156V60H338V156z" fill={WHITE} />
    <path d="M276 60V22H310V60z" fill={EARTH} />
    <path d="M293 22V4M285 11h16" stroke={INK} strokeWidth={3} />
    <path d="M286 36a7 7 0 0 1 14 0v14h-14z" fill={INK} />
    <Horseshoe x={278} y={156} w={34} h={56} c={INK} rim={EARTH} />
    <Floor y={156} c="#d3a77c" />
    <path d="M172 184 252 198 268 186 190 176z" fill="#a98262" />
    <Figure x={172} y={186} s={1.9} c={INK} hat="beret" beard="#d8d2c8" />
    <path d="M206 192Q232 200 262 192L256 200H210z" fill={SILK} opacity={0.35} />
    <Figure x={64} y={186} s={1.5} c="#8d7358" hat="none" grey beard="#eee8de" arm />
  </>
);

export const DyersOfFez = () => (
  <>
    <Back c="#e7c897" />
    <path d="M0 110V34H70V54H140V20H214V48H290V30H350V110z" fill="#d6a878" />
    <path d="M20 62h10v14H20zM168 44h10v14h-10zM306 56h10v14h-10z" fill={INK} />
    <path d="M0 40Q90 66 180 44T350 50" stroke={INK} strokeWidth={1.6} fill="none" />
    <path d="M40 52h20v34H40zM84 56h20v38H84zM236 44h20v36h-20zM280 45h20v40h-20z" fill={BLUE} />
    <path d="M62 53h18v28H62zM258 44h18v30h-18z" fill={GOLD} />
    <path d="M0 110H350V200H0z" fill="#b98a62" />
    <Vat x={56} y={148} c={BLUE} />
    <Vat x={300} y={146} c={GOLD} />
    <Vat x={186} y={182} s={1.4} />
    <path d="M190 148 218 96" stroke={WOOD} strokeWidth={4} />
    <Figure x={236} y={188} s={1.7} c="#54605a" hat="none" grey beard="#f3eee4" arm flip />
    <Figure x={112} y={190} s={1.7} bolt />
  </>
);

export const WhiteTown = () => (
  <>
    <Back />
    <path d="M0 84H350V110H0z" fill={SEA} />
    <path d="M0 90h34M70 98h40M220 92h50" stroke="#8fc3cc" strokeWidth={2} />
    <path d="M0 200V118Q90 92 190 108T350 104V200z" fill={HILL} />
    {[[20, 134, 46, 28], [70, 128, 42, 32], [248, 126, 44, 30], [300, 132, 46, 34], [6, 164, 56, 34], [290, 170, 60, 40]].map(([x, y, w, h]) => (
      <g key={`${x}`}>
        <path d={`M${x} ${y}V${y - h}h${w}V${y}z`} fill={WHITE} />
        <path d={`M${x} ${y - h}h${w}v-4h${-w}z`} fill={SHADE} />
        <path d={`M${x + 8} ${y}v-12a5 5 0 0 1 10 0v12z`} fill={GREEN} />
      </g>
    ))}
    <path d="M128 172V92H232V172z" fill={WHITE} />
    <path d="M122 92H238V84H122z" fill={GREEN} />
    <Horseshoe x={160} y={172} w={40} h={62} c="#5b3a3c" rim={BLUE} />
    <path d="M176 172V142h8v30z" fill={SILK} />
    <Floor y={172} />
    <Figure x={142} y={190} s={1.5} beard="#eee8de" />
    <Figure x={214} y={192} s={0.9} c={GOLD} hat="none" flip arm />
    <Figure x={238} y={192} s={0.85} c="#7a4a78" hat="none" flip />
  </>
);

export const MountainSilk = () => (
  <>
    <Back />
    <Sierra y={96} />
    <path d="M0 200V104Q90 84 180 104T350 92V200z" fill={HILL} />
    <path d="M0 200V150Q120 134 230 152T350 146V200z" fill={HILL_DARK} />
    <House x={222} y={134} w={46} h={32} />
    <House x={276} y={128} w={48} h={34} />
    <Mulberry x={54} y={156} s={1.2} />
    <Mulberry x={122} y={146} s={0.9} />
    <path d="M170 176H296" stroke={WOOD} strokeWidth={4} />
    <path d="M178 176v18M288 176v18" stroke={WOOD} strokeWidth={4} />
    <ellipse cx={204} cy={172} rx={28} ry={7} fill={SAND} />
    <ellipse cx={264} cy={172} rx={28} ry={7} fill={SAND} />
    {[190, 202, 214, 250, 262, 276].map((x, i) => (
      <ellipse key={x} cx={x} cy={170 - (i % 2) * 3} rx={6} ry={3.6} fill="#fffaf0" stroke={SHADE} />
    ))}
    <Figure x={146} y={194} s={1.6} beard="#eee8de" arm />
    <Figure x={322} y={192} s={1.3} c="#7a4a78" hat="veil" flip />
  </>
);
