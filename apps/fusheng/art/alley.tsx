import type { ReactNode } from 'react';
import { Candle, Glow, Person, Sheet, Stars, scatter } from './kit';

// Night blues against lamplight.
const NIGHT = '#28304d';
const DEEP = '#1f263f';
const WALLS = ['#3b4260', '#434963', '#3d4461', '#464c66'];
const ROOFS = ['#232942', '#262c46', '#22283f'];
const STREET = '#333a55';
const COBBLE = '#434b69';
const DARK = '#12141f';
const DARK_2 = '#1a1d2c';
const DARK_3 = '#2c3147';
const LAMP = '#ffd97a';
const GOLD = '#d6b25a';
const RED = '#a4472f';
const PAPER = '#e9d9ae';
const WOOD = '#6b4a38';
const WOOD_DARK = '#463028';
const ROOM = '#4a3f4c';

function House({ x, w, top, base = 168, skew = 0, wall, roof, lit, boards }: { x: number; w: number; top: number; base?: number; skew?: number; wall: string; roof: string; lit?: boolean; boards?: boolean }) {
  const y = base - 46;
  const shift = x - base * Math.tan((skew * Math.PI) / 180);
  return (
    <g transform={`skewX(${skew}) translate(${shift.toFixed(1)} 0)`}>
      <rect y={top} width={w} height={base - top} fill={wall} />
      <path d={`M-6 ${top + 2}L${w * 0.45} ${top - 34}L${w + 6} ${top + 2}z`} fill={roof} />
      <rect x={w * 0.68} y={top - 34} width={7} height={22} fill={roof} />
      {[0.18, 0.58].map((k) => (
        <g key={k}>
          <rect x={w * k} y={top + 12} width={w * 0.24} height={19} rx={1} fill={lit ? '#f3c765' : '#171b2b'} />
          <path d={`M${w * (k + 0.12)} ${top + 12}v19`} stroke={wall} strokeWidth={1.5} />
        </g>
      ))}
      <rect x={w * 0.1} y={y} width={w * 0.46} height={30} fill={lit ? LAMP : '#141827'} />
      <rect x={w * 0.66} y={y} width={w * 0.24} height={46} fill={lit ? '#7c3b2c' : '#141827'} />
      <path d={`M0 ${y - 9}H${w}V${y - 1}H0z`} fill={lit ? RED : roof} />
      {boards && (
        <path
          d={`M${w * 0.05} ${y + 4}L${w * 0.6} ${y + 24}M${w * 0.05} ${y + 25}L${w * 0.6} ${y + 6}M${w * 0.62} ${y + 16}L${w * 0.94} ${y + 10}`}
          stroke="#77654f"
          strokeWidth={5}
        />
      )}
    </g>
  );
}

function Street({ y = 167 }: { y?: number }) {
  const r = scatter(96, 5);
  return (
    <>
      <rect y={y} width={350} height={200 - y} fill={STREET} />
      <g fill={COBBLE}>
        {Array.from({ length: 48 }, (_, i) => {
          const cy = y + 3 + r[i * 2 + 1] * (197 - y);
          return <ellipse key={i} cx={(r[i * 2] * 350).toFixed()} cy={cy.toFixed()} rx={(4 + (cy - y) * 0.12).toFixed(1)} ry={1.5} />;
        })}
      </g>
    </>
  );
}

