import type { ReactNode } from 'react';
import { Candle, Glow, Stars, scatter } from './kit';

// Tomb-painting colours: sand, limestone, river blue-green, red ochre.
const SKY = '#f0dfb4';
const SAND = '#dcb878';
const SAND_DARK = '#c69c5b';
const STONE = '#efe5cc';
const STONE_DARK = '#cdbd97';
const NILE = '#4f8f8c';
const REED = '#5f7d45';
const OCHRE = '#b1452b';
const SKIN = '#8a4f2f';
const LINEN = '#f7f0de';
const HAIR = '#2a1f1a';
const WOOD = '#7d5630';
const NIGHT = '#25304a';
const DARK = '#3a2c22';

interface WorkerProps {
  x: number;
  y: number;
  s?: number;
  /** pull = leaning on a rope, carry = arms up with a jar, wave = one arm up. */
  pose?: 'stand' | 'pull' | 'carry' | 'wave' | 'sit';
  staff?: boolean;
  crutch?: boolean;
  grey?: boolean;
  flip?: boolean;
  skin?: string;
}

/** A man in a white kilt, 40 units tall like `Person`. */
function Worker({ x, y, s = 1, pose = 'stand', staff, crutch, grey, flip, skin = SKIN }: WorkerProps) {
  const limb = { stroke: skin, strokeWidth: 3.4, strokeLinecap: 'round' as const, fill: 'none' };
  const head = (
    <>
      <circle cy={-35} r={4.6} fill={skin} />
      <path d="M-5.5-33Q-6-41 0-41T5-36L1-37-2-31z" fill={grey ? '#d8d2c4' : HAIR} />
    </>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {pose === 'sit' ? (
        <g transform="translate(0 13)">
          {head}
          <path d="M-5-29H5L4-15H-5z" fill={skin} />
          <path d="M-6-17H5L14-20V-13H-6z" fill={LINEN} />
          <path d="M3-26 12-21" {...limb} />
        </g>
      ) : (
        <>
          <path d={pose === 'pull' ? 'M-3-13-9 0M2-13 5 0' : 'M-3-13-3 0M3-13 3 0'} {...limb} />
          <g transform={pose === 'pull' ? 'rotate(18 0 -13)' : undefined}>
            {head}
            <path d="M-6-29H6L4-15H-4z" fill={skin} />
            <path d="M-5-19H5L8-7H-7z" fill={LINEN} />
            {pose === 'pull' && <path d="M4-27 12-23M-4-26 7-20" {...limb} />}
            {pose === 'stand' && <path d="M-6-27-8-15M6-27 9-16" {...limb} />}
            {pose === 'wave' && <path d="M-6-27-8-15M5-27 13-39" {...limb} />}
            {pose === 'carry' && (
              <>
                <path d="M-6-27-8-42M6-27 8-42" {...limb} />
                <path d="M-6-42Q-9-53-3-55H3Q9-53 6-42z" fill={OCHRE} />
              </>
            )}
          </g>
          {staff && <path d="M10-34V0" stroke={WOOD} strokeWidth={2} />}
          {crutch && <path d="M11-24V0M7-24h8" stroke={WOOD} strokeWidth={2.2} />}
        </>
      )}
    </g>
  );
}

const Sky = ({ c = SKY }: { c?: string }) => <rect width={350} height={200} fill={c} />;
const Sun = ({ x, y, r = 14, c = '#e39a45' }: { x: number; y: number; r?: number; c?: string }) => <circle cx={x} cy={y} r={r} fill={c} />;
const Sand = ({ y = 150, c = SAND, d = SAND_DARK }: { y?: number; c?: string; d?: string }) => (
  <>
    <path d={`M0 ${y}Q80 ${y - 8} 180 ${y}T350 ${y - 3}V200H0z`} fill={c} />
    <path d={`M0 ${y + 28}Q110 ${y + 18} 210 ${y + 28}T350 ${y + 24}V200H0z`} fill={d} />
  </>
);

