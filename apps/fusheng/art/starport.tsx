import type { ReactNode } from 'react';
import { Glow, Stars, scatter } from './kit';

// Sand, rust and engine blue: a used universe where everything has been mended once.
const SPACE = '#101728';
const DEEP = '#1b2540';
const HULL = '#b9ad98';
const HULL_DARK = '#8b806d';
const RUST = '#b5613a';
const METAL = '#76808a';
const METAL_DARK = '#4a535d';
const INK = '#1c2027';
const BLUE = '#8fd0f0';
const SAND = '#dcb982';
const SAND_DARK = '#c39a62';
const CLAY = '#e6cda2';
const OVERALL = '#c4703a';
const WHITE = '#eceff0';
const SNOW = '#e3ebf1';
const SKIN = '#c9946c';
const LAMP = '#ffd97a';
const FIRE = '#f0863c';
const GREEN = '#8fb26a';
const ROBE = '#8a6a4a';

interface FigureProps {
  x: number;
  y: number;
  s?: number;
  c?: string;
  /** tail = Toya, hood, white = armour with a helmet, visor = the armoured customer, cap, bun, none = short hair. */
  head?: 'tail' | 'hood' | 'white' | 'visor' | 'cap' | 'bun' | 'none';
  hair?: string;
  arm?: boolean;
  sit?: boolean;
  small?: boolean;
  stick?: boolean;
  lean?: number;
  flip?: boolean;
}

/** A figure in work clothes, 40 units tall like `Person`. */
function Figure({ x, y, s = 1, c = OVERALL, head = 'none', hair = '#3b2a22', arm, sit, small, stick, lean = 0, flip }: FigureProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${lean})`}>
      {stick && <path d="M12-44V0" stroke={METAL_DARK} strokeWidth={2} />}
      {!sit && <path d="M-3.5-12V0M3.5-12V0" stroke={head === 'white' ? WHITE : c} strokeWidth={5} />}
      <path d={sit ? 'M-7-28Q0-32 7-28L15-8V0H-9z' : 'M-6.5-28Q0-31 6.5-28L6-10H-6z'} fill={c} />
      {!sit && head !== 'hood' && <path d="M-6-14H6" stroke={INK} strokeWidth={1.8} />}
      {arm && <path d="M5-25 16-32" stroke={c} strokeWidth={4} strokeLinecap="round" />}
      <circle cy={-34} r={small ? 6 : 4.8} fill={SKIN} />
      {head === 'tail' && <path d="M-5-32Q-6-41 1-40T5.4-35L0-37-3-32-9-24-10-30z" fill={hair} />}
      {head === 'none' && <path d="M-5.4-33Q-6-40.5 0-40.500T5.4-35L-1-37z" fill={hair} />}
      {head === 'bun' && <path d="M-5.4-32Q-6-40 0-40T5.4-35L-1-37zM-9-38a3 3 0 1 0 6 0 3 3 0 1 0-6 0" fill={hair} />}
      {head === 'cap' && <path d="M-5.5-35Q-5-41 0-41T5-37H10V-35z" fill={RUST} />}
      {head === 'hood' && <path d="M-8-25Q-9-43 1-42 6-41 6-36L1-37-1-27z" fill={c} />}
      {head === 'white' && <path d="M-6-28V-36Q0-45 6-36V-28zM0-35H6V-32H1z" fill={WHITE} fillRule="evenodd" />}
      {head === 'visor' && <path d="M-6-28V-36Q0-44 6-36V-28H3V-33H6V-35.500H0V-33H1V-28z" fill="#a9b4bc" />}
    </g>
  );
}

/** Rivet, a dented box of a droid with one short leg. */
const Rivet = ({ x, y, s = 1, flip }: { x: number; y: number; s?: number; flip?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-5-8V0M5-8V-3" stroke={METAL_DARK} strokeWidth={3.4} />
    <path d="M-9 0H-2M2-2H9" stroke={METAL_DARK} strokeWidth={2.4} />
    <path d="M-9-22H9V-7H-9z" fill={METAL} />
    <path d="M-7-31H7V-22H-7z" fill={HULL} />
    <circle cx={3} cy={-26.5} r={2.6} fill={BLUE} />
    <path d="M-4-31V-38M-6-18H2M-6-14H-1" stroke={RUST} strokeWidth={1.8} />
  </g>
);

/** The Limping Bantha, nose to the right: a blunt hull, a patched side and one short leg. */
const Ship = ({ x, y, s = 1, legs, burn, broken, r = 0, lit = true, flip }: { x: number; y: number; s?: number; legs?: boolean; burn?: boolean; broken?: boolean; r?: number; lit?: boolean; flip?: boolean }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`}>
    {burn && (
      <>
        <Glow x={-56} y={0} r={26} c={BLUE} />
        <path d="M-50-7-84 0-50 8z" fill={BLUE} opacity={0.8} />
      </>
    )}
    {legs && <path d="M-32 14V32M-40 32H-24M22 14V28M15 28H30" stroke={METAL_DARK} strokeWidth={4} />}
    <path d={broken ? 'M-22-14-34-24-28-26-8-14z' : 'M-20-14-44-36H-28L4-14z'} fill={HULL_DARK} />
    <path d="M-50-10-40-16H24L46-6 50 4 40 14H-42L-50 8z" fill={HULL} />
    <path d="M-50 2H49L40 14H-42L-50 8z" fill={HULL_DARK} />
    <path d="M22-15H30L44-7 45-3H24z" fill={lit ? LAMP : METAL_DARK} />
    <path d="M-30-12H-12V0H-30z" fill={RUST} />
    <path d="M-28-10h2M-16-10h2M-28-3h2M-16-3h2M-4-8H14M-4-3H8" stroke={INK} strokeWidth={1.6} />
    <path d="M-54-9H-48V8H-54z" fill={METAL_DARK} />
  </g>
);