const Skyline = () => <path d="M0 200V88l20-22 20 20 24-34 22 34 30-20 24 26 30-34 28 32 30-26 26 28 30-36 26 34 40-18V200z" fill={DEEP} />;
const Moon = ({ x, y, r = 12, sky = NIGHT }: { x: number; y: number; r?: number; sky?: string }) => (
  <>
    <circle cx={x} cy={y} r={r} fill="#e7e2c8" />
    <circle cx={x + r * 0.42} cy={y - r * 0.25} r={r * 0.92} fill={sky} />
  </>
);
/** The shop's hanging sign: a quill. */
const QuillSign = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 0h-12" stroke={DARK_2} strokeWidth={2} />
    <path d="M-22 2h18v14h-18z" fill={PAPER} />
    <path d="M-18 13Q-13 3-7 4Q-9 11-18 13z" fill="#7c3b2c" />
  </g>
);
const Poster = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect width={13} height={17} fill="#cfc4a6" />
    <path d="M6.500 3a3 3 0 1 1-.1 0zM2 13q4.500-6 9 0zM2.500 14.500h8v1h-8z" fill="#4b4336" />
  </g>
);
const Owl = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#d9cdb0">
    <path d="M0 0Q-12-12-24-5-14-4-6 5zM0 0Q12-12 24-5 14-4 6 5z" />
    <ellipse cy={2} rx={6} ry={8} />
    <path d="M-2.500-1h1.500v1.500h-1.500zM1-1h1.500v1.500H1z" fill={DARK} />
  </g>
);
const INKS = ['#7c3b2c', '#3f6a78', '#5c7a4a', '#8a6a2a', '#5a4778'];
const Bottle = ({ x, y, c, s = 1 }: { x: number; y: number; c: string; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-5 0v-9q0-3 3-3v-3h4v3q3 0 3 3v9z" fill={c} />
    <rect x={-3} y={-17} width={6} height={3} fill={PAPER} />
    <rect x={-3} y={-7} width={6} height={4} fill={PAPER} opacity={0.8} />
  </g>
);
function Shelf({ x, y, n, w = n * 15 + 6 }: { x: number; y: number; n: number; w?: number }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <Bottle key={i} x={x + 10 + i * 15} y={y} c={INKS[(i * 3 + Math.round(y / 10)) % 5]} />
      ))}
      <rect x={x} y={y} width={w} height={4} fill={WOOD_DARK} />
    </g>
  );
}
function Shop({ children }: { children?: ReactNode }) {
  return (
    <>
      <rect width={350} height={200} fill={ROOM} />
      <rect y={160} width={350} height={40} fill="#2f2731" />
      <Shelf x={14} y={50} n={7} />
      <Shelf x={14} y={82} n={7} />
      <Shelf x={226} y={50} n={7} />
      <Shelf x={226} y={82} n={7} />
      <Glow x={175} y={42} r={80} />
      <path d="M175 0v28" stroke={DARK} strokeWidth={2} />
      <path d="M163 34h24l-5-7h-14zM163 58h24v4h-24z" fill={GOLD} />
      <path d="M165 34v24M185 34v24" stroke={GOLD} strokeWidth={2} />
      <path d="M175 38q8 10 0 17-8-7 0-17z" fill="#f0a63c" />
      {children}
    </>
  );
}
const Counter = ({ x = 60, w = 230, y = 132 }: { x?: number; w?: number; y?: number }) => (
  <g>
    <rect x={x} y={y} width={w} height={46} fill={WOOD} />
    <rect x={x - 5} y={y - 5} width={w + 10} height={7} fill="#8a6148" />
    <path d={`M${x + 12} ${y + 10}h${w / 2 - 20}v26h-${w / 2 - 20}zM${x + w / 2 + 8} ${y + 10}h${w / 2 - 20}v26h-${w / 2 - 20}z`} fill="none" stroke={WOOD_DARK} strokeWidth={2} />
  </g>
);
const Quill = ({ x, y, s = 1, r = 0, c = '#f2ead2' }: { x: number; y: number; s?: number; r?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 0Q2-18 14-34 18-14 4-6z" fill={c} />
    <path d="M-2 5 11-27" stroke="#8a7a60" strokeWidth={1.2} />
  </g>
);

export function Feast() {
  return (
    <>
      <rect width={350} height={200} fill="#2b2f4d" />
      <Stars n={34} bottom={54} />
      <path d="M0 0h26v150H0zM324 0h26v150h-26z" fill="#3e3a4d" />
      {[54, 262].map((x) => (
        <path key={x} d={`M${x} 118V66q17-26 34 0v52z`} fill="#6f86a8" stroke="#3e3a4d" strokeWidth={4} />
      ))}
      <path d="M26 118h298v32H26z" fill="#37334a" />
      {[
        [120, 44],
        [150, 58],
        [176, 40],
        [204, 56],
        [232, 42],
        [42, 50],
        [308, 48],
      ].map(([x, y]) => (
        <Candle key={x} x={x} y={y} h={11} />
      ))}
      <Owl x={104} y={76} />
      <Owl x={178} y={88} s={0.8} />
      <Owl x={246} y={74} s={0.9} />
      {[46, 72, 98, 124, 150].map((x, i) => (
        <Person key={x} x={x} y={i % 2 ? 142 : 148} s={0.9} c={[DARK, DARK_3, DARK_2][i % 3]} hat="wizard" arm flip={i % 2 === 0} />
      ))}
      <rect y={150} width={350} height={50} fill="#5b4335" />
      <path d="M0 150h350v6H0z" fill="#7a5a45" />
      <g fill={GOLD}>
        <path d="M60 164h20l-4 9H64zM122 162h16l-3 10h-10zM180 166h22l-5 8h-12z" />
      </g>
      <Person x={262} y={176} s={1.5} c={DARK} hat="bun" sit />
      <Sheet x={280} y={160} w={22} h={14} r={-6} c={PAPER} />
      <Person x={222} y={176} s={1.5} c="#3a2430" sit />
    </>
  );
}

export function ToLet() {
  return (
    <>
      <rect width={350} height={200} fill="#c98f6a" />
      <path d="M0 40h120M60 58h150M230 34h100" stroke="#dba982" strokeWidth={4} strokeLinecap="round" />
      <path d="M0 200V88l20-22 20 20 24-34 22 34 30-20 24 26 30-34 28 32 30-26 26 28 30-36 26 34 40-18V200z" fill="#a06b58" />
      <House x={4} w={82} top={84} skew={2} wall="#7d5a55" roof="#54404a" lit />
      <House x={264} w={80} top={78} skew={-2} wall="#76565a" roof="#54404a" lit />
      <g>
        <rect x={104} y={64} width={142} height={104} fill="#8d6a5c" />
        <path d="M96 66 170 22l84 44z" fill="#4e3b46" />
        <rect x={114} y={104} width={78} height={46} fill="#3a2f3a" />
        <path d="M153 104v46M114 127h78" stroke="#8d6a5c" strokeWidth={3} />
        <rect x={204} y={102} width={32} height={66} fill="#4e3b46" />
        <path d="M100 90h150v10H100z" fill="#4e3b46" />
        <g transform="rotate(-6 150 126)">
          <rect x={124} y={114} width={52} height={24} fill={PAPER} />
          <path d="M131 122h38M136 130h28" stroke="#7c3b2c" strokeWidth={3} />
        </g>
        <path d="M116 106l14 10M190 106l-10 8" stroke="#b59a88" />
      </g>
      <rect y={167} width={350} height={33} fill="#8a6a5e" />
      <path d="M20 178h24M80 186h30M250 180h26M310 190h24M150 192h26" stroke="#a07d6e" strokeWidth={3} strokeLinecap="round" />
      <Person x={146} y={192} s={1.25} c={DARK} hat="wizard" />
      <Person x={184} y={193} s={1.2} c="#3a2430" hat="bun" arm flip />
      <g fill={GOLD} stroke="#8a6a2a">
        <circle cx={220} cy={188} r={4} />
        <circle cx={229} cy={188} r={4} />
        <circle cx={224} cy={182} r={4} />
      </g>
    </>
  );
}

export function Customer() {
  return (
    <Shop>
      <Person x={118} y={158} s={1.35} c={DARK} hat="wizard" />
      <Person x={70} y={156} s={1.25} c="#3a2430" hat="bun" />
      <Counter x={36} w={150} />
      <Sheet x={100} y={118} w={36} h={9} c={PAPER} />
      <Bottle x={156} y={127} c="#3f6a78" />
      <g>
        <path d="M244 194Q246 116 256 100q12-10 24 0 14 20 22 94z" fill="#0d0f18" />
        <circle cx={268} cy={86} r={12} fill="#cbb79c" />
        <path d="M256 88q-4-18 12-17t13 17l2 24-7-2-1-18q-9 2-12-6-3 6-7 2z" fill="#eee6cf" />
        <path d="M236 128V194" stroke="#0d0f18" strokeWidth={3.5} />
        <circle cx={236} cy={125} r={5} fill="#c9ced6" />
        <path d="M254 116l-18 12" stroke="#0d0f18" strokeWidth={7} strokeLinecap="round" />
      </g>
    </Shop>
  );
}

export function Camp() {
  const tent = (x: number, y: number, s: number, c: string, d: string) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-34 0 0-44 34 0z" fill={c} />
      <path d="M-8 0 0-44 8 0z" fill={d} />
      <path d="M0-44v-10l12 4-12 4" fill={RED} stroke={DARK} />
    </g>
  );
  return (
    <>
      <rect width={350} height={200} fill="#1f2a3a" />
      <Stars n={30} bottom={70} />
      <g fill="#4f8f63">
        <circle cx={84} cy={42} r={30} opacity={0.18} />
        <circle cx={84} cy={42} r={20} opacity={0.25} />
        <path d="M70 40q0-15 14-15t14 15q0 7-5 9v6H75v-6q-5-2-5-9z" opacity={0.75} />
        <path d="M84 56q-10 12 2 18t-4 16" fill="none" stroke="#4f8f63" strokeWidth={3} opacity={0.75} />
      </g>
      <circle cx={79} cy={40} r={3.5} fill="#1f2a3a" />
      <circle cx={89} cy={40} r={3.5} fill="#1f2a3a" />
      <path d="M0 132l14-34 12 28 14-44 16 44 12-28 14 34zM262 132l14-40 12 30 16-48 16 46 12-30 18 42z" fill="#16202c" />
      <rect y={130} width={350} height={70} fill="#2c3a33" />
      <Glow x={226} y={140} r={92} c="#f08a3c" />
      {tent(150, 152, 0.8, '#6d5a78', DARK_2)}
      {tent(300, 160, 1, '#5a6a80', DARK_2)}
      {tent(226, 156, 1, '#7c4a3a', DARK_2)}
      <path d="M200 156q-6-26 8-38 0 14 8 16 2-24 16-34-2 22 10 30 2-10 8-14 6 22-4 40z" fill="#f08a3c" />
      <path d="M212 156q-2-16 8-24 2 10 8 10 6 6 2 14z" fill={LAMP} />
      <Person x={190} y={76} s={0.62} c="#e6d3b4" lean={30} arm />
      <Person x={222} y={64} s={0.62} c="#e6d3b4" lean={-24} />
      <Person x={250} y={78} s={0.4} c="#e6d3b4" lean={18} />
      {[176, 200, 254, 276].map((x) => (
        <Person key={x} x={x} y={184} s={0.95} c={DARK} hat="wizard" arm flip={x > 230} />
      ))}
      <Person x={64} y={190} s={1.15} c={DARK} hat="wizard" lean={-8} />
      <Person x={36} y={190} s={0.62} c={DARK_3} lean={-10} />
      <Person x={88} y={192} s={0.62} c={DARK_3} lean={-10} />
      <Person x={106} y={190} s={0.55} c={DARK_3} lean={-10} />
    </>
  );
}