/** `built` 0..1: how much of the pyramid stands. */
function Pyramid({ x, y, w, built = 1, c = STONE, d = STONE_DARK }: { x: number; y: number; w: number; built?: number; c?: string; d?: string }) {
  const h = w * 0.64 * built;
  const top = (w / 2) * (1 - built);
  const rows = Math.max(2, Math.round(9 * built));
  return (
    <g>
      <path d={`M${x - w / 2} ${y}L${x - top} ${y - h}H${x + top}L${x + w / 2} ${y}z`} fill={c} />
      <path d={`M${x + w * 0.12} ${y}L${x + top * 0.24} ${y - h}H${x + top}L${x + w / 2} ${y}z`} fill={d} />
      {built < 1 && (
        <path
          d={Array.from({ length: rows - 1 }, (_, i) => {
            const t = (i + 1) / rows;
            const half = w / 2 - (w / 2 - top) * t;
            return `M${(x - half).toFixed(1)} ${(y - h * t).toFixed(1)}h${(half * 2).toFixed(1)}`;
          }).join('')}
          stroke="#b7a67f"
          strokeWidth={1}
        />
      )}
    </g>
  );
}

const Palm = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0Q5-26 1-52" stroke={WOOD} strokeWidth={4.5} fill="none" />
    <path d="M1-52Q-14-64-25-48M1-52Q-10-72-22-66M1-52Q4-72 16-72M1-52Q16-66 27-52M1-52Q14-54 20-38M1-52Q-10-52-15-36" stroke={REED} strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);

const Reeds = ({ x, y }: { x: number; y: number }) => (
  <path d={`M${x} ${y}l-3-24M${x + 6} ${y}v-30M${x + 12} ${y}l4-22M${x + 18} ${y}l2-28`} stroke={REED} strokeWidth={2.4} strokeLinecap="round" />
);

const River = ({ y, h = 200 - y }: { y: number; h?: number }) => (
  <>
    <rect y={y} width={350} height={h} fill={NILE} />
    <path d={`M20 ${y + 12}h40M120 ${y + 20}h54M240 ${y + 10}h46M70 ${y + 32}h38M270 ${y + 34}h50`} stroke="#7fb3ab" strokeWidth={2} strokeLinecap="round" />
  </>
);

const Block = ({ x, y, w = 40, h = 24 }: { x: number; y: number; w?: number; h?: number }) => (
  <g>
    <rect x={x} y={y - h} width={w} height={h} fill={STONE} />
    <path d={`M${x} ${y - h}h${w}l5-6h${-w}z`} fill="#fbf5e4" />
    <path d={`M${x + w} ${y}v${-h}l5-6v${h}z`} fill={STONE_DARK} />
  </g>
);

const Jar = ({ x, y, s = 1, c = OCHRE }: { x: number; y: number; s?: number; c?: string }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M-3 0Q-10-10-7-19Q-6-23-4-24V-28H4V-24Q6-23 7-19Q10-10 3 0z" fill={c} />
);

const Loaf = ({ x, y }: { x: number; y: number }) => <path d={`M${x - 7} ${y}l5-13q2-3 4 0l5 13z`} fill="#c98f4a" />;

/** A sailing barge; the hull is about 120 units long. */
function Barge({ x, y, s = 1, sail = true, children }: { x: number; y: number; s?: number; sail?: boolean; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {sail && (
        <>
          <path d="M-8 0V-88" stroke={WOOD} strokeWidth={3} />
          <path d="M-36-84H22L16-34H-30z" fill={LINEN} />
          <path d="M-34-68H20M-32-52H18" stroke="#d9ccab" strokeWidth={1.5} />
        </>
      )}
      {children}
      <path d="M-70-14Q-58 2-46 0H50Q62 0 74-18L62 12Q56 16 46 16H-44Q-56 16-62 8z" fill={WOOD} />
      <path d="M-60 5H64" stroke="#5e3f22" strokeWidth={2} />
    </g>
  );
}

export function Levy() {
  return (
    <>
      <Sky />
      <Sun x={282} y={40} />
      <path d="M0 104Q60 96 130 102T350 98V130H0z" fill="#c9b06c" />
      <River y={112} />
      <Barge x={226} y={132} s={1.05}>
        {[14, 30, 46].map((x) => (
          <Worker key={x} x={x} y={2} s={0.8} />
        ))}
      </Barge>
      <path d="M0 146Q90 138 150 162T190 200H0z" fill={SAND} />
      <Palm x={26} y={152} s={1.2} />
      <Worker x={84} y={178} s={1.15} />
      <Worker x={118} y={184} s={1.05} pose="wave" />
      <Reeds x={168} y={196} />
    </>
  );
}

