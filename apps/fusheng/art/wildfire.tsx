import type { ReactNode } from 'react';
import { Glow, Stars, scatter } from './kit';

// Black marble, clay, snow, and a green that lights everything from below.
const DARK = '#161d1c';
const STONE = '#2b3634';
const STONE_LIGHT = '#3f4d49';
const FIRE = '#46d86a';
const FIRE_PALE = '#c9ffc2';
const FIRE_DEEP = '#1d8a52';
const CLAY = '#a5714c';
const CLAY_DARK = '#7a4f35';
const WAX = '#d9c9a0';
const SAND = '#cdb17a';
const ROBE = '#4d5a66';
const RED = '#a83a34';
const GOLD = '#d8ab45';
const SKIN = '#d9ab86';
const NIGHT = '#1a2436';
const WOOD = '#6b4a32';
const WOOD_DARK = '#4a3324';
const SNOW = '#e8eef0';
const INK = '#0e1312';

interface FigureProps {
  x: number;
  y: number;
  s?: number;
  c?: string;
  /** mop = apprentice's hair, bald = Wisdom, blond = Lannister, queen, helm = city guard, shawl = poor woman. */
  hat?: 'mop' | 'red' | 'bald' | 'blond' | 'queen' | 'helm' | 'shawl';
  arm?: boolean;
  sit?: boolean;
  small?: boolean;
  spear?: boolean;
  grey?: boolean;
  lean?: number;
  flip?: boolean;
}