export function Papers() {
  return (
    <>
      <rect width={350} height={200} fill="#56607f" />
      <rect x={34} y={18} width={282} height={148} fill={WOOD_DARK} />
      <rect x={46} y={32} width={258} height={122} fill="#f0cf86" />
      <rect x={46} y={118} width={258} height={36} fill="#c99a56" />
      <path d="M175 32v122" stroke={WOOD_DARK} strokeWidth={6} />
      <g transform="translate(66 50)">
        <rect width={86} height={82} fill="#eee6d2" />
        <rect x={6} y={6} width={74} height={9} fill={DARK_3} />
        <rect x={6} y={21} width={32} height={34} fill="#a9a290" />
        <path d="M15 49q7-14 14 0zM22 26a5 5 0 1 1-.1 0z" fill={DARK_3} />
        <path d="M44 24h36M44 31h36M44 38h30M44 45h36M44 52h28M6 62h74M6 69h66M6 76h72" stroke="#8c8676" strokeWidth={2.4} />
      </g>
      <g transform="translate(200 50) rotate(3 40 40)">
        <rect width={82} height={82} fill="#d86a7a" />
        <rect x={6} y={6} width={70} height={11} fill="#f6e08a" />
        <circle cx={41} cy={46} r={22} fill="#7fc0b0" />
        <path d="M28 62q13-24 26 0zM41 29a9 9 0 1 1-.1 0z" fill={DARK_3} />
        <path d="M33 38h6M43 38h6" stroke="#f6e08a" strokeWidth={4} />
        <path d="M10 74h62" stroke="#f6e08a" strokeWidth={3} />
      </g>
      <rect y={166} width={350} height={34} fill="#7e88a6" />
      <path d="M0 172h350" stroke="#eef1f8" strokeWidth={5} />
      <Person x={118} y={196} s={1.35} c={DARK} hat="wizard" />
      <Person x={152} y={198} s={1.2} c={DARK_3} hat="bun" />
      <Person x={248} y={197} s={1.3} c={DARK_2} hat="wizard" />
      <g fill="#eef1f8">
        {scatter(56, 31).map((v, i, all) => i % 2 === 0 && <circle key={i} cx={v * 350} cy={all[i + 1] * 190} r={1.6} />)}
      </g>
    </>
  );
}