export function Bakery() {
  return (
    <>
      <Sky />
      <Pyramid x={262} y={112} w={170} built={0.22} />
      <Sand y={110} />
      <path d="M14 84h96v62H14zM10 78h104v8H10z" fill="#b98d57" />
      <path d="M48 146v-34h28v34z" fill={DARK} />
      <path d="M128 156q0-30 26-30t26 30z" fill="#a5663c" />
      <path d="M144 156q0-14 10-14t10 14z" fill="#f0a63c" />
      <path d="M152 122q-8-14 2-24t0-26" stroke="#b9ab90" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
      <Worker x={104} y={178} s={1.1} />
      <path d="M190 172h64v5h-64zM196 177v14M248 177v14" fill={WOOD} stroke={WOOD} strokeWidth={4} />
      {[200, 216, 232, 246].map((x) => (
        <Loaf key={x} x={x} y={172} />
      ))}
      <Worker x={280} y={186} s={1.1} pose="carry" />
      <Block x={308} y={166} w={34} />
    </>
  );
}

export function Sledge() {
  return (
    <>
      <Sky />
      <Sun x={54} y={40} />
      <Pyramid x={236} y={130} w={214} built={0.5} />
      <Sand y={128} />
      <path d="M118 172H342" stroke="#a57f45" strokeWidth={9} strokeLinecap="round" />
      <path d="M94 150 300 146" stroke={DARK} strokeWidth={2} />
      <Block x={36} y={164} w={54} h={34} />
      <path d="M26 164h74q8 0 10-8v14H26z" fill={WOOD} />
      <path d="M118 158q8 4 10 12" stroke="#7fb3ab" strokeWidth={3} fill="none" />
      <g transform="rotate(100 116 152)">
        <Jar x={116} y={160} s={0.8} />
      </g>
      {[158, 192, 226, 260, 294].map((x) => (
        <Worker key={x} x={x} y={172} s={1.05} pose="pull" />
      ))}
    </>
  );
}

export function Accident() {
  return (
    <>
      <Sky c="#ead0a0" />
      <Pyramid x={300} y={150} w={260} built={0.62} />
      <Sand y={150} />
      <path d="M0 184 350 74V104L0 200z" fill="#b58a50" />
      <g transform="rotate(-17 150 140)">
        <Block x={124} y={142} w={58} h={36} />
        <path d="M112 142h80v7h-80z" fill={WOOD} />
        <path d="M194 124h56" stroke={DARK} strokeWidth={2.4} />
        <path d="M194 132h18l5 6M200 132l14-5" stroke={DARK} strokeWidth={1.6} fill="none" />
      </g>
      <path d="M88 148l-16 6M94 128l-18-2M102 166l-14 14" stroke={OCHRE} strokeWidth={3} strokeLinecap="round" />
      {[256, 284, 312].map((x) => (
        <Worker key={x} x={x} y={105 - (x - 256) * 0.32} s={0.95} pose="pull" />
      ))}
      <Worker x={52} y={184} s={1} pose="wave" />
    </>
  );
}

export function Graffiti() {
  return (
    <>
      <rect width={350} height={200} fill="#4b3a2b" />
      <path d="M40 24H310L330 176H20z" fill="#a88f68" />
      <path d="M40 24H310L314 54H36zM32 86H318L322 116H28zM26 146H326L330 176H20z" fill="#99805a" />
      <path d="M36 54H314M32 86H318M28 116H322M24 146H326M120 24 118 54M220 54 222 86M96 86 94 116M250 116 253 146M160 146 160 176" stroke="#6d5739" strokeWidth={1.6} />
      <Glow x={112} y={128} r={76} />
      <ellipse cx={208} cy={76} rx={36} ry={15} fill="none" stroke={OCHRE} strokeWidth={3} />
      <path d="M244 62v28" stroke={OCHRE} strokeWidth={3} />
      <path d="M184 76h8M198 68v14M206 80q5-14 10 0M224 70l8 10M232 70l-8 10M178 106h20M206 100v12M216 106q6-10 12 0M238 102h8v8h-8z" stroke={OCHRE} strokeWidth={2.6} fill="none" strokeLinecap="round" />
      <Worker x={152} y={176} s={1.7} pose="wave" />
      <path d="M100 176h22l-3-14h-16z" fill={OCHRE} />
      <Candle x={66} y={176} h={12} />
    </>
  );
}