/** A figure in a robe, 40 units tall like `Person`. */
function Figure({ x, y, s = 1, c = ROBE, hat = 'mop', arm, sit, small, spear, grey, lean = 0, flip }: FigureProps) {
  const hair = grey ? '#cfd2cf' : hat === 'red' ? '#b9582f' : hat === 'blond' || hat === 'queen' ? '#e3c36b' : '#5a4030';
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${lean})`}>
      {spear && <path d="M12-56V0" stroke={STONE_LIGHT} strokeWidth={2} />}
      {!sit && <path d="M-3.5-8V0M3.5-8V0" stroke={INK} strokeWidth={3.6} />}
      <path d={sit ? 'M-7-28Q0-32 7-28L14 0H-12z' : small ? 'M-7-26Q0-30 7-26L9-4H-9z' : 'M-6-28Q0-31 6-28L9-3H-9z'} fill={c} />
      {arm && <path d="M5-25 16-32" stroke={c} strokeWidth={4} strokeLinecap="round" />}
      <circle cy={-34} r={small ? 6 : 4.8} fill={SKIN} />
      {(hat === 'mop' || hat === 'red') && <path d="M-6-32Q-7-41 0-41T5.6-35L2-37-1-35-4-36z" fill={hair} />}
      {hat === 'blond' && <path d="M-7-31Q-8-43 0-42T7-36L2-38-3-37z" fill={hair} />}
      {hat === 'queen' && (
        <>
          <path d="M-6-20Q-9-42 0-41T5-35L-1-37-3-20z" fill={hair} />
          <path d="M-5-39V-45L-2-42 0-46 2-42 5-45V-39z" fill={GOLD} />
        </>
      )}
      {hat === 'bald' && <path d="M-3-31Q1-18 5-31 1-29-3-31z" fill="#cfd2cf" />}
      {hat === 'helm' && <path d="M-6-33V-38Q0-46 6-38V-34H2V-36H-6z" fill="#8a949a" />}
      {hat === 'shawl' && <path d="M-7-26Q-8-42 0-41T5-36Q-1-37-2-26z" fill={WOOD} />}
    </g>
  );
}

const Back = ({ c = DARK }: { c?: string }) => <rect width={350} height={200} fill={c} />;
const Floor = ({ y = 160, c = STONE }: { y?: number; c?: string }) => <path d={`M0 ${y}H350V200H0z`} fill={c} />;
/** A sealed jar of the substance; `lit` shows the green inside. */
const Jar = ({ x, y, s = 1, lit, pear }: { x: number; y: number; s?: number; lit?: boolean; pear?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {lit && <Glow x={0} y={-10} r={26} c={FIRE} />}
    <path d={pear ? 'M-9-8Q-11 0 0 0T9-8Q8-14 4-17 3-24 0-24T-4-17Q-8-14-9-8z' : 'M-5-19Q-12-14-9 0H9Q12-14 5-19z'} fill={CLAY} />
    <path d={pear ? 'M0-24q0-5 4-7' : 'M-6-18V-23H6V-18z'} stroke={pear ? CLAY_DARK : 'none'} strokeWidth={2} fill={pear ? 'none' : WAX} />
    {lit && <path d="M-5-10q5-4 10 0M-4-5q4-3 8 0" stroke={FIRE_PALE} strokeWidth={1.6} fill="none" />}
    {!lit && <path d="M-6-9h2M2-12h2M0-5h2M5-6h1M-3-14h1" stroke={CLAY_DARK} strokeWidth={1.6} />}
  </g>
);
const Row = ({ x, y, n, gap = 20, s = 0.8, lit }: { x: number; y: number; n: number; gap?: number; s?: number; lit?: boolean }) => (
  <>
    {Array.from({ length: n }, (_, i) => (
      <Jar key={i} x={x + i * gap} y={y} s={s} lit={lit} />
    ))}
  </>
);
const Flame = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-16 0Q-22-20-8-34-6-22-1-24-4-44 8-58 6-40 14-32 24-16 15 0z" fill={FIRE_DEEP} />
    <path d="M-10 0Q-14-14-4-24-2-16 2-18 2-30 7-38 6-26 11-20 17-10 10 0z" fill={FIRE} />
    <path d="M-4 0Q-6-8 1-15 8-8 6 0z" fill={FIRE_PALE} />
  </g>
);
const Arch = ({ x, y, w, h, c = INK }: { x: number; y: number; w: number; h: number; c?: string }) => (
  <path d={`M${x} ${y}V${y - h + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${y}z`} fill={c} />
);
const Bricks = ({ y = 0, h = 200, c = STONE_LIGHT }: { y?: number; h?: number; c?: string }) => (
  <path d={Array.from({ length: Math.floor(h / 22) }, (_, r) => `M0 ${y + r * 22}H350` + Array.from({ length: 8 }, (_, i) => `M${i * 48 + (r % 2) * 24} ${y + r * 22}v22`).join('')).join('')} stroke={c} strokeWidth={1.4} fill="none" />
);
const City = ({ y, c = '#26324a' }: { y: number; c?: string }) => (
  <path d={`M0 ${y}V${y - 26}H26V${y - 40}H44V${y - 22}H70V${y - 34}H92V${y - 18}H126V${y - 46}L138 ${y - 60} 150 ${y - 46}V${y - 24}H190V${y - 36}H214V${y - 20}H246V${y - 52}H254V${y - 64}H268V${y - 52}H282V${y - 70}H296V${y - 50}H318V${y - 30}H350V${y}z`} fill={c} />
);
const Snow = ({ n = 40, bottom = 200 }: { n?: number; bottom?: number }) => {
  const r = scatter(n * 2, 23);
  return (
    <g fill={SNOW}>
      {Array.from({ length: n }, (_, i) => (
        <circle key={i} cx={(r[i * 2] * 350).toFixed(0)} cy={(r[i * 2 + 1] * bottom).toFixed(0)} r={1.2 + (i % 3) * 0.5} />
      ))}
    </g>
  );
};
const Hull = ({ x, y, s = 1, flip, children }: { x: number; y: number; s?: number; flip?: boolean; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-46-16H50L38 4H-34z" fill={WOOD_DARK} />
    <path d="M-46-16H50L47-11H-43z" fill={WOOD} />
    <path d="M0-16V-66" stroke={WOOD} strokeWidth={3} />
    {children}
  </g>
);
const Sail = () => <path d="M3-62Q30-46 3-24z" fill="#8b3b35" />;
const Bucket = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-10-18H10L7 0H-7z" fill={WOOD} />
    <ellipse cy={-18} rx={10} ry={4} fill={SAND} />
    <path d="M-10-18Q0-34 10-18" stroke="#8a949a" strokeWidth={1.6} fill="none" />
  </g>
);

export const CandleInVault = () => (
  <>
    <Back />
    <Bricks />
    <path d="M0 0H350V26H0z" fill={SAND} />
    <path d="M0 26H350V34H0z" fill={WOOD_DARK} />
    <path d="M60 34v10M150 34v14M238 34v8" stroke={SAND} strokeWidth={2} strokeDasharray="2 3" />
    <Floor />
    <Glow x={248} y={112} r={80} />
    <Figure x={108} y={182} s={1.7} />
    <Jar x={132} y={146} s={1.2} lit />
    <Figure x={278} y={182} s={1.7} hat="red" arm flip />
    <path d="M247 128V116h6v12z" fill={WAX} />
    <path d="M250 104q5 7 0 11-5-4 0-11z" fill="#f6b64a" />
  </>
);

export const SeptCellar = () => (
  <>
    <Back c={STONE} />
    <Bricks />
    <Arch x={20} y={164} w={92} h={120} />
    <Arch x={132} y={164} w={92} h={120} />
    <Arch x={244} y={164} w={92} h={120} />
    <path d="M178 6l5 12 13-2-7 11 10 8-13 3 1 13-9-9-9 9 1-13-13-3 10-8-7-11 13 2z" fill={GOLD} />
    <Row x={36} y={128} n={4} />
    <Row x={260} y={128} n={4} />
    <path d="M22 128H110M246 128H334" stroke={WOOD} strokeWidth={4} />
    <Row x={36} y={162} n={4} />
    <Row x={260} y={162} n={4} />
    <Floor y={164} c={STONE_LIGHT} />
    <Figure x={196} y={188} s={1.1} c="#d8d4c8" flip />
    <Jar x={176} y={176} s={1} pear lit />
    <Figure x={124} y={190} s={1.6} arm />
  </>
);

export const NightShift = () => (
  <>
    <Back />
    <Bricks h={120} />
    <path d="M296 20h34v44h-34z" fill={NIGHT} />
    <circle cx={314} cy={36} r={7} fill={SNOW} />
    <Row x={20} y={76} n={12} gap={22} s={0.75} />
    <path d="M6 76H284" stroke={WOOD} strokeWidth={4} />
    <Glow x={196} y={128} r={90} c={FIRE} />
    <Figure x={150} y={172} s={1.8} hat="red" lean={24} />
    <Figure x={286} y={180} s={1.7} arm flip />
    <path d="M0 150H350V200H0z" fill={WOOD_DARK} />
    <path d="M0 150H350V156H0z" fill={WOOD} />
    <Jar x={214} y={152} s={1.5} lit />
    <Row x={30} y={186} n={4} gap={24} />
  </>
);

export const IronTorches = () => (
  <>
    <Back c={INK} />
    <path d="M0 160 120 120H230L350 160V200H0z" fill={STONE} />
    <path d="M120 0V120H230V0z" fill={DARK} />
    <path d="M130 200 160 122H190L220 200z" fill={FIRE_DEEP} opacity={0.5} />
    {[[26, 174, 1.3], [84, 140, 0.9], [266, 140, 0.9], [324, 174, 1.3]].map(([x, y, s]) => (
      <g key={x}>
        <path d={`M${x - 6 * s} ${y}V0h${12 * s}V${y}z`} fill={STONE_LIGHT} />
        <Glow x={x} y={y - 80 * s} r={50 * s} c={FIRE} />
        <path d={`M${x - 9 * s} ${y - 64 * s}h${18 * s}l${-4 * s} ${10 * s}h${-10 * s}z`} fill={INK} />
        <Flame x={x} y={y - 64 * s} s={0.55 * s} />
      </g>
    ))}
    <Figure x={128} y={178} s={1.45} c="#5b4470" hat="bald" arm />
    <Figure x={184} y={182} s={1} c={RED} hat="blond" small />
    <Figure x={238} y={184} s={1.45} flip />
    <path d="M212 150h12v14h-12zM214 150q4-8 8 0" fill={GOLD} stroke={INK} />
  </>
);

export const DragonpitCellar = () => (
  <>
    <Back c={NIGHT} />
    <Stars bottom={44} />
    <path d="M40 64Q70 4 175 4T310 64z" fill={STONE_LIGHT} />
    <path d="M128 64 150 22 172 34 190 14 220 64z" fill={NIGHT} />
    <path d="M0 64H138L148 78H200L214 64H350V200H0z" fill={DARK} />
    <path d="M138 64 148 78M214 64 200 78" stroke={WOOD} strokeWidth={5} />
    <path d="M146 74 128 176H226L204 74z" fill="#3b4a5e" opacity={0.5} />
    <Row x={16} y={112} n={5} gap={24} />
    <Row x={240} y={112} n={5} gap={24} />
    <path d="M4 112H126M228 112H346M4 146H116M238 146H346" stroke={WOOD} strokeWidth={4} />
    <Row x={16} y={146} n={5} gap={22} />
    <Row x={250} y={146} n={5} gap={22} />
    <Floor y={174} />
    <Figure x={162} y={188} s={1.3} c={WOOD} hat="shawl" sit />
    <Jar x={184} y={176} s={1.1} lit />
    <Figure x={222} y={190} s={1.4} arm flip />
  </>
);

export const HungryStreet = () => (
  <>
    <Back c="#8b7a68" />
    <path d="M0 150V40H60V150zM66 150V24H124V150zM236 150V30H290V150zM296 150V52H350V150z" fill="#5f4f44" />
    <path d="M14 70h14v18H14zM82 56h14v18H82zM252 60h14v18h-14zM314 78h14v18h-14z" fill="#e79a4a" />
    <path d="M290 30q10-20 0-30h40q6 20-10 44z" fill="#4b4038" opacity={0.6} />
    <Floor y={150} c="#6d5d50" />
    {[[24, '#7a5a48', true], [56, '#6a6358', false], [306, '#7a5a48', false], [336, '#56605a', true]].map(([x, c, a]) => (
      <Figure key={x as number} x={x as number} y={174} s={1.3} c={c as string} hat="shawl" arm={a as boolean} flip={(x as number) > 200} />
    ))}
    <Row x={174} y={150} n={4} gap={18} s={0.9} />
    <path d="M160 150H244L236 172H168z" fill={WOOD} />
    <circle cx={184} cy={178} r={11} fill="none" stroke={INK} strokeWidth={4} />
    <circle cx={222} cy={178} r={11} fill="none" stroke={INK} strokeWidth={4} />
    <Figure x={140} y={190} s={1.6} />
    <Figure x={100} y={190} s={1.5} c="#8a5a50" hat="shawl" arm />
    <circle cx={104} cy={160} r={5} fill={SKIN} />
    <path d="M97 162h14v12H97z" fill={WAX} />
  </>
);

export const LoadedHulks = () => (
  <>
    <Back c={NIGHT} />
    <Stars />
    <City y={104} />
    <path d="M0 104H350V200H0z" fill="#22384a" />
    <path d="M20 122h30M110 116h24M286 126h34M230 114h20" stroke="#3f6078" strokeWidth={2} />
    <Hull x={76} y={140} s={0.9}>
      <Row x={-26} y={-16} n={4} gap={17} s={0.7} lit />
    </Hull>
    <Hull x={238} y={150} s={1.4}>
      <Row x={-34} y={-16} n={2} gap={14} s={0.7} lit />
      <Row x={14} y={-16} n={2} gap={14} s={0.7} lit />
    </Hull>
    <path d="M0 172H350V200H0z" fill={WOOD_DARK} />
    <path d="M0 172H350V177H0z" fill={WOOD} />
    <Figure x={122} y={192} s={1.5} />
    <path d="M118 150q14-8 26 0l-2 10h-22z" fill={WAX} />
    <circle cx={142} cy={148} r={5} fill={SKIN} />
    <Figure x={54} y={192} s={1.5} hat="red" />
    <Jar x={72} y={164} s={1} lit />
  </>
);

export const GreenRiver = () => (
  <>
    <Back c="#10231f" />
    <Glow x={190} y={90} r={200} c={FIRE} />
    <path d="M0 110H350V200H0z" fill={FIRE_DEEP} />
    <path d="M10 128h40M80 120h30M150 134h46M240 122h34M296 138h40M120 152h34M210 156h40" stroke={FIRE_PALE} strokeWidth={2.4} />
    <Flame x={60} y={118} s={1.2} />
    <Flame x={182} y={112} s={1.8} />
    <Flame x={300} y={118} s={1.3} />
    <Hull x={112} y={126} s={0.7}>
      <Sail />
    </Hull>
    <Hull x={250} y={130} s={0.8} flip>
      <Sail />
    </Hull>
    <Flame x={118} y={116} s={0.6} />
    <Flame x={244} y={118} s={0.7} />
    <path d="M0 200V166H18V158H34V166H52V158H68V166H86V158H102V166H120V158H136V166H154V158H170V166H188V158H204V166H222V158H238V166H256V158H272V166H290V158H306V166H324V158H340V166H350V200z" fill={INK} />
    <Figure x={78} y={168} s={1.3} c={INK} />
    <Figure x={102} y={168} s={1.3} c={INK} hat="red" />
    <Figure x={262} y={168} s={1.2} c={INK} hat="helm" spear />
    <Figure x={222} y={168} s={0.9} c={RED} hat="blond" small />
  </>
);

export const HandsTower = () => (
  <>
    <Back c={NIGHT} />
    <Stars />
    <Glow x={236} y={90} r={150} c={FIRE} />
    <path d="M200 164V42h72v122z" fill={STONE} />
    <path d="M194 42h84V30h-14v6h-14v-6h-14v6h-14v-6h-14v6h-14z" fill={STONE_LIGHT} />
    <path d="M214 70h12v18h-12zM246 70h12v18h-12zM214 108h12v18h-12zM246 108h12v18h-12z" fill={FIRE_PALE} />
    <Flame x={212} y={166} s={1.2} />
    <Flame x={260} y={166} s={1.4} />
    <Flame x={236} y={32} s={0.8} />
    <Floor y={164} />
    <Figure x={60} y={186} s={1.6} c={RED} hat="queen" />
    <Figure x={96} y={184} s={1.4} c="#8b8f88" hat="bald" />
    <Figure x={150} y={190} s={1.5} />
    <Figure x={22} y={184} s={1.2} c="#5b4470" hat="shawl" />
    <Jar x={182} y={186} />
    <Jar x={300} y={186} />
    <Jar x={326} y={182} />
  </>
);

export const BehindTheBrick = () => (
  <>
    <Back c="#8d9aa3" />
    <path d="M56 96V20H294V96z" fill="#66727a" />
    <path d="M56 20V8H80V20zM104 20V8H128V20zM152 20V8H176V20zM200 20V8H224V20zM248 20V8H272V20z" fill="#66727a" />
    <Arch x={144} y={96} w={62} h={62} c="#c6d2d8" />
    <path d="M0 92Q80 86 175 92T350 90V108H0z" fill={SNOW} />
    <Figure x={120} y={98} s={0.7} c={RED} hat="shawl" />
    <Figure x={176} y={98} s={0.75} c={WOOD} hat="helm" spear />
    <Figure x={234} y={98} s={0.7} c="#5b4470" hat="shawl" flip />
    <Snow n={34} bottom={92} />
    <path d="M0 108H350V200H0z" fill={DARK} />
    <Bricks y={108} h={92} />
    <path d="M190 124H350V190H190z" fill={INK} />
    <Glow x={264} y={160} r={70} c={FIRE} />
    <Row x={208} y={154} n={7} gap={22} s={0.75} lit />
    <Row x={208} y={186} n={7} gap={22} s={0.85} lit />
    <Figure x={142} y={194} s={1.6} arm />
    <path d="M160 128h20v12h-20z" fill={STONE_LIGHT} stroke={INK} />
    <Figure x={102} y={194} s={1.5} hat="red" />
  </>
);

export const SandCart = () => (
  <>
    <Back c={NIGHT} />
    <Stars bottom={50} />
    <City y={112} />
    <path d="M0 112Q170 104 350 112V200H0z" fill={SNOW} />
    <path d="M0 168Q180 156 350 166V200H0z" fill="#c3d0d8" />
    <path d="M20 176 128 170M20 184 128 178" stroke="#9aaab5" strokeWidth={2} />
    <path d="M136 148H232L224 172H144z" fill={WOOD} />
    <path d="M138 148Q184 122 230 148z" fill={SAND} />
    <Jar x={166} y={144} s={0.8} lit />
    <Jar x={196} y={144} s={0.8} lit />
    <circle cx={160} cy={178} r={12} fill="none" stroke={INK} strokeWidth={4} />
    <circle cx={210} cy={178} r={12} fill="none" stroke={INK} strokeWidth={4} />
    <path d="M232 156 262 150" stroke={WOOD_DARK} strokeWidth={4} />
    <Figure x={270} y={190} s={1.6} c={ROBE} lean={8} />
    <Figure x={118} y={190} s={1.5} hat="red" arm />
    <Snow />
  </>
);

export const YoungestWisdom = () => (
  <>
    <Back c={INK} />
    <Glow x={176} y={100} r={170} c={FIRE} />
    <Arch x={96} y={166} w={160} h={156} c={STONE} />
    <Floor y={166} />
    <Flame x={250} y={166} s={1.7} />
    <Flame x={100} y={166} s={1.7} />
    <Figure x={176} y={184} s={3} c="#2f7a56" arm />
    <Jar x={228} y={92} s={1.6} lit />
    <Figure x={40} y={190} s={1.4} hat="red" />
    <Figure x={316} y={190} s={1.4} flip />
  </>
);

export const DeepestCell = () => (
  <>
    <Back c={INK} />
    <Bricks c="#26302e" />
    <path d="M30 40v18M38 40v18M46 40v18M54 40v18M26 54 58 44M74 40v18M82 40v18M90 40v18M98 40v18M70 54 102 44M118 40v18M126 40v18" stroke="#7d8a86" strokeWidth={2.4} />
    <path d="M240 110h48v22h-48z" fill={STONE_LIGHT} />
    <Glow x={264} y={121} r={64} c={FIRE} />
    <path d="M240 110h48M240 132h48M240 110v22M288 110v22" stroke={FIRE} strokeWidth={3} />
    <path d="M0 176H350V200H0z" fill={STONE} />
    <Figure x={188} y={190} s={2} sit arm />
  </>
);

export const KingsroadBakery = () => (
  <>
    <Back c="#e9d9b0" />
    <path d="M0 130Q90 104 190 122T350 112V200H0z" fill="#7f9a62" />
    <path d="M196 200Q230 150 350 132V146Q270 166 262 200z" fill={SAND} />
    <path d="M40 160V84H164V160z" fill="#f4ead2" />
    <path d="M28 86 102 40 176 86z" fill={RED} />
    <path d="M136 58V28H152V70z" fill="#8c7f72" />
    <path d="M144 22q-8-8 0-14t0-10" stroke="#fff" strokeWidth={4} fill="none" opacity={0.8} />
    <Arch x={58} y={160} w={34} h={50} c={WOOD_DARK} />
    <path d="M106 130V104H152V130z" fill="#f3b451" />
    <path d="M100 130H158V136H100z" fill={WOOD} />
    <path d="M108 130q8-12 16 0zM128 130q8-12 16 0z" fill="#b97a3c" />
    <Figure x={196} y={186} s={1.6} c="#f4ead2" arm />
    <ellipse cx={226} cy={134} rx={10} ry={6} fill="#b97a3c" />
    <Figure x={262} y={186} s={1.5} c={ROBE} hat="shawl" flip />
    <path d="M318 122V92M306 96h26l6 6-6 6h-26z" stroke={WOOD_DARK} strokeWidth={3} fill={WAX} />
  </>
);

export const SandBucketWatch = () => (
  <>
    <Back c={NIGHT} />
    <Stars />
    <path d="M96 164V40H350V164z" fill={STONE} />
    <path d="M96 40V28H118V40zM142 40V28H164V40zM188 40V28H210V40zM234 40V28H256V40zM280 40V28H302V40zM326 40V28H348V40z" fill={STONE} />
    <Arch x={190} y={164} w={84} h={100} />
    <path d="M190 124H274M190 144H274M210 80V164M232 66V164M254 80V164" stroke={STONE_LIGHT} strokeWidth={3} />
    <Glow x={304} y={92} r={46} />
    <path d="M301 100h6v14h-6z" fill={WOOD} />
    <path d="M304 82q8 10 0 18-8-8 0-18z" fill="#f6b64a" />
    <path d="M0 164H350V200H0z" fill={SNOW} />
    <path d="M60 188V176H84V164H180V188z" fill={STONE_LIGHT} />
    <Figure x={124} y={166} s={1.7} sit grey />
    <Bucket x={164} y={164} s={1.1} />
    <Figure x={304} y={186} s={1.5} c={GOLD} hat="helm" spear flip />
    <path d="M272 158h16q-1 9-8 9t-8-9z" fill={CLAY} />
    <Snow />
  </>
);