export function Alley() {
  return (
    <>
      <rect width={350} height={200} fill={NIGHT} />
      <Stars />
      <Moon x={52} y={30} />
      <Skyline />
      <House x={4} w={72} top={82} skew={3} wall={WALLS[0]} roof={ROOFS[0]} boards />
      <House x={82} w={64} top={70} skew={-3} wall={WALLS[1]} roof={ROOFS[1]} boards />
      <House x={152} w={76} top={86} skew={2} wall="#6d5a52" roof="#3a2f3a" lit />
      <House x={236} w={54} top={64} skew={3} wall={WALLS[2]} roof={ROOFS[2]} />
      <House x={294} w={60} top={84} skew={-3} wall={WALLS[3]} roof={ROOFS[1]} boards />
      <Street />
      <Glow x={190} y={158} r={62} />
      <QuillSign x={236} y={118} />
      <Poster x={14} y={132} r={-5} />
      <Poster x={250} y={124} r={4} />
      <Poster x={266} y={128} r={-3} />
      <Person x={186} y={188} s={1.1} c={DARK} hat="wizard" />
      <Person x={318} y={190} s={0.95} c={DARK_2} arm flip />
      <path d="M296 158h8v3h-8zM298 161v9M302 161v12" stroke={GOLD} fill={GOLD} />
      <circle cx={298} cy={171} r={2} fill={GOLD} />
      <circle cx={302} cy={174} r={2} fill={GOLD} />
    </>
  );
}

