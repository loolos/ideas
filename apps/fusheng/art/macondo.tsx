import type { ReactNode } from 'react';
import { Candle, Glow, Person, Sheet, scatter } from './kit';

// Hot light: mango sky, banana green, whitewash and yellow butterflies.
const SKY = '#f6dc9a';
const GREEN = '#5f8f4e';
const GREEN_DARK = '#3f6b40';
const EARTH = '#cf9a5e';
const EARTH_DARK = '#b47f48';
const WHITE = '#faf4e4';
const ROOF = '#a9553a';
const DARK = '#33271f';
const YELLOW = '#f2c230';
const RED = '#b8402f';
const BLUE = '#4d7fae';
const WOOD = '#7b5334';
const RAIN = '#8fa3a3';
const COATS = ['#8a4b3a', '#3f5f6b', '#6b5a3a', '#7a5a74'];

const Sky = ({ c = SKY }: { c?: string }) => <rect width={350} height={200} fill={c} />;
const Ground = ({ y = 154, c = EARTH, d = EARTH_DARK }: { y?: number; c?: string; d?: string }) => (
  <>
    <rect y={y} width={350} height={200 - y} fill={c} />
    <path d={`M0 ${y + 24}Q110 ${y + 14} 210 ${y + 24}T350 ${y + 20}V200H0z`} fill={d} />
  </>
);
const Hills = ({ y = 112, c = GREEN }: { y?: number; c?: string }) => <path d={`M0 ${y}Q60 ${y - 34} 130 ${y - 6}T260 ${y - 12}T350 ${y - 20}V200H0z`} fill={c} />;

const House = ({ x, y, s = 1, wall = WHITE, roof = ROOF, open }: { x: number; y: number; s?: number; wall?: string; roof?: string; open?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-30} y={-34} width={60} height={34} fill={wall} />
    <path d="M-37-32-24-54H24L37-32z" fill={roof} />
    <rect x={-8} y={-23} width={15} height={23} fill={open ? '#f3c765' : WOOD} />
    <path d="M-24-24h10v10h-10zM14-24h10v10H14z" fill={open ? '#f3c765' : '#6a7a78'} />
  </g>
);