export function Beer() {
  return (
    <>
      <Sky />
      <Sand y={104} />
      <path d="M210 44h122v84H210zM204 36h134v10H204z" fill="#b98d57" />
      <path d="M252 128V74h40v54z" fill={DARK} />
      <Worker x={272} y={136} s={1.1} staff />
      {[196, 214, 232].map((x) => (
        <Jar key={x} x={x} y={150} />
      ))}
      <path d="M316 150h-14v-20h14z" fill="none" stroke="#a5814f" strokeWidth={2} strokeDasharray="4 3" />
      {[34, 74, 114, 154].map((x, i) => (
        <Worker key={x} x={x} y={150 + (i % 2) * 6} s={1.05} />
      ))}
      {[54, 96, 136].map((x) => (
        <Worker key={x} x={x} y={186} s={1.15} />
      ))}
      <Loaf x={186} y={184} />
      <Loaf x={204} y={186} />
    </>
  );
}

export function Crack() {
  return (
    <>
      <rect width={350} height={200} fill="#6d5a55" />
      <path d="M0 0H350V58H0z" fill="#8a726b" />
      <path d="M70 0V58M140 0V58M210 0V58M280 0V58" stroke="#5b4843" strokeWidth={3} />
      <path d="M0 58H350V64H0z" fill="#4c3b37" />
      <path d="M160 2 168 14 162 26 174 38 170 48 178 57" stroke="#241816" strokeWidth={2} fill="none" />
      <rect y={160} width={350} height={40} fill="#55443f" />
      <path d="M0 98H350M0 130H350M60 64V98M190 64V98M300 64V98M120 98V130M250 98V130M40 130V160M180 130V160" stroke="#5f4d48" strokeWidth={1.6} />
      <Glow x={148} y={96} r={66} />
      <Worker x={132} y={180} s={1.7} pose="wave" />
      <path d="M150 112l8 0-1-6h-6z" fill={OCHRE} />
      <path d="M154 106q4-7 0-12-5 6 0 12z" fill="#f0a63c" />
      <path d="M232 178h84v-34h-84z" fill="#4a3733" />
      <path d="M232 144h84l6-7h-84z" fill="#7a6058" />
    </>
  );
}

export function BargeRun() {
  return (
    <>
      <Sky />
      <Sun x={300} y={34} />
      <path d="M0 88Q80 74 170 86T350 80V110H0z" fill="#d9bd80" />
      <Pyramid x={66} y={88} w={84} built={0.9} />
      <River y={100} />
      <Barge x={196} y={146} s={1.5}>
        <Block x={-44} y={0} w={22} h={14} />
        <Block x={-16} y={0} w={22} h={14} />
        <Block x={12} y={0} w={22} h={14} />
        <Worker x={52} y={0} s={0.72} staff />
      </Barge>
      <path d="M0 176Q50 168 88 186L96 200H0z" fill={SAND} />
      <Worker x={34} y={188} s={0.9} pose="sit" />
      <Reeds x={318} y={198} />
    </>
  );
}

export function Funeral() {
  return (
    <>
      <Sky c={NIGHT} />
      <Stars />
      <Pyramid x={206} y={132} w={186} c="#c9c6c0" d="#8e8f98" />
      <Sand y={130} c="#7a6a56" d="#64563f" />
      <path d="M96 156H300L286 186H112z" fill="#2c2520" />
      <path d="M118 168Q200 184 282 162L272 178Q200 190 128 180z" fill="#a87a45" />
      <path d="M150 170v-10h40v12" fill="#c4975b" />
      <Worker x={40} y={186} s={1.15} skin="#5d3a28" />
      <Worker x={72} y={186} s={1.15} flip skin="#4a3026" />
      <circle cx={57} cy={166} r={4} fill="#ecc24f" />
      <Glow x={57} y={166} r={16} />
    </>
  );
}

export function NewSite() {
  return (
    <>
      <Sky c="#efcf9a" />
      <Sun x={60} y={62} r={18} />
      <Pyramid x={252} y={128} w={170} />
      <Sand y={126} />
      <path d="M0 184Q90 150 166 160T350 144" stroke="#b08a4e" strokeWidth={9} fill="none" />
      {[44, 74, 104].map((x, i) => (
        <Worker key={x} x={x} y={172 - i * 5} s={0.9} flip staff={i === 0} />
      ))}
      <Worker x={204} y={186} s={1.35} />
      <path d="M262 184h50v6h-50z" fill={WOOD} />
      <path d="M272 184q8-14 16 0M282 184q8-14 16 0" stroke={DARK} strokeWidth={3} fill="none" />
    </>
  );
}