const Sky = ({ c = SPACE }: { c?: string }) => <rect width={350} height={200} fill={c} />;
const Ground = ({ y = 160, c = SAND_DARK }: { y?: number; c?: string }) => <path d={`M0 ${y}H350V200H0z`} fill={c} />;
const Crate = ({ x, y, w = 26, h = 20, c = METAL }: { x: number; y: number; w?: number; h?: number; c?: string }) => (
  <g>
    <rect x={x} y={y - h} width={w} height={h} fill={c} />
    <path d={`M${x} ${y - h / 2}h${w}M${x + w / 2} ${y - h}v${h}`} stroke={INK} strokeWidth={1.4} opacity={0.5} />
  </g>
);
/** Small ships of every kind, seen as sparks and wedges. */
const Fleet = ({ n, seed, top = 0, h = 200 }: { n: number; seed: number; top?: number; h?: number }) => {
  const r = scatter(n * 3, seed);
  return (
    <g fill={LAMP}>
      {Array.from({ length: n }, (_, i) => {
        const k = 1 + r[i * 3 + 2] * 3;
        return <path key={i} d={`M${(r[i * 3] * 350).toFixed(0)} ${(top + r[i * 3 + 1] * h).toFixed(0)}l${(-k * 2.4).toFixed(1)} ${(-k * 0.8).toFixed(1)}v${(k * 1.6).toFixed(1)}z`} opacity={(0.4 + r[i * 3 + 2] * 0.6).toFixed(2)} />;
      })}
    </g>
  );
};
/** The inside of the hold: ribs and a floor. */
const Hold = ({ children }: { children: ReactNode }) => (
  <>
    <Sky c="#3a3f47" />
    <path d="M30 0V160M100 0V160M170 0V160M240 0V160M310 0V160" stroke={METAL_DARK} strokeWidth={9} />
    <Ground c="#2a2e35" />
    {children}
  </>
);