const BananaTree = ({ x, y, s = 1, c = GREEN_DARK }: { x: number; y: number; s?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0V-40" stroke={WOOD} strokeWidth={5} />
    <path d="M0-40Q-10-66-32-56-18-54 0-40Q4-70 26-64 12-56 0-40Q20-54 34-38 16-44 0-40Q-20-48-32-30-14-40 0-40z" fill={c} />
    <path d="M3-38q8 4 6 14M0-38q4 6 1 14" stroke={YELLOW} strokeWidth={3.4} fill="none" />
  </g>
);

const Butterfly = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 0Q-8-9-9-1-8 5 0 0Q8-9 9-1 8 5 0 0z" fill={YELLOW} />;
const Butterflies = ({ n = 9, seed = 4, top = 20, bottom = 110 }: { n?: number; seed?: number; top?: number; bottom?: number }) => {
  const r = scatter(n * 3, seed);
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <Butterfly key={i} x={20 + r[i * 3] * 310} y={top + r[i * 3 + 1] * (bottom - top)} s={0.5 + r[i * 3 + 2] * 0.5} />
      ))}
    </>
  );
};
const Rain = ({ c = '#d5dfdc' }: { c?: string }) => {
  const r = scatter(150, 6);
  return <path d={Array.from({ length: 75 }, (_, i) => `M${(r[i * 2] * 360).toFixed()} ${(r[i * 2 + 1] * 190).toFixed()}l-4 14`).join('')} stroke={c} strokeWidth={1.4} opacity={0.8} />;
};
const Crowd = ({ y, n, seed, s = 0.8, hat = true, x0 = 12, x1 = 338 }: { y: number; n: number; seed: number; s?: number; hat?: boolean; x0?: number; x1?: number }) => {
  const r = scatter(n, seed);
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <Person key={i} x={x0 + (i * (x1 - x0)) / (n - 1)} y={y + r[i] * 8} s={s} c={COATS[i % 4]} hat={hat && i % 3 ? 'brim' : undefined} />
      ))}
    </>
  );
};
const Room = ({ wall = '#e6d2a4', floor = '#a9784c', children }: { wall?: string; floor?: string; children?: ReactNode }) => (
  <>
    <rect width={350} height={200} fill={wall} />
    <rect y={150} width={350} height={50} fill={floor} />
    {children}
  </>
);
/** The yellow engine, its nose to the left. */
const Train = ({ x, y, s = 1, cars = 2, c = YELLOW, lamp = true }: { x: number; y: number; s?: number; cars?: number; c?: string; lamp?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0-8V-34H48V-54H84V-8zM8-34V-52H20V-34z" fill={c} />
    <path d="M54-48H78V-34H54z" fill={DARK} />
    <path d="M-10-6 0-16V-6z" fill={DARK} />
    {lamp && <circle cx={2} cy={-26} r={5} fill="#fff6d2" />}
    {Array.from({ length: cars }, (_, i) => (
      <g key={i}>
        <path d={`M${92 + i * 72}-8V-46h64v38z`} fill={c} />
        <path d={`M${100 + i * 72}-38h12v14h-12zM${118 + i * 72}-38h12v14h-12zM${136 + i * 72}-38h12v14h-12z`} fill={DARK} />
      </g>
    ))}
    {[12, 34, 70, ...Array.from({ length: cars }, (_, i) => [104 + i * 72, 142 + i * 72]).flat()].map((k) => (
      <circle key={k} cx={k} cy={-5} r={6.5} fill={DARK} />
    ))}
  </g>
);

export function Ice() {
  return (
    <>
      <Sky c="#7c3f35" />
      <path d="M0 0H350V44Q306 62 262 44 219 62 175 44 131 62 88 44 44 62 0 44z" fill="#a9553a" />
      <path d="M44 0V52M131 0V52M219 0V52M306 0V52" stroke={YELLOW} strokeWidth={5} />
      <Ground y={158} c="#5b322a" d="#4b2822" />
      <Glow x={175} y={116} r={84} c="#cfeef5" />
      <path d="M128 158v-30h94v30z" fill={WOOD} />
      <path d="M128 128 116 100h20M222 128l12-28h-20" fill="#93633f" />
      <path d="M142 128V88l30-10 38 8v42z" fill="#cdeaf2" />
      <path d="M142 88l34 8 34-10M176 96v32" stroke="#fff" strokeWidth={2.4} fill="none" />
      <Person x={262} y={186} s={1.8} c="#2c2320" hat="bun" />
      <Person x={82} y={188} s={1.05} c={YELLOW} />
      <Person x={48} y={188} s={1.5} c="#3f5f6b" />
    </>
  );
}

export function Labels() {
  const tags: [number, number, number][] = [[66, 110, -6], [212, 122, 5], [292, 96, -4], [146, 134, 3]];
  return (
    <>
      <Sky c="#3c4a5e" />
      <circle cx={300} cy={34} r={13} fill="#f4e7bd" />
      <Hills y={116} c="#2e4a42" />
      <Ground y={150} c="#6d5a4a" d="#5c4b3e" />
      <House x={70} y={152} s={1.2} wall="#d9d2bf" roof="#74402f" open />
      <House x={296} y={152} s={1.1} wall="#d9d2bf" roof="#74402f" open />
      <g fill="#e6dcc8">
        <path d="M188 168v-24q0-8 10-8h38q8 0 8 8v24h-6v-16h-38v16z" />
        <path d="M240 142l14-12 10 4v10l-12 8z" />
      </g>
      <path d="M200 140h14v10h-14z" fill="#5a4638" />
      {tags.map(([x, y, r]) => (
        <Sheet key={x} x={x} y={y} w={24} h={16} r={r} />
      ))}
      <Person x={146} y={186} s={1.5} c={YELLOW} arm />
    </>
  );
}

export function BlueHouse() {
  return (
    <>
      <Sky />
      <Hills />
      <Ground />
      <House x={56} y={156} s={1.1} />
      <House x={294} y={156} s={1.1} />
      <House x={176} y={160} s={1.4} />
      <path d="M134 112h42v48h-42z" fill={BLUE} />
      <path d="M124 116 142 84h34v32z" fill={ROOF} />
      <path d="M160 128h10v32h-10z" fill={WOOD} />
      <Person x={236} y={188} s={1.4} c="#2f2a33" hat="brim" flip />
      <Sheet x={246} y={138} w={20} h={24} r={8} />
      <Person x={104} y={190} s={1.35} c="#8a4b3a" hat="brim" />
      <path d="M72 188h18l-3-16H75z" fill={BLUE} />
      <path d="M42 188h18l-3-16H45z" fill={WHITE} />
    </>
  );
}

export function Ballots() {
  const slips: [number, number, string][] = [[96, 130, RED], [112, 134, RED], [84, 138, RED], [226, 130, BLUE], [240, 135, BLUE], [214, 137, BLUE], [252, 129, BLUE]];
  return (
    <Room wall="#54443c" floor="#3b2f2a">
      <path d="M214 34h70v58h-70z" fill="#26344a" />
      <path d="M249 34v58M214 63h70" stroke={WOOD} strokeWidth={4} />
      <Candle x={176} y={98} h={20} />
      <path d="M150 142v-44h52v44z" fill={WOOD} />
      <path d="M166 100h20v4h-20z" fill={DARK} />
      <Person x={118} y={152} s={1.7} c="#241f28" hat="brim" />
      <path d="M60 142h232v8H60zM72 150h8v40h-8zM272 150h8v40h-8z" fill="#8a603c" />
      {slips.map(([x, y, c]) => (
        <rect key={`${x}${y}`} x={x} y={y} width={17} height={10} fill={c} transform={`rotate(${(x % 7) - 3} ${x} ${y})`} />
      ))}
      <Person x={316} y={192} s={1.6} c="#7d6a4c" hat="brim" />
    </Room>
  );
}

export function ArcadioYard() {
  return (
    <>
      <Sky c="#eec27c" />
      <path d="M0 58H350V150H0z" fill="#e3cfa2" />
      <path d="M0 52H350v8H0z" fill={ROOF} />
      <path d="M36 84h26v66H36z" fill={WOOD} />
      {[92, 124, 156, 108, 140].map((x, i) => (
        <Sheet key={x} x={x} y={i < 3 ? 72 : 106} w={22} h={28} r={(i % 3) * 4 - 4} />
      ))}
      <Ground y={150} />
      <Person x={250} y={186} s={1.6} c="#37456b" hat="brim" />
      <path d="M239 141h7M255 141h7" stroke={YELLOW} strokeWidth={4} />
      <Person x={148} y={188} s={1.45} c="#2b2530" hat="bun" arm />
      <path d="M172 138Q200 112 214 132T236 146" stroke={DARK} strokeWidth={2.4} fill="none" />
      <Person x={316} y={186} s={1.4} c="#8d8578" />
    </>
  );
}

export function Treaty() {
  return (
    <>
      <Sky />
      <Hills y={120} />
      <Ground y={150} />
      <path d="M160 152q4-50-6-84h42q-10 34-6 84z" fill="#8a6a4c" />
      <path d="M50 78Q54 20 120 24 170-8 224 20 296 18 304 74 246 96 176 84 100 98 50 78z" fill={GREEN_DARK} />
      <path d="M126 156h98v7h-98zM134 163h6v27h-6zM210 163h6v27h-6z" fill={WOOD} />
      <Sheet x={164} y={146} w={30} h={11} />
      <Person x={108} y={188} s={1.45} c="#4b5b3c" />
      <Person x={242} y={188} s={1.45} c="#37456b" hat="brim" flip />
      <Person x={42} y={186} s={1.1} c="#6b5a3a" hat="brim" stick />
      <Person x={70} y={186} s={1.1} c="#8a4b3a" hat="brim" />
      <Person x={294} y={186} s={1.1} c="#6b5a3a" hat="brim" stick />
      <Person x={322} y={186} s={1.1} c="#7a5a74" />
    </>
  );
}

export function YellowTrain() {
  return (
    <>
      <Sky />
      <Hills y={104} />
      <path d="M126 84q-14-22 8-32t30-22 40 2" stroke="#efe6d2" strokeWidth={14} fill="none" strokeLinecap="round" />
      <Ground y={146} />
      <path d="M0 160H350" stroke={DARK} strokeWidth={3} />
      <path d="M8 164h12M44 164h12M80 164h12M116 164h12M152 164h12M188 164h12M224 164h12M260 164h12M296 164h12M330 164h12" stroke={WOOD} strokeWidth={5} />
      <Train x={112} y={160} s={1.15} />
      <Butterflies n={7} bottom={70} />
      <Person x={36} y={194} s={1.3} c="#8a4b3a" hat="brim" arm />
      <Person x={68} y={194} s={0.8} c={BLUE} />
      <Person x={92} y={194} s={1.25} c="#7a5a74" hat="bun" />
    </>
  );
}

export function Banana() {
  return (
    <>
      <Sky />
      <Hills y={92} c="#8fb06a" />
      {[24, 74, 124].map((x) => (
        <BananaTree key={x} x={x} y={146} s={1.15} />
      ))}
      <Ground y={140} />
      <House x={284} y={142} s={1.05} wall="#e3ecec" roof="#6f8f96" />
      <House x={222} y={142} s={0.85} wall="#e3ecec" roof="#6f8f96" />
      <path d="M184 154V108M216 154V108M248 154V108M280 154V108M312 154V108M344 154V108M184 116H350M184 128H350M184 140H350" stroke="#6b6f70" strokeWidth={1.6} />
      <BananaTree x={166} y={164} s={1.3} />
      <Person x={62} y={188} s={1.4} c="#6b5a3a" hat="brim" pole />
      <Person x={122} y={190} s={1.35} c="#8a4b3a" hat="brim" />
      <Person x={266} y={190} s={1.4} c="#eee7d8" hat="brim" />
    </>
  );
}

export function Square() {
  return (
    <>
      <Sky c="#e79f6d" />
      <circle cx={48} cy={48} r={20} fill="#f8d08a" />
      <path d="M70 64H286V130H70z" fill={WHITE} />
      <path d="M58 66 82 42H274L298 66z" fill={ROOF} />
      <circle cx={178} cy={84} r={12} fill="#fff" stroke={DARK} strokeWidth={2.4} />
      <path d="M178 84v-8M178 84h6" stroke={DARK} strokeWidth={2} />
      <path d="M92 100h20v30H92zM244 100h20v30h-20z" fill={WOOD} />
      <path d="M120 44v-12h12v12M222 44v-12h12v12" fill={DARK} />
      <Person x={126} y={44} s={0.5} c="#4a5240" hat="brim" />
      <Person x={228} y={44} s={0.5} c="#4a5240" hat="brim" />
      <Ground y={128} />
      <Crowd y={146} n={18} seed={5} s={0.75} />
      <Crowd y={166} n={14} seed={9} s={0.95} />
      <Crowd y={190} n={11} seed={14} s={1.15} />
    </>
  );
}

export function LongRain() {
  return (
    <>
      <Sky c={RAIN} />
      <path d="M0 30Q60 14 120 28T240 24T350 30V0H0z" fill="#6f8284" />
      <Hills y={116} c="#5b7566" />
      <rect y={150} width={350} height={50} fill="#73868a" />
      <House x={74} y={158} s={1.3} wall="#c9ccb9" roof="#76493c" open />
      <House x={284} y={156} s={1.05} wall="#b5bcae" roof="#6b463c" />
      <path d="M20 168h40M110 176h60M200 168h50M260 186h60M30 190h50" stroke="#a9b9ba" strokeWidth={2} strokeLinecap="round" />
      <path d="M192 176q24 10 52 0l-8 12h-36z" fill={WOOD} />
      <Person x={150} y={190} s={1.5} c="#4d5b52" hat="brim" stick />
      <Rain />
    </>
  );
}

export function Witness() {
  return (
    <Room wall="#cdbb8d" floor="#8d6a48">
      <path d="M214 26h92v86h-92z" fill="#e9f0e4" />
      <path d="M260 26v86M214 70h92" stroke={WOOD} strokeWidth={4} />
      <path d="M34 40h100v7H34zM34 78h100v7H34z" fill={WOOD} />
      <path d="M40 40V20h9v20zM52 40V16h10v24zM66 40V22h8v18zM90 40V18h11v22zM104 40V24h9v16zM44 78V58h10v20zM58 78V54h8v24zM86 78V60h12v18zM102 78V56h9v22z" fill="#7a4a3a" />
      <Person x={130} y={186} s={1.8} c="#6b5a3a" sit />
      <Person x={208} y={188} s={1.1} c={YELLOW} sit flip />
      <Butterfly x={250} y={98} />
      <Butterfly x={286} y={52} s={0.8} />
    </Room>
  );
}

export function SeaSide() {
  return (
    <>
      <Sky c="#cfe6e4" />
      <circle cx={276} cy={42} r={16} fill="#fff1c2" />
      <rect y={92} width={350} height={60} fill="#4f95a3" />
      <path d="M20 106h50M120 116h60M230 104h50M60 132h40M270 128h50" stroke="#a6d3d5" strokeWidth={2.4} strokeLinecap="round" />
      <path d="M0 150Q160 134 350 150V200H0z" fill="#ecd6a2" />
      <path d="M150 168Q210 186 288 160L276 184Q214 196 168 186z" fill={WOOD} />
      <path d="M164 176Q214 188 280 172" stroke="#a9774c" strokeWidth={2.4} fill="none" />
      <path d="M176 186v8M262 184v10" stroke={DARK} strokeWidth={4} />
      <Person x={112} y={190} s={1.6} c="#3f5f6b" hat="brim" arm />
      <path d="M298 60q6-6 12 0 6-6 12 0M250 76q5-5 10 0 5-5 10 0" stroke={DARK} strokeWidth={1.8} fill="none" />
    </>
  );
}

export function EmptyInn() {
  return (
    <Room wall="#a9a27c" floor="#7a5c40">
      <path d="M24 0Q30 50 14 90T30 150M330 0Q318 44 336 84T322 150" stroke={GREEN_DARK} strokeWidth={6} fill="none" />
      <path d="M138 44h64v106h-64z" fill="#26334a" />
      <circle cx={182} cy={68} r={8} fill="#f4e7bd" />
      <path d="M130 38h80v8h-80z" fill={WOOD} />
      <Person x={170} y={150} s={1.5} c="#1c222e" hat="brim" pack />
      {[40, 236].map((x) => (
        <g key={x}>
          <path d={`M${x} 176v-18h72v18z`} fill={WOOD} />
          <path d={`M${x + 2} 164v-12h68v12z`} fill={WHITE} />
          <path d={`M${x + 4} 152h18v-6H${x + 4}z`} fill="#fff" />
        </g>
      ))}
      <path d="M126 200l-4-22M132 200l2-26M140 200l6-18M216 200l-4-20M222 200l4-26" stroke={GREEN} strokeWidth={3} strokeLinecap="round" />
      <Person x={98} y={196} s={1.6} c="#8a4b3a" arm />
      <Candle x={126} y={142} h={10} />
    </Room>
  );
}

export function PostFriday() {
  return (
    <>
      <Sky />
      <Hills y={116} />
      <House x={264} y={156} s={1.5} />
      <Ground y={154} />
      <path d="M36 168h138v6H36zM46 174h6v18h-6zM158 174h6v18h-6zM36 148h138v5H36z" fill={WOOD} />
      <Person x={62} y={184} s={1.5} c={WHITE} hat="brim" sit />
      <path d="M102 168h20v-5q-10-9-20 0z" fill="#d9bd7c" />
      <Butterfly x={140} y={134} />
      <Butterfly x={190} y={92} s={0.8} />
    </>
  );
}

export function GreatWind() {
  const r = scatter(90, 12);
  return (
    <>
      <Sky c="#d9a765" />
      <g fill="none" stroke="#f1d39b" strokeWidth={9} strokeLinecap="round" opacity={0.85}>
        <path d="M-10 60Q90 10 190 50T360 30" />
        <path d="M-10 104Q110 60 220 96T360 74" />
        <path d="M-10 148Q90 112 200 138T360 118" />
      </g>
      <Ground y={170} />
      <g transform="rotate(-16 92 150)">
        <House x={92} y={160} s={1} />
      </g>
      <g transform="rotate(24 262 96)">
        <House x={262} y={104} s={0.8} />
      </g>
      <g transform="rotate(-38 182 78)">
        <House x={182} y={84} s={0.55} />
      </g>
      {Array.from({ length: 24 }, (_, i) =>
        i % 2 ? (
          <Butterfly key={i} x={r[i * 3] * 350} y={r[i * 3 + 1] * 170} s={0.5 + r[i * 3 + 2] * 0.6} />
        ) : (
          <Sheet key={i} x={r[i * 3] * 340} y={r[i * 3 + 1] * 165} w={13} h={9} r={r[i * 3 + 2] * 90 - 45} />
        ),
      )}
    </>
  );
}