export function Order() {
  return (
    <Shop>
      <path d="M150 160V72h50v88z" fill="#241c26" />
      <Person x={176} y={150} s={1.05} c="#3a2430" hat="bun" />
      <Person x={104} y={158} s={1.35} c={DARK} hat="wizard" />
      <Counter x={30} w={226} />
      <g>
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={196 - (i % 2) * 2} y={121 - i * 6} width={44} height={6} fill={PAPER} stroke="#a8956a" />
        ))}
      </g>
      <rect x={124} y={104} width={48} height={23} fill="#8a6148" stroke={WOOD_DARK} strokeWidth={2} />
      {[132, 144, 156, 166].map((x, i) => (
        <Bottle key={x} x={x} y={108} c={INKS[i]} s={0.7} />
      ))}
      <g fill={GOLD} stroke="#8a6a2a">
        {[56, 64, 72, 60, 68, 64].map((x, i) => (
          <circle key={i} cx={x} cy={i < 3 ? 124 : i < 5 ? 118 : 112} r={4} />
        ))}
      </g>
      <Person x={286} y={194} s={1.75} c="#0d0f18" hat="wizard" arm flip />
      <Person x={326} y={196} s={1.6} c={DARK_2} hat="wizard" />
      <circle cx={284} cy={156} r={4} fill={GOLD} />
    </Shop>
  );
}

export function Letter() {
  return (
    <>
      <rect width={350} height={200} fill="#2c2a3c" />
      <rect x={24} y={24} width={70} height={84} fill="#1c2438" stroke={WOOD_DARK} strokeWidth={5} />
      <path d="M59 24v84M24 66h70" stroke={WOOD_DARK} strokeWidth={4} />
      <path d="M34 34l-6 14M50 44l-6 14M80 34l-6 14M86 78l-6 14M44 78l-6 14M74 52l-6 14" stroke="#5f7396" strokeWidth={1.6} />
      <Glow x={196} y={96} r={104} />
      <Person x={112} y={186} s={1.9} c={DARK} hat="bun" sit />
      <Person x={290} y={186} s={1.9} c="#3a2430" hat="bun" sit />
      <rect x={70} y={146} width={262} height={10} fill="#8a6148" />
      <path d="M84 156h12v44H84zM306 156h12v44h-12z" fill={WOOD} />
      <Candle x={196} y={146} h={26} />
      <path d="M112 142l58-8 1 3-58 8z" fill="#c9a06a" />
      <path d="M112 141l16-2 1 5-16 2z" fill="#7a4c2c" />
      <Sheet x={214} y={112} w={44} h={34} r={3} c="#f4efe2" />
      <circle cx={250} cy={142} r={5} fill="#6a3f78" />
      <Quill x={184} y={140} s={0.8} r={20} />
    </>
  );
}