export const PodShop = () => (
  <>
    <Sky c="#f3dcae" />
    <circle cx={262} cy={38} r={15} fill="#fff3cf" />
    <circle cx={292} cy={54} r={9} fill="#f7b27a" />
    <path d="M0 160V96Q46 46 92 96V160zM250 160V112Q292 78 350 108V160z" fill={CLAY} />
    <path d="M32 160V118Q46 104 60 118V160z" fill={INK} opacity={0.6} />
    <Ground c={SAND} />
    <path d="M190 128H258L270 136 258 144H190zM196 150H264L276 158 264 166H196z" fill={METAL} />
    <path d="M190 128H202V144H190zM196 150H208V166H196z" fill="#4a78b0" />
    <path d="M190 136Q160 140 152 158M196 158Q168 164 152 160" stroke={INK} strokeWidth={1.6} fill="none" />
    <path d="M128 152H152V166H122z" fill="#4a78b0" />
    <Figure x={104} y={178} s={1.05} small head="tail" arm />
    <Figure x={146} y={182} s={0.95} small c={CLAY} hair="#d9b46a" arm flip />
    <path d="M118 142h8v6h-8z" fill={RUST} />
    <Rivet x={70} y={182} />
    <path d="M300 178h26l-5-9h-14z" fill={RUST} />
  </>
);

export const CloneHold = () => (
  <Hold>
    <rect x={150} y={20} width={50} height={6} fill={LAMP} />
    <Glow x={175} y={30} r={60} />
    {[34, 104, 226, 296].map((x) => (
      <g key={x}>
        <path d={`M${x - 26} 158H${x + 26}V163H${x - 26}zM${x - 22} 163V176M${x + 22} 163V176`} stroke={METAL} strokeWidth={2} fill={METAL} />
        <path d={`M${x - 14} 150H${x + 24}V158H${x - 14}z`} fill={WHITE} />
        <circle cx={x - 19} cy={152} r={5} fill={SKIN} />
        <path d={`M${x - 24} 151Q${x - 22} 145 ${x - 15} 148z`} fill={INK} />
        <path d={`M${x - 8} 112V104Q${x} 94 ${x + 8} 104V112z`} fill={WHITE} />
        <path d={`M${x - 5} 104H${x + 5}M${x} 104V110`} stroke={INK} strokeWidth={2.2} />
        <path d={`M${x - 14} 113H${x + 14}`} stroke={METAL} strokeWidth={2.5} />
      </g>
    ))}
    <path d="M100 98q4-4 6 0 3-4 6-1" stroke={RUST} strokeWidth={1.8} fill="none" />
    <Figure x={166} y={186} s={1.35} head="tail" />
    <path d="M178 158h18v11h-18zM182 158v-4h10v4" fill={RUST} stroke={INK} strokeWidth={1.2} />
  </Hold>
);

export const Order66 = () => (
  <Hold>
    <path d="M196 18H330V160H196z" fill="#2c1c30" />
    <path d="M236 92 244 40 250 92 262 26 270 92 280 40 288 92V120H236z" fill="#57384a" />
    <Glow x={262} y={74} r={52} c={FIRE} />
    <path d="M246 60q-8-14 2-24 0 10 8 14 0-12 8-20 2 14 10 18 6 8-2 14z" fill={FIRE} />
    <path d="M200 160H326L350 200H180z" fill={METAL_DARK} />
    <Figure x={224} y={160} s={0.95} head="white" c={WHITE} flip />
    <Figure x={262} y={158} s={0.9} head="white" c={WHITE} flip />
    <Figure x={298} y={160} s={0.95} head="white" c={WHITE} flip />
    <path d="M40 124H92V182H40z" fill={METAL} />
    <path d="M36 118H96V126H36z" fill={HULL_DARK} />
    <path d="M46 138h40M46 168h40" stroke={RUST} strokeWidth={3} />
    <g transform="translate(66 118)">
      <Figure x={0} y={22} s={0.8} small head="hood" c={ROBE} />
    </g>
    <path d="M40 124H92V150H40z" fill={METAL} />
    <path d="M84 118l7-9" stroke={HULL} strokeWidth={4} />
    <Figure x={136} y={186} s={1.3} head="tail" />
    <Rivet x={168} y={188} s={1.1} />
  </Hold>
);