export function GoldRoom() {
  return (
    <>
      <rect width={350} height={200} fill="#5b4632" />
      <rect y={152} width={350} height={48} fill="#453424" />
      <rect x={34} y={42} width={56} height={44} fill={NIGHT} />
      <circle cx={70} cy={58} r={7} fill="#efe4c4" />
      <path d="M250 60h58v92h-58z" fill="#7d5630" />
      <path d="M250 92h58M250 116h58" stroke="#4f361d" strokeWidth={5} />
      <Glow x={152} y={136} r={54} />
      <Worker x={150} y={178} s={1.7} pose="sit" grey />
      <path d="M192 178h30l-4-18q-11-8-22 0z" fill="#a5814f" />
      <path d="M198 160q9-9 18 0z" fill="#ecc24f" />
      <circle cx={230} cy={175} r={4} fill="#ecc24f" />
    </>
  );
}

export function Overseer() {
  return (
    <>
      <Sky />
      <Sun x={40} y={38} />
      <Pyramid x={230} y={122} w={180} built={0.16} />
      <Sand y={120} />
      <Worker x={138} y={184} s={1.7} staff grey />
      <Worker x={204} y={184} s={1.25} flip />
      <path d="M160 152h14v9h-14z" fill={LINEN} />
      <Block x={256} y={170} w={52} h={30} />
      {[60, 84].map((x) => (
        <Worker key={x} x={x} y={150} s={0.8} pose="pull" />
      ))}
      <path d="M96 138h26" stroke={DARK} strokeWidth={1.6} />
    </>
  );
}

export function NameFound() {
  return (
    <>
      <rect width={350} height={200} fill="#3b2d22" />
      <path d="M58 20H300L322 172H34z" fill="#8f7853" />
      <path d="M54 56H304M48 96H310M42 134H316M150 20V56M230 56V96M120 96V134M260 134V172" stroke="#5f4b31" strokeWidth={1.6} />
      <Glow x={206} y={88} r={84} />
      <ellipse cx={206} cy={76} rx={42} ry={17} fill="none" stroke="#c6482a" strokeWidth={3.4} />
      <path d="M248 60v32" stroke="#c6482a" strokeWidth={3.4} />
      <path d="M178 76h10M194 67v17M204 80q6-16 12 0M224 69l9 12M233 69l-9 12M172 112h24M206 104v15M218 112q7-12 14 0" stroke="#c6482a" strokeWidth={3} fill="none" strokeLinecap="round" />
      <g fill="#221a16">
        <circle cx={94} cy={106} r={9} />
        <path d="M83 100h22v-14H86z" />
        <path d="M79 99h30v3H79zM80 118h28l10 62H70z" />
        <path d="M104 124 136 108" stroke="#221a16" strokeWidth={8} strokeLinecap="round" />
      </g>
      <Candle x={138} y={112} h={12} />
    </>
  );
}

export function SmallTomb() {
  return (
    <>
      <Sky c="#f0cd95" />
      <Pyramid x={216} y={140} w={200} />
      <Sand y={136} />
      <path d="M52 174V134q22-20 44 0v40z" fill="#b98d57" />
      <path d="M66 174v-24h16v24z" fill={DARK} />
      <path d="M58 138h32M60 144h28" stroke="#7d5630" strokeWidth={1.6} />
      <Worker x={124} y={184} s={1.25} grey pose="sit" />
      <Worker x={164} y={184} s={1.2} crutch grey flip />
      <Worker x={196} y={186} s={1.15} />
      <Jar x={144} y={188} s={0.7} />
    </>
  );
}

export function RiverField() {
  const r = scatter(60, 5);
  return (
    <>
      <Sky />
      <Sun x={286} y={42} />
      <Pyramid x={80} y={96} w={34} />
      <path d="M0 98Q80 90 180 96T350 92V120H0z" fill="#d9bd80" />
      <River y={108} h={34} />
      <path d="M0 138Q100 130 200 140T350 134V200H0z" fill="#8a9a4c" />
      <path d={Array.from({ length: 30 }, (_, i) => `M${(r[i * 2] * 170).toFixed()} ${(158 + r[i * 2 + 1] * 38).toFixed()}v-10`).join('')} stroke="#d9b84f" strokeWidth={2.4} strokeLinecap="round" />
      <path d="M190 200Q240 138 350 150V200z" fill={SAND} />
      <Worker x={272} y={164} s={1.3} grey flip pose="wave" />
      <Worker x={302} y={166} s={0.85} flip />
      <Palm x={334} y={164} s={1.1} />
    </>
  );
}