export function Beggar() {
  return (
    <>
      <rect width={350} height={200} fill="#2a3044" />
      <rect y={0} width={350} height={168} fill="#3b4058" />
      <path d="M0 24h60M90 40h70M10 60h40M300 30h50M310 70h30M120 16h50M8 110h40M300 120h44" stroke="#33384e" strokeWidth={4} />
      <rect x={176} y={40} width={62} height={128} fill="#7c3b2c" stroke={WOOD_DARK} strokeWidth={6} />
      <rect x={188} y={54} width={38} height={40} fill={LAMP} />
      <path d="M207 54v40M188 74h38" stroke={WOOD_DARK} strokeWidth={3} />
      <circle cx={228} cy={112} r={3.500} fill={GOLD} />
      <rect x={56} y={56} width={100} height={72} fill="#e2b45c" stroke={WOOD_DARK} strokeWidth={6} />
      <path d="M106 56v72" stroke={WOOD_DARK} strokeWidth={4} />
      <Bottle x={74} y={125} c={INKS[0]} s={1.2} />
      <Bottle x={90} y={125} c={INKS[1]} s={1.2} />
      <Quill x={126} y={118} s={1.1} r={8} />
      <QuillSign x={276} y={34} />
      <Street y={166} />
      <Glow x={200} y={164} r={58} />
      <Person x={146} y={188} s={1.45} c={DARK} sit arm />
      <path d="M184 188h16l-3 7h-10z" fill="#8a6148" />
      <Person x={318} y={176} s={0.85} c={DARK_2} hat="wizard" />
      <Person x={336} y={178} s={0.85} c={DARK_2} hat="wizard" />
      <path d="M312 160l-26 14" stroke="#cfe0f0" strokeWidth={2} />
      <path d={scatter(80, 41).map((v, i, a) => (i % 2 ? '' : `M${(v * 350).toFixed()} ${(a[i + 1] * 170).toFixed()}l-3 10`)).join('')} stroke="#7d8cab" strokeWidth={1} opacity={0.7} />
    </>
  );
}

export function Dragon() {
  return (
    <>
      <rect width={350} height={200} fill="#a96a52" />
      <path d="M0 30h110M160 22h120M40 58h70M270 60h70" stroke="#c2825f" strokeWidth={5} strokeLinecap="round" />
      <path d="M0 200V108l20-22 20 20 24-34 22 34 30-20 24 26 60-10 28 12 30-26 26 28 30-36 26 34 40-18V200z" fill="#7a4c4b" />
      <g transform="translate(186 62)" fill="#e6dcc8">
        <path d="M-10 8Q-34-50-96-44-74-30-76-8-58-18-46 0-34-6-18 18z" />
        <path d="M8 6Q30-52 92-50 72-34 74-12 56-20 46-2 32-8 14 18z" />
        <path d="M-24 34Q-20 4 2 2q14 0 26-14 4-10 18-10l14 5-12 7Q46 4 26 18 14 34-6 36q-22 6-40 30-8 10-20 8 14-4 18-16 8-16 24-24z" />
      </g>
      <circle cx={234} cy={44} r={1.800} fill={RED} />
      <path d="M154 102l-6 16M172 98l4 16" stroke="#e6dcc8" strokeWidth={5} strokeLinecap="round" />
      <path d="M148 120l-4 8 4 6-4 8" stroke="#5b4a44" strokeWidth={2.4} fill="none" strokeDasharray="4 2" />
      <g>
        <rect x={132} y={134} width={92} height={48} fill="#e2d6c2" />
        <path d="M124 136 146 122l10 8 12-14 14 16 14-12 8 10 22 6z" fill="#cbbda6" />
        <path d="M142 138h8v44h-8zM162 138h8v44h-8zM186 138h8v44h-8zM206 138h8v44h-8z" fill="#fff6e4" />
      </g>
      <g fill="#cbbda6">
        <path d="M118 112l8-4 4 8-8 4zM226 108l8 2-2 8-8-2zM196 104l6-4 4 6-6 4zM134 100l5-3 3 5-5 3z" />
      </g>
      <House x={0} w={70} top={112} base={184} wall="#5b3f4a" roof="#42303c" />
      <House x={74} w={50} top={122} base={184} wall="#664652" roof="#42303c" boards />
      <House x={236} w={52} top={118} base={184} wall="#664652" roof="#42303c" lit />
      <House x={294} w={58} top={108} base={184} wall="#5b3f4a" roof="#42303c" />
      <rect y={182} width={350} height={18} fill="#4a3440" />
      <Person x={262} y={196} s={0.85} c={DARK} hat="wizard" arm flip />
      <Person x={108} y={196} s={0.8} c={DARK} />
    </>
  );
}