export const SameParts = () => (
  <>
    <Sky c="#b9c7cf" />
    <path d="M0 118H350V200H0z" fill="#4d7486" />
    <path d="M18 134h40M90 150h34M262 128h50M300 146h30" stroke="#7fa3b2" strokeWidth={2} />
    <path d="M222 118V92L238 78H312L328 92V118z" fill={METAL} />
    <path d="M238 92h74M230 104h90" stroke={METAL_DARK} strokeWidth={3} />
    <path d="M0 160H350V200H0z" fill={WHITE} />
    <path d="M0 160H350" stroke={RUST} strokeWidth={3} />
    {Array.from({ length: 9 }, (_, i) => (
      <g key={i} transform={`translate(${28 + (i % 5) * 34 + (i > 4 ? 17 : 0)} ${i > 4 ? 124 : 153})`}>
        <path d="M-14 0-7-13H7L14 0 7 13H-7z" fill={METAL_DARK} />
        <path d="M-7 0-3.5-6.500H3.500L7 0 3.5 6.500H-3.500z" fill="#b9c7cf" />
      </g>
    ))}
    <Figure x={214} y={186} s={1.25} head="tail" arm flip />
    <Rivet x={246} y={186} flip />
    <Figure x={304} y={182} s={1.1} head="cap" c="#5b636b" flip />
  </>
);

export const Alderaan = () => {
  const r = scatter(78, 23);
  return (
    <>
      <Sky />
      <Stars n={40} bottom={200} />
      <Glow x={236} y={86} r={86} c="#c9b8a4" />
      <g fill="#8d8176">
        {Array.from({ length: 26 }, (_, i) => {
          const a = r[i * 3] * 6.283;
          const d = 12 + r[i * 3 + 1] * 104;
          const k = 2 + r[i * 3 + 2] * 9;
          const x = (236 + Math.cos(a) * d).toFixed(0);
          const y = (86 + Math.sin(a) * d * 0.7).toFixed(0);
          return <path key={i} d={`M${x} ${y}l${k.toFixed(1)} ${(-k * 0.6).toFixed(1)} ${(k * 0.8).toFixed(1)} ${(k * 0.9).toFixed(1)} ${(-k * 0.7).toFixed(1)} ${(k * 0.8).toFixed(1)}z`} opacity={(0.55 + r[i * 3 + 2] * 0.45).toFixed(2)} />;
        })}
      </g>
      <Ship x={84} y={146} s={0.95} r={-12} />
    </>
  );
};

export const IceBase = () => (
  <>
    <Sky c="#a9bfd2" />
    <path d="M0 104 60 72 118 100 190 62 262 98 350 66V160H0z" fill="#c9d8e4" />
    {[
      [44, 0.8],
      [110, 0.6],
    ].map(([x, s]) => (
      <g key={x} transform={`translate(${x} 128) scale(${s})`} fill={METAL_DARK}>
        <path d="M-26-62H18V-38H-26zM18-58H26V-46H18zM26-62H42V-44H26z" />
        <path d="M-20-38-24-18-20 0M-8-38-6-18-10 0M6-38 2-18 6 0M14-38 18-18 14 0" fill="none" stroke={METAL_DARK} strokeWidth={4.5} />
      </g>
    ))}
    <path d="M70 70 150 116" stroke="#e8573c" strokeWidth={2} />
    <Ground y={128} c={SNOW} />
    <path d="M182 118Q240 76 326 106 340 118 322 132 250 154 192 138z" fill={HULL} />
    <path d="M186 128Q250 126 334 118 338 126 322 132 250 154 192 138z" fill={HULL_DARK} />
    <path d="M222 144V166M296 138V164" stroke={METAL_DARK} strokeWidth={5} />
    <path d="M206 170l6-22 8 12 6-14 6 16 8-6 2 14zM282 168l6-20 8 10 8-12 6 22z" fill="#bfe2f2" />
    <Figure x={184} y={184} s={1.15} head="hood" lean={14} arm />
    <Glow x={208} y={152} r={20} c={FIRE} />
    <path d="M200 150l12-2-10 6z" fill={FIRE} />
    <path d="M30 34h2M80 22h2M140 40h2M206 26h2M270 44h2M318 24h2M60 150h2M120 168h2M330 180h2M22 184h2" stroke={WHITE} strokeWidth={3} strokeLinecap="round" />
  </>
);

