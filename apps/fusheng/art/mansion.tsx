import type { ReactNode } from 'react';
import { Candle, Glow, Person, Sheet, Stars, scatter } from './kit';

// Rouge, celadon and lacquer.
const PAPER = '#f1e3d3';
const ROUGE = '#c4626a';
const RED = '#a5342f';
const CELADON = '#8fb3a0';
const CELADON_DARK = '#4f7768';
const LACQUER = '#6b3029';
const TILE = '#3a4147';
const NIGHT = '#2b2f47';
const GOLD = '#dcae4e';
const DARK = '#2a2024';
const STONE = '#b9b4a6';
const MAID = '#5f9187';
const PLUM = '#7a4a68';
const WOOD = '#8a5a3c';

const Sky = ({ c = PAPER }: { c?: string }) => <rect width={350} height={200} fill={c} />;
const Ground = ({ y = 156, c = '#c9b796' }: { y?: number; c?: string }) => <path d={`M0 ${y}Q170 ${y - 7} 350 ${y}V200H0z`} fill={c} />;

const Eaves = ({ x, y, w, c = TILE }: { x: number; y: number; w: number; c?: string }) => (
  <path d={`M${x - 12} ${y}Q${x + w * 0.12} ${y - 4} ${x + w * 0.2} ${y - 22}H${x + w * 0.8}Q${x + w * 0.88} ${y - 4} ${x + w + 12} ${y}z`} fill={c} />
);
function Pavilion({ x, y, w = 90, lit }: { x: number; y: number; w?: number; lit?: boolean }) {
  return (
    <g>
      <rect x={x + 6} y={y - 44} width={w - 12} height={44} fill={lit ? '#f3cf7c' : '#e6d5bb'} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={x + 4 + (i * (w - 14)) / 3} y={y - 44} width={6} height={44} fill={RED} />
      ))}
      <Eaves x={x} y={y - 42} w={w} />
    </g>
  );
}
const Lantern = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Glow x={0} y={0} r={26} />
    <path d="M0-20v10M0 10v9" stroke={GOLD} strokeWidth={1.6} />
    <ellipse rx={10} ry={11} fill="#d8453a" />
    <path d="M-6-10H6M-6 10H6" stroke={GOLD} strokeWidth={3} />
  </g>
);
function Room({ wall = '#e4cfb6', floor = '#9d7354', window: win, children }: { wall?: string; floor?: string; window?: string; children?: ReactNode }) {
  return (
    <>
      <rect width={350} height={200} fill={wall} />
      <rect y={150} width={350} height={50} fill={floor} />
      {win && (
        <g>
          <circle cx={278} cy={74} r={36} fill={win} stroke={LACQUER} strokeWidth={5} />
          <path d="M260 44v60M278 38v72M296 44v60M246 60h64M244 78h68M248 94h60" stroke={LACQUER} strokeWidth={1.8} />
        </g>
      )}
      {children}
    </>
  );
}
const Rock = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M-24 0Q-30-22-16-30-20-46-4-50 6-60 14-44 28-38 20-22 30-10 24 0z" fill="#9aa29a" />;
const Bamboo = ({ x, y }: { x: number; y: number }) => (
  <g stroke={CELADON_DARK} fill="none" strokeLinecap="round">
    <path d={`M${x} ${y}V${y - 96}M${x + 12} ${y}V${y - 112}M${x + 24} ${y}V${y - 88}`} strokeWidth={4} />
    <path d={`M${x} ${y - 70}l-14 8M${x + 12} ${y - 86}l14 7M${x + 24} ${y - 60}l13 8M${x + 12} ${y - 54}l-13 7M${x} ${y - 90}l12-8`} strokeWidth={3} />
  </g>
);
const Chest = ({ x, y, open }: { x: number; y: number; open?: boolean }) => (
  <g>
    {open && <path d={`M${x} ${y - 26}l-5-24h54l-5 24z`} fill="#7d3a30" />}
    <rect x={x} y={y - 26} width={44} height={26} fill={LACQUER} />
    <path d={`M${x + 18} ${y - 26}h8v9h-8z`} fill={GOLD} />
    {open && <path d={`M${x + 4} ${y - 26}q8-10 18-4t18 4z`} fill={ROUGE} />}
  </g>
);
const Lion = ({ x, y, flip }: { x: number; y: number; flip?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`} fill={STONE}>
    <rect x={-20} y={-16} width={40} height={16} fill="#8f8b80" />
    <path d="M-15-16V-38Q-14-48 0-48L14-16z" />
    <circle cx={4} cy={-52} r={13} />
    <path d="M8-52h9v7H8z" fill="#8f8b80" />
    <circle cx={8} cy={-56} r={1.8} fill={DARK} />
  </g>
);

export function RollCall() {
  return (
    <>
      <Sky c="#4a5068" />
      <Pavilion x={96} y={140} w={158} lit />
      <path d="M96 98Q130 122 146 98M204 98q16 24 50 0" fill="#f2efe8" />
      <Ground y={140} c="#6d6a68" />
      <path d="M140 146h70v7h-70z" fill={LACQUER} />
      <Person x={175} y={146} s={1.35} c={RED} hat="bun" />
      <Candle x={148} y={146} h={9} />
      <Candle x={202} y={146} h={9} />
      {[34, 66, 98].map((x) => (
        <Person key={x} x={x} y={190} s={1.15} c="#efece4" hat="bun" />
      ))}
      {[252, 316].map((x) => (
        <Person key={x} x={x} y={190} s={1.15} c="#efece4" hat="bun" />
      ))}
      <path d="M272 190h24" stroke="#efece4" strokeWidth={2} strokeDasharray="4 4" />
    </>
  );
}

export function LanternNight() {
  return (
    <>
      <Sky c={NIGHT} />
      <Stars n={22} bottom={50} />
      <Pavilion x={118} y={136} w={124} lit />
      <Ground y={136} c="#3c4159" />
      <path d="M0 150Q120 140 200 156T350 152V176H0z" fill="#4a5f7e" />
      <path d="M150 154v14M180 158v12M212 158v10" stroke="#f3cf7c" strokeWidth={6} opacity={0.6} />
      <path d="M44 136V66M44 90 22 70M44 82l24-20M306 136V62M306 88l22-20M306 80l-22-18" stroke={WOOD} strokeWidth={4} />
      {[[22, 68], [68, 60], [44, 62], [328, 66], [284, 60], [306, 58]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r={9} fill={ROUGE} />
      ))}
      <Lantern x={92} y={96} s={1.1} />
      <Lantern x={266} y={98} s={1.1} />
      <Person x={86} y={192} s={1.35} c={MAID} hat="bun" />
      <Lantern x={112} y={164} s={0.9} />
    </>
  );
}

export function Well() {
  return (
    <>
      <Sky c="#dfe3cf" />
      <path d="M0 70H350V150H0z" fill="#efe7d6" />
      <path d="M0 64H350v9H0z" fill={TILE} />
      <path d="M240 150V70a34 34 0 0 1 68 0v80z" fill="#a9c2a6" />
      <Ground y={150} />
      <path d="M62 156V60M62 96 34 64M62 84l32-30" stroke={WOOD} strokeWidth={6} />
      <path d="M8 62Q10 26 48 32 74 8 104 34 130 44 112 66 80 78 58 66 26 80 8 62z" fill={CELADON_DARK} />
      <path d="M140 184v-24h76v24z" fill={STONE} />
      <ellipse cx={178} cy={160} rx={38} ry={10} fill="#8f8b80" />
      <ellipse cx={178} cy={160} rx={26} ry={6} fill={DARK} />
      <Person x={262} y={190} s={1.4} c={MAID} hat="bun" />
    </>
  );
}

export function Granny() {
  return (
    <>
      <Sky c="#e9ddc0" />
      <Pavilion x={222} y={128} w={104} />
      <Ground y={128} c="#b7bd8c" />
      <Rock x={60} y={152} s={1.5} />
      <Bamboo x={112} y={146} />
      <path d="M200 200Q170 168 222 156T330 132" stroke="#e8d9b4" strokeWidth={16} fill="none" />
      <Person x={176} y={190} s={1.5} c="#77684a" hat="bun" stick />
      {[[164, 125, ROUGE], [176, 119, GOLD], [188, 125, RED]].map(([x, y, c]) => (
        <circle key={x as number} cx={x as number} cy={y as number} r={5} fill={c as string} />
      ))}
      <Person x={262} y={188} s={1.3} c={MAID} hat="bun" />
    </>
  );
}

export function GardenLease() {
  return (
    <>
      <Sky c="#e4e8d0" />
      <Pavilion x={18} y={118} w={96} />
      <Ground y={118} c="#a9bd86" />
      <Bamboo x={300} y={140} />
      <Bamboo x={262} y={134} />
      {[136, 156].map((y) => (
        <path key={y} d={`M130 ${y}h110`} stroke={CELADON_DARK} strokeWidth={6} strokeDasharray="4 9" strokeLinecap="round" />
      ))}
      {[142, 168, 194, 220].map((x, i) => (
        <circle key={x} cx={x} cy={131 + (i % 2) * 20} r={5} fill={i % 2 ? GOLD : ROUGE} />
      ))}
      <Person x={78} y={190} s={1.5} c={RED} hat="bun" />
      <Sheet x={96} y={144} w={24} h={18} r={6} />
      <Person x={176} y={192} s={1.35} c="#77684a" hat="straw" />
      <Person x={218} y={192} s={1.3} c={MAID} hat="bun" />
    </>
  );
}

export function RoseBottle() {
  return (
    <Room window="#dfe9dc">
      <path d="M36 146h168v8H36zM48 154h8v36h-8zM184 154h8v36h-8z" fill={LACQUER} />
      <path d="M108 146V112q0-8 8-10V92h16v10q8 2 8 10v34z" fill="#e58f98" />
      <path d="M108 128h32v18h-32z" fill="#c8505f" />
      <path d="M114 84h20v9h-20z" fill={GOLD} />
      <path d="M154 146q-8-14 0-20h20q8 6 0 20z" fill={CELADON} />
      <path d="M60 146v-16h26v16zM60 134h26" fill="#efe2c8" stroke={WOOD} strokeWidth={1.4} />
      <Person x={244} y={190} s={1.5} c={PLUM} hat="bun" />
      <Person x={300} y={192} s={1.4} c={MAID} hat="bun" flip />
    </Room>
  );
}

export function SearchNight() {
  return (
    <Room wall="#5a4450" floor="#3f3038" window={NIGHT}>
      <Lantern x={176} y={66} s={1.3} />
      <Chest x={40} y={178} open />
      <Chest x={104} y={184} />
      <Chest x={226} y={184} />
      <path d="M94 176q10-14 22-4M30 184q-14 2-12 10" stroke={ROUGE} strokeWidth={6} fill="none" strokeLinecap="round" />
      <Sheet x={78} y={184} w={18} h={11} r={12} />
      <Person x={22} y={186} s={1.5} c="#3b3440" hat="bun" />
      <Person x={176} y={190} s={1.6} c="#3b3440" hat="bun" arm />
      <Person x={290} y={190} s={1.35} c={ROUGE} hat="bun" />
      <Person x={322} y={190} s={1.3} c={MAID} hat="bun" />
    </Room>
  );
}

export function SickBed() {
  return (
    <Room wall="#a3937d" floor="#6d5a49">
      <path d="M34 34h52v44H34z" fill="#cfd4cf" />
      <path d="M60 34v44M34 56h52" stroke={WOOD} strokeWidth={3} />
      <path d="M270 20l22 26-8 18 20 24" stroke="#7f705d" strokeWidth={3} fill="none" />
      <path d="M112 164h190v10H112zM118 174h8v18h-8zM288 174h8v18h-8z" fill={WOOD} />
      <path d="M160 164q-6-26 40-26h84q14 4 14 26z" fill={ROUGE} />
      <path d="M118 164v-12h38v12z" fill="#efe2c8" />
      <circle cx={146} cy={144} r={9} fill="#ecc7ab" />
      <path d="M136 148q-8-16 10-17 12 1 9 12-8-8-19 5z" fill={DARK} />
      <Person x={82} y={192} s={1.45} c={MAID} hat="bun" />
      <path d="M40 170h34v5H40zM46 175v18M68 175v18" stroke={WOOD} strokeWidth={3} fill={WOOD} />
      <path d="M48 170q-4-14 9-14t9 14zM66 162l8-4" fill={CELADON} stroke={CELADON} strokeWidth={2.4} />
    </Room>
  );
}

export function Raid() {
  return (
    <>
      <Sky c="#c9b3a4" />
      <path d="M0 40H350V150H0z" fill="#d9c7b2" />
      <path d="M0 32H350v10H0z" fill={TILE} />
      <path d="M118 150V62h114v88z" fill={RED} />
      <path d="M175 62v88" stroke={DARK} strokeWidth={3} />
      <path d="M134 74 216 136M216 74 134 136" stroke="#f3ead6" strokeWidth={13} />
      <path d="M170 98h10v14h-10z" fill={RED} />
      <Ground y={150} />
      <Chest x={30} y={186} open />
      <Chest x={278} y={188} open />
      <path d="M82 190q14-12 28 0M250 194q10-14 22-4" stroke={PLUM} strokeWidth={6} fill="none" strokeLinecap="round" />
      {[104, 146, 206, 248].map((x) => (
        <g key={x}>
          <Person x={x} y={180} s={1.4} c="#33405a" hat="official" />
          <path d={`M${x + 13} 178V118`} stroke={DARK} strokeWidth={2.4} />
        </g>
      ))}
    </>
  );
}

export function BackDoor() {
  return (
    <>
      <Sky c="#535a72" />
      <path d="M0 58H196V160H0z" fill="#8d8792" />
      <path d="M0 50H204v10H0z" fill={TILE} />
      <path d="M92 160V88h52v72z" fill="#e7b765" />
      <path d="M92 88 72 96v72l20-8z" fill={LACQUER} />
      <Ground y={158} c="#6a6660" />
      <path d="M212 160V112Q248 88 286 112V160z" fill="#77684a" />
      <path d="M206 158h92v7h-92z" fill={WOOD} />
      <circle cx={232} cy={172} r={17} fill="none" stroke={DARK} strokeWidth={4} />
      <path d="M232 155v34M215 172h34M298 162h34" stroke={DARK} strokeWidth={2.4} />
      <path d="M312 190l3-26q-6-16 8-18h14l6-18 8 2v60h-6v-22h-20l-3 22z" fill="#3e3432" />
      <Person x={152} y={190} s={1.35} c={PLUM} hat="bun" />
      <Person x={180} y={190} s={0.85} c={ROUGE} hat="bun" />
      <Person x={118} y={190} s={1.3} c={MAID} hat="bun" />
    </>
  );
}

export function MelonField() {
  return (
    <>
      <Sky c="#f3e2b4" />
      <circle cx={60} cy={42} r={16} fill="#eaa24e" />
      <path d="M0 112Q90 92 180 108T350 100V200H0z" fill="#a9bd72" />
      <path d="M232 116V84h74v32z" fill="#dcc393" />
      <path d="M220 88 246 60h48l26 28z" fill="#b08a4e" />
      <path d="M260 116V94h14v22z" fill={WOOD} />
      <path d="M0 150Q170 134 350 148V200H0z" fill="#8aa258" />
      <path d="M20 184q40-22 80-4t90-6 80 8 70-10" stroke={CELADON_DARK} strokeWidth={3} fill="none" />
      {[[40, 182], [104, 188], [212, 186], [300, 184]].map(([x, y]) => (
        <g key={x}>
          <ellipse cx={x} cy={y} rx={14} ry={10} fill="#4f8a4b" />
          <path d={`M${x - 6} ${y - 8}q-3 8 0 16M${x + 5} ${y - 8}q3 8 0 16`} stroke="#2f5f3a" strokeWidth={2} fill="none" />
        </g>
      ))}
      <Person x={148} y={184} s={1.45} c={MAID} hat="straw" />
      <Person x={256} y={176} s={1.05} c={ROUGE} hat="bun" pole />
      <Person x={78} y={168} s={1.1} c="#77684a" hat="bun" stick />
    </>
  );
}

export function OwnShop() {
  return (
    <>
      <Sky c="#e8dcc4" />
      <path d="M46 44H304V164H46z" fill="#d9c2a0" />
      <Eaves x={46} y={46} w={258} />
      <path d="M66 72H284V164H66z" fill="#5b3a30" />
      <path d="M144 50h62v20h-62z" fill={LACQUER} stroke={GOLD} strokeWidth={2} />
      <path d="M175 54v13M175 58l-7-3M175 58l7-3M175 63l-7-3M175 63l7-3" stroke={GOLD} strokeWidth={2} />
      {[82, 122, 214, 252].map((x, i) => (
        <g key={x}>
          <rect x={x} y={84} width={24} height={40} fill={[ROUGE, CELADON, GOLD, '#8ea6c4'][i]} />
          <circle cx={x + 12} cy={100} r={5} fill="#fbf3e2" />
          <path d={`M${x + 12} 105v12`} stroke="#fbf3e2" strokeWidth={2} />
        </g>
      ))}
      <path d="M72 140h206v24H72z" fill={WOOD} />
      <Person x={175} y={140} s={1.5} c={MAID} hat="bun" />
      <path d="M72 140h206v7H72z" fill="#a8734c" />
      <Ground y={164} />
      <Person x={104} y={194} s={1.2} c={PLUM} hat="bun" />
      <Person x={252} y={194} s={1.2} c="#77684a" hat="bun" />
    </>
  );
}

export function CandleEnd() {
  return (
    <Room wall="#54465a" floor="#3b3040" window={NIGHT}>
      <Glow x={160} y={128} r={100} />
      <path d="M118 148h84v7h-84zM126 155h6v30h-6zM188 155h6v30h-6z" fill={WOOD} />
      <Candle x={160} y={148} h={9} />
      <Person x={84} y={188} s={1.5} c={MAID} hat="bun" sit />
      <Person x={236} y={188} s={1.5} c={ROUGE} hat="bun" sit flip />
      <Person x={130} y={196} s={1.15} c={GOLD} hat="bun" sit />
      <Person x={194} y={196} s={1.15} c={PLUM} hat="bun" sit flip />
      <path d="M20 24H110M24 24v26h20V24M56 24v32h18V24M84 24v22h18V24" stroke="#cdb9a6" strokeWidth={1.6} fill="#d9c7b2" />
    </Room>
  );
}

export function Steward() {
  return (
    <Room wall="#c9a98d" floor="#7d5440">
      <path d="M94 0H256V20H94z" fill={LACQUER} />
      <path d="M120 28h110v82H120z" fill="#efe2c8" stroke={LACQUER} strokeWidth={4} />
      <path d="M140 96q14-40 34-20 10-34 42-8M150 96V74M196 96V66" stroke={CELADON_DARK} strokeWidth={3} fill="none" />
      <path d="M112 142h126v9H112z" fill={LACQUER} />
      <Person x={175} y={150} s={1.8} c={RED} hat="bun" sit />
      <path d="M112 146h126v44H112z" fill="#7d3a30" />
      <Sheet x={148} y={136} w={44} h={11} />
      {[36, 72].map((x) => (
        <Person key={x} x={x} y={190} s={1.15} c={MAID} hat="bun" />
      ))}
      {[280, 316].map((x) => (
        <Person key={x} x={x} y={190} s={1.15} c={MAID} hat="bun" flip />
      ))}
    </Room>
  );
}

export function AnotherGate() {
  const r = scatter(40, 3);
  return (
    <>
      <Sky c="#d5dbe0" />
      <path d="M0 70H350V160H0z" fill="#e9e2d6" />
      <path d="M0 62H350v10H0z" fill={TILE} />
      <path d="M112 160V56H238V160z" fill={RED} />
      <Eaves x={100} y={58} w={150} />
      <path d="M175 72v88" stroke={DARK} strokeWidth={3} />
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={128 + (i % 3) * 16 + (i > 5 ? 58 : 0)} cy={92 + (Math.floor(i / 3) % 2) * 26} r={3} fill={GOLD} />
      ))}
      <Lantern x={92} y={92} />
      <Lantern x={258} y={92} />
      <Ground y={158} c="#dfe3e6" />
      <Lion x={72} y={176} />
      <Lion x={278} y={176} flip />
      <Person x={164} y={194} s={1.4} c={PLUM} hat="bun" pack />
      <Person x={202} y={194} s={1} c={MAID} hat="bun" />
      <g fill="#fff">
        {Array.from({ length: 20 }, (_, i) => (
          <circle key={i} cx={(r[i * 2] * 350).toFixed()} cy={(r[i * 2 + 1] * 190).toFixed()} r={2} />
        ))}
      </g>
    </>
  );
}