export function WindowLit() {
  return (
    <>
      <rect width={350} height={200} fill="#7c6a86" />
      <path d="M0 30h80M40 44h70M250 26h90" stroke="#927e98" strokeWidth={4} strokeLinecap="round" />
      <rect x={52} y={36} width={246} height={132} fill="#6d5a52" />
      <path d="M40 40 175-6 310 40z" fill="#3a2f3a" />
      <rect x={70} y={74} width={142} height={78} fill={LAMP} stroke={WOOD_DARK} strokeWidth={6} />
      <path d="M118 74v78M165 74v78" stroke={WOOD_DARK} strokeWidth={4} />
      <rect x={232} y={72} width={48} height={96} fill={RED} stroke={WOOD_DARK} strokeWidth={5} />
      <rect x={242} y={84} width={28} height={30} fill={LAMP} />
      <path d="M52 56h246v12H52z" fill={RED} />
      <path d="M130 62h94" stroke={LAMP} strokeWidth={3} strokeDasharray="8 4" />
      <Shelf x={76} y={112} n={2} w={36} />
      <Quill x={134} y={112} s={0.9} />
      <Quill x={150} y={112} s={0.8} c="#c98f6a" />
      <Shelf x={171} y={112} n={2} w={36} />
      <Person x={100} y={164} s={1.05} c="#3a2430" hat="bun" />
      <Person x={188} y={164} s={1.05} c={DARK} hat="wizard" arm flip />
      <rect x={67} y={148} width={148} height={20} fill="#6d5a52" />
      <QuillSign x={330} y={72} />
      <path d="M298 72h32" stroke={DARK_2} strokeWidth={2} />
      <Street y={168} />
      <Glow x={150} y={172} r={70} />
      <Person x={118} y={192} s={0.75} c={DARK_2} hat="wizard" />
      <Person x={144} y={194} s={0.7} c={DARK} hat="wizard" arm />
      <Person x={228} y={193} s={0.75} c={DARK_2} hat="wizard" />
      <Owl x={30} y={84} s={0.8} />
    </>
  );
}

export function Wall() {
  return (
    <>
      <rect width={350} height={200} fill="#d58f62" />
      <circle cx={262} cy={112} r={34} fill="#ffe2a0" />
      <Glow x={262} y={112} r={92} />
      <path d="M0 40h90M50 58h70M180 30h110" stroke="#e6ab7c" strokeWidth={5} strokeLinecap="round" />
      <g fill="#4a3a4c">
        <path d="M0 200V70h14V52l12-20 12 20v18h20V88h18V44l14-24 14 24v52h20v22h26v-14l10-6 10 6v14h20l12 14h148v70z" />
      </g>
      <path d="M84 60h6v10h-6zM22 66h6v10h-6zM60 104h6v10h-6zM100 100h6v10h-6z" fill={LAMP} />
      <path d="M150 108l14 12-6 10M196 124l-10 14" stroke="#d58f62" strokeWidth={3} fill="none" />
      <rect y={150} width={350} height={50} fill="#5d5560" />
      <path d="M0 150h350v5H0z" fill="#786e78" />
      <path d="M20 166h50M96 180h44M170 166h40M250 182h50M300 168h30M30 190h30" stroke="#4e4652" strokeWidth={3} />
      <Candle x={150} y={192} h={12} />
      <Candle x={168} y={194} h={9} />
      <Candle x={186} y={192} h={13} />
      <Candle x={204} y={194} h={8} />
      <path d="M176 148h34v28h-34z" fill={PAPER} />
      <path d="M183 156h20M183 163h14M183 170h18" stroke="#7c3b2c" strokeWidth={2.4} />
      <Person x={118} y={194} s={1.2} c="#3a2430" hat="bun" />
      <Quill x={224} y={192} s={0.8} r={50} />
    </>
  );
}

export function Wand() {
  return (
    <>
      <rect width={350} height={200} fill="#5a5570" />
      <rect x={216} y={18} width={104} height={92} fill="#f0b98a" stroke={WOOD_DARK} strokeWidth={6} />
      <circle cx={268} cy={92} r={18} fill="#ffe2a0" />
      <path d="M219 98h98v9h-98z" fill="#8a5a5a" />
      <path d="M268 18v92M216 62h104" stroke={WOOD_DARK} strokeWidth={4} />
      <path d="M210 126 330 112 350 200H120z" fill="#ffe2a0" opacity={0.12} />
      <rect y={134} width={350} height={66} fill="#8a6148" />
      <path d="M0 134h350v6H0z" fill="#a37a5c" />
      <path d="M20 156h90M140 184h110M260 160h70" stroke="#7a543e" strokeWidth={2} />
      <path d="M92 172 156 160l5-4 2 7 7-2-6 7-70 13z" fill="#2e1f18" />
      <path d="M180 164l7-3 2-6 5 5 50-13 3 5-60 19z" fill="#2e1f18" />
      <path d="M162 158l12 3M168 165l10-6" stroke={GOLD} strokeWidth={1.6} />
      <Glow x={171} y={161} r={18} />
      <Sheet x={36} y={106} w={48} h={36} r={-5} c={PAPER}>
        <path d="M6 9q5-6 9 0t9 0 9 0M6 18q5-6 9 0t9 0 6 0M6 27q5-6 9 0" stroke="#3f6a78" strokeWidth={1.8} fill="none" />
      </Sheet>
      <Bottle x={106} y={140} c={INKS[1]} s={1.7} />
      <Quill x={106} y={118} s={1.2} r={6} />
    </>
  );
}