const Burst = ({ x, y, r, c }: { x: number; y: number; r: number; c: string }) => (
  <g transform={`translate(${x} ${y})`} stroke={c} strokeWidth={2} strokeLinecap="round">
    {Array.from({ length: 10 }, (_, i) => {
      const a = (i / 10) * 6.283;
      return <path key={i} d={`M${(Math.cos(a) * r * 0.4).toFixed(1)} ${(Math.sin(a) * r * 0.4).toFixed(1)}L${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`} />;
    })}
  </g>
);

export const Fireworks = () => (
  <>
    <Sky c={DEEP} />
    <path d="M0 160V84H26V60H48V100H70V44H92V110H120V72H146V160zM206 160V66H226V96H250V36H272V88H300V58H322V104H350V160z" fill="#0f1526" />
    <path d="M10 96h4M34 74h4M78 60h4M78 80h4M130 88h4M214 82h4M258 54h4M258 74h4M310 76h4M330 118h4" stroke={LAMP} strokeWidth={4} />
    <Burst x={174} y={44} r={30} c="#f0c04a" />
    <Burst x={110} y={26} r={18} c="#e8776a" />
    <Burst x={236} y={24} r={16} c={BLUE} />
    <Burst x={312} y={32} r={18} c={GREEN} />
    <Ground c="#2c3346" />
    <Crate x={196} y={182} w={42} h={44} c={METAL_DARK} />
    <Crate x={240} y={182} w={34} h={26} />
    <Figure x={292} y={188} s={1.15} sit c={INK} flip />
    <path d="M314 188v-9q8-9 15 0v9zM317 180h9" fill={WHITE} stroke={INK} strokeWidth={1.4} />
    <path d="M332 188h16l-3-10h-10z" fill={WHITE} />
    <Figure x={164} y={188} s={1.3} head="tail" lean={6} />
    <Rivet x={128} y={188} s={1.1} />
  </>
);

export const SilverGuest = () => (
  <>
    <Sky c="#d9a37c" />
    <path d="M0 160V70L40 86 84 40 120 84 168 160z" fill="#7a4a3c" />
    <path d="M214 160V76Q260 52 306 76H350V160z" fill="#8f7362" />
    <Ground c="#5c4238" />
    <path d="M124 146H214V152H124zM132 152V182M206 152V182" stroke={METAL_DARK} strokeWidth={4} fill={METAL} />
    <path d="M150 145h14M154 141h10M174 145h12" stroke="#d5dade" strokeWidth={3.4} />
    <Figure x={98} y={186} s={1.35} head="tail" arm />
    <Figure x={248} y={186} s={1.5} head="visor" c="#6d7780" flip />
    <path d="M258 146 276 184H254z" fill="#4c4440" />
    <g transform="translate(228 146)">
      <path d="M-11 0Q-12 16 0 17T11 0z" fill={ROBE} />
      <circle cy={-3} r={7.5} fill={GREEN} />
      <path d="M-6-5-23-9-7 1zM6-5 23-9 7 1z" fill={GREEN} />
      <circle cx={-3} cy={-3} r={1.7} fill={INK} />
      <circle cx={3} cy={-3} r={1.7} fill={INK} />
    </g>
    <g transform="translate(170 108) rotate(-24)">
      <path d="M-18-3H10V3H-18z" fill="#cfd6da" />
      <path d="M8-7H20V-2H14V2H20V7H8z" fill="#cfd6da" />
    </g>
    <path d="M150 124q8 4 14 2M182 118q8 0 12-6" stroke={WHITE} strokeWidth={1.6} fill="none" opacity={0.8} />
  </>
);