export function Court() {
  return (
    <>
      <rect width={350} height={200} fill="#23263a" />
      {[0, 1, 2].map((row) => (
        <g key={row}>
          {Array.from({ length: 10 - row }, (_, i) => (
            <Person key={i} x={26 + row * 14 + i * 33} y={56 + row * 26} s={0.62} c={['#3d4260', '#343952', '#2d3147'][row]} hat={i % 3 ? undefined : 'wizard'} />
          ))}
          <rect y={48 + row * 26} width={350} height={16} fill={['#2f3349', '#292d42', '#24283b'][row]} />
        </g>
      ))}
      <path d="M150 0h50l58 200H92z" fill={LAMP} opacity={0.16} />
      <ellipse cx={175} cy={184} rx={74} ry={13} fill={LAMP} opacity={0.22} />
      <Person x={175} y={186} s={1.5} c={DARK} hat="bun" sit />
      <path d="M156 186v-32h5v32M190 186v-32h5v32" fill="#6b4a38" />
      <path d="M262 200v-46h70v46z" fill="#4a3a3a" />
      <path d="M256 150h82v7h-82z" fill="#6b4a38" />
      <path d="M272 150q12-9 25-1 13-8 25 1v-14q-12-8-25 0-13-8-25 0z" fill={PAPER} />
      <path d="M277 141h15M277 145h13M302 141h15M302 145h11" stroke="#7c3b2c" strokeWidth={1.4} />
      <Person x={60} y={194} s={1.6} c="#3a2430" hat="bun" />
    </>
  );
}

export function Harbour() {
  return (
    <>
      <rect width={350} height={200} fill="#e6b98c" />
      <circle cx={70} cy={70} r={20} fill="#ffe9b8" />
      <path d="M100 40h90M16 34h40M130 58h54" stroke="#f0cda4" strokeWidth={5} strokeLinecap="round" />
      <rect y={96} width={220} height={60} fill="#6f97a3" />
      <path d="M14 108h40M80 118h50M20 132h30M120 138h40" stroke="#a3c3c6" strokeWidth={3} strokeLinecap="round" />
      <path d="M96 104h46l-8 11h-30z" fill={DARK_3} />
      <path d="M118 102V66q18 14 17 33h-17zM114 102V74q-11 12-12 25z" fill="#f4ead2" />
      <rect x={196} y={34} width={154} height={134} fill="#f0e2c6" />
      <path d="M188 36h162V22H198z" fill="#b4573c" />
      <rect x={212} y={86} width={66} height={56} fill="#50606e" stroke="#4f7a78" strokeWidth={5} />
      <path d="M212 96h66M212 106h66M212 116h66M212 126h66" stroke="#64768a" strokeWidth={4} />
      <rect x={294} y={84} width={38} height={84} fill="#4f7a78" />
      <path d="M204 70h138l8 14H196z" fill="#4f7a78" />
      <path d="M222 70l-4 14h16l2-14zM254 70v14h16v-14zM288 70l2 14h16l-3-14z" fill="#f4ead2" />
      <path d="M216 46h30v14h-30zM290 46h30v14h-30z" fill="#50606e" />
      <QuillSign x={204} y={58} />
      <g transform="translate(303 110)">
        <rect width={20} height={15} fill={PAPER} />
        <path d="M4 5h12M4 9h8" stroke="#7c3b2c" strokeWidth={1.6} />
      </g>
      <rect y={154} width={350} height={46} fill="#c9a47e" />
      <path d="M0 154h350v5H0z" fill="#a8835f" />
      <path d="M20 174h40M120 186h50M240 180h44" stroke="#b58f69" strokeWidth={3} strokeLinecap="round" />
      <Person x={160} y={186} s={1.35} c={DARK} hat="wizard" />
      <path d="M36 82q6-6 12 0 6-6 12 0M150 78q5-5 10 0 5-5 10 0" stroke={DARK_3} strokeWidth={2} fill="none" />
    </>
  );
}