export const Graveyard = () => (
  <>
    <Sky c="#f0d9b0" />
    <circle cx={60} cy={44} r={18} fill="#fff6dc" />
    <path d="M124 140 296 40 324 60 338 140z" fill="#a89c90" />
    <path d="M296 40 324 60 314 140H232z" fill="#91867b" />
    <path d="M262 66V52H282V46H296V62z" fill="#91867b" />
    <path d="M190 118h30M206 106h34M236 92h26M270 84h30M262 112h44" stroke="#786e65" strokeWidth={2} />
    <path d="M0 132Q80 112 170 136T350 126V200H0z" fill={SAND} />
    <path d="M0 164Q110 146 220 166T350 160V200H0z" fill={SAND_DARK} />
    <Ship x={58} y={142} s={0.85} legs />
    <Figure x={166} y={188} s={1.15} head="tail" hair="#d5d5d0" lean={5} />
    <Figure x={214} y={188} s={1.15} head="bun" c="#cdbd9f" stick arm flip />
    <circle cx={194} cy={151} r={5} fill="none" stroke={RUST} strokeWidth={3} />
    <Rivet x={134} y={188} />
  </>
);

export const LastCall = () => (
  <>
    <Sky />
    <Stars n={44} bottom={120} />
    <path d="M0 150 70 128 150 148 240 124 350 146V200H0z" fill="#29324a" />
    <Ground y={166} c="#3a4257" />
    <Ship x={214} y={128} s={1.25} legs lit={false} />
    <path d="M48 166V96" stroke={METAL_DARK} strokeWidth={4} />
    <path d="M36 98a14 14 0 0 1 24 0z" fill={METAL} />
    <Glow x={48} y={106} r={44} />
    <path d="M62 78q8 8 0 18M70 70q14 16 0 34" stroke={LAMP} strokeWidth={2} fill="none" />
    <Figure x={84} y={188} s={1.3} head="tail" hair="#d5d5d0" lean={5} />
    <Rivet x={120} y={188} s={1.15} flip />
  </>
);

export const OldPassenger = () => (
  <>
    <Sky c={DEEP} />
    <Fleet n={46} seed={31} h={90} />
    <path d="M0 40V200H350V40L318 150H32z" fill="#2b313b" />
    <path d="M118 128Q176 44 268 84 300 104 286 134 200 150 118 128z" fill={HULL} />
    <path d="M118 128Q200 140 290 122 292 130 286 134 200 150 118 128z" fill={HULL_DARK} />
    <path d="M178 76Q222 66 258 84 262 104 250 114H172Q164 94 178 76z" fill={INK} />
    <path d="M200 114V104Q212 94 224 104V114z" fill={ROBE} />
    <circle cx={212} cy={93} r={7} fill={SKIN} />
    <path d="M204 95Q202 83 212 84T220 91L212 88z" fill={WHITE} />
    <path d="M224 108 230 101" stroke={ROBE} strokeWidth={4} />
    <Glow x={239} y={90} r={24} c={BLUE} />
    <path d="M230 101 233 97" stroke={METAL} strokeWidth={4} />
    <path d="M233 97 248 78" stroke="#dff4ff" strokeWidth={3.4} strokeLinecap="round" />
    <Figure x={74} y={196} s={1.35} head="tail" hair="#d5d5d0" arm />
    <Rivet x={116} y={196} s={1.2} />
  </>
);

export const InTheFleet = () => (
  <>
    <Sky c="#17203a" />
    <Glow x={150} y={70} r={110} c="#5c78b8" />
    <Fleet n={170} seed={19} h={150} />
    <path d="M60 62 118 54 128 62 118 68zM164 36 236 30 246 38 232 44zM150 98 206 92 214 98 204 104z" fill={HULL} />
    <Ship x={286} y={164} s={0.7} r={-14} burn />
  </>
);

export const KipReturns = () => (
  <>
    <Sky c="#e9b48a" />
    <circle cx={292} cy={84} r={24} fill="#fbe0a8" />
    <path d="M0 144 90 122 190 142 350 118V200H0z" fill="#9b7564" />
    <Ground y={164} c="#7d5c50" />
    <path d="M52 86q-14-12-4-26 10-10 2-26M66 82q12-14 4-28" stroke={METAL_DARK} strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.5} />
    <Ship x={106} y={126} s={1.25} legs broken />
    <Figure x={208} y={188} s={1.3} hair={INK} arm />
    <Figure x={262} y={188} s={1.25} head="tail" hair="#e4e4df" lean={-5} flip />
    <Rivet x={298} y={188} s={1.1} flip />
  </>
);

export const DockQueue = () => (
  <>
    <Sky />
    <Stars n={30} bottom={70} />
    <Ground y={150} c="#3a4257" />
    <path d="M0 150V70H78V150z" fill={METAL_DARK} />
    <path d="M10 150V84H68V150z" fill={LAMP} opacity={0.85} />
    <path d="M104 118H156L168 128 156 138H104zM112 118 122 104H132V118z" fill="#6f98a8" />
    <path d="M190 112Q214 100 238 112V136Q214 146 190 136z" fill={WHITE} />
    <path d="M206 110V138M222 110V138" stroke={METAL} strokeWidth={3} />
    <path d="M262 126H326L314 140H272zM274 126Q294 94 314 126z" fill="#c77a86" />
    <path d="M268 124h0M280 112h0M294 104h0M308 112h0M320 124h0" stroke={LAMP} strokeWidth={7} strokeLinecap="round" />
    <path d="M116 138V150M150 138V150M200 140V150M228 140V150M280 140V150M306 140V150" stroke={METAL_DARK} strokeWidth={4} />
    <path d="M168 128h8M238 124h8M326 130h8" stroke={LAMP} strokeWidth={4} />
    <Figure x={90} y={188} s={1.3} head="tail" hair="#d5d5d0" arm />
    <path d="M108 142l8-9" stroke="#cfd6da" strokeWidth={4} />
    <Rivet x={56} y={188} s={1.1} />
    <Figure x={176} y={184} s={1.05} head="cap" c="#6f98a8" flip />
    <Figure x={232} y={184} s={1.05} c={CLAY} flip />
    <Figure x={288} y={184} s={1.05} head="bun" c="#c77a86" flip />
  </>
);

export const RadioNight = () => (
  <>
    <Sky c="#1d2330" />
    <path d="M206 26H316V108H206z" fill={SPACE} />
    <g transform="translate(206 26) scale(0.314 0.41)">
      <Stars n={26} bottom={200} />
    </g>
    <path d="M206 26H316V108H206zM261 26V108" stroke={METAL_DARK} strokeWidth={5} fill="none" />
    <Ground y={164} c="#2a3242" />
    <path d="M22 150H124V164H22zM22 126H30V172H22z" fill={ROBE} />
    <path d="M30 142H120V151H30z" fill="#8c9aa8" />
    <Figure x={96} y={172} s={1.3} sit head="tail" hair="#d5d5d0" />
    <path d="M176 142H232V148H176zM182 148V178M226 148V178" stroke={METAL_DARK} strokeWidth={3} fill={METAL_DARK} />
    <Glow x={202} y={130} r={42} />
    <path d="M182 120H222V142H182z" fill={RUST} />
    <path d="M187 125H203V137H187z" fill={LAMP} />
    <circle cx={213} cy={131} r={4} fill={INK} />
    <path d="M218 120 230 98" stroke={METAL} strokeWidth={2} />
    <Rivet x={156} y={180} s={1.3} />
    <path d="M120 180h12M124 176h8" stroke={INK} strokeWidth={5} strokeLinecap="round" />
  </>
);
