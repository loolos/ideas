import type { ReactNode } from 'react';
import { Candle, Glow, Person, Sheet, Stars, scatter } from './kit';

// Open sea: bright blue, sailcloth, coral red. No character from the manga is drawn.
const SKY = '#bfe3ee';
const SEA = '#2f86a8';
const SEA_DARK = '#1f6484';
const FOAM = '#e8f6f7';
const SAIL = '#fbf3df';
const HULL = '#8a5532';
const HULL_DARK = '#653b22';
const RED = '#d1503c';
const YELLOW = '#f0bd45';
const DARK = '#1f2430';
const SAND = '#ecd49a';
const GREEN = '#4f9560';
const STONE = '#b8b2a6';
const COAT = '#2f5d7c';
const COOK = '#f4efe4';
const CREW = [RED, '#5b8a5a', '#7a5a8a', YELLOW, '#8a5532'];

const Sky = ({ c = SKY }: { c?: string }) => <rect width={350} height={200} fill={c} />;
const Sea = ({ y = 130, c = SEA, d = SEA_DARK, foam = FOAM }: { y?: number; c?: string; d?: string; foam?: string }) => (
  <>
    <rect y={y} width={350} height={200 - y} fill={c} />
    <path d={`M0 ${y + 30}Q22 ${y + 20} 44 ${y + 30}T88 ${y + 30}T132 ${y + 30}T176 ${y + 30}T220 ${y + 30}T264 ${y + 30}T308 ${y + 30}T352 ${y + 30}V200H0z`} fill={d} />
    <path d={`M16 ${y + 10}h36M110 ${y + 14}h44M232 ${y + 9}h40M300 ${y + 18}h34`} stroke={foam} strokeWidth={2.4} strokeLinecap="round" />
  </>
);
const Cloud = ({ x, y, s = 1, c = '#fff' }: { x: number; y: number; s?: number; c?: string }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M-30 0Q-34-12-20-14-16-28 0-24 12-34 22-20 36-20 32 0z" fill={c} />;

/** The crew's own flag: a frying pan where the skull should be, over crossed spatulas. */
const PanFlag = ({ x, y, s = 1, bg = DARK }: { x: number; y: number; s?: number; bg?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0-16Q12-20 22-16T46-16V16Q34 20 24 16T0 16z" fill={bg} />
    <path d="M9-9 37 10M37-9 9 10" stroke="#d9d3c4" strokeWidth={2.6} strokeLinecap="round" />
    <circle cx={23} cy={0} r={9} fill={SAIL} />
    <circle cx={23} cy={0} r={6} fill="#8b8f94" />
    <path d="M23 8v8" stroke={SAIL} strokeWidth={3.4} />
  </g>
);

function Ship({ x, y, s = 1, flag = true, sail = SAIL, hull = HULL, smoke, children }: { x: number; y: number; s?: number; flag?: boolean; sail?: string; hull?: string; smoke?: boolean; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0V-104" stroke={HULL_DARK} strokeWidth={4} />
      {flag && <PanFlag x={0} y={-104} s={0.66} />}
      <path d="M-34-84Q0-76 34-84 42-54 32-28 0-20-32-28-42-54-34-84z" fill={sail} />
      <path d="M-37-56Q0-48 37-56" stroke="#d8ccb0" strokeWidth={2} fill="none" />
      {smoke && <path d="M44-22q-8-14 4-22t2-24" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.85} />}
      {children}
      <path d="M-62-18H-34V-8H40V-22H66L50 16Q46 22 38 22H-40Q-50 22-54 12z" fill={hull} />
      <path d="M-56 2H56" stroke={HULL_DARK} strokeWidth={2.4} />
      <circle cx={-20} cy={9} r={4} fill={YELLOW} />
      <circle cx={6} cy={9} r={4} fill={YELLOW} />
      <circle cx={32} cy={9} r={4} fill={YELLOW} />
    </g>
  );
}

const Island = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60 0Q-40-22 0-22T60 0z" fill={SAND} />
    <path d="M-30-14Q-16-46 8-34 30-44 38-12z" fill={GREEN} />
    <path d="M-36-12Q-34-30-40-44" stroke={HULL} strokeWidth={3.4} fill="none" />
    <path d="M-40-44q-12-6-18 4M-40-44q-4-12-14-10M-40-44q8-12 18-6M-40-44q12-2 14 8" stroke={GREEN} strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);
const Hut = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-20 0V-24H20V0z" fill="#e8d6ac" />
    <path d="M-27-22 0-44 27-22z" fill="#b5803f" />
    <path d="M-6 0V-15H6V0z" fill={HULL_DARK} />
  </g>
);
const Pan = ({ x, y, s = 1, r = 0 }: { x: number; y: number; s?: number; r?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <circle r={14} fill="#33363c" />
    <circle r={10} fill="#565a61" />
    <path d="M13 0H36" stroke="#33363c" strokeWidth={5} strokeLinecap="round" />
  </g>
);
const Crowd = ({ y, n, seed, s = 0.9 }: { y: number; n: number; seed: number; s?: number }) => {
  const r = scatter(n, seed);
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <Person key={i} x={10 + (i * 330) / (n - 1)} y={y + r[i] * 8} s={s} c={CREW[i % 5]} hat={i % 4 === 1 ? 'brim' : i % 4 === 3 ? 'bun' : undefined} />
      ))}
    </>
  );
};
/** Bubbles that rise from the ground of the archipelago. */
const Bubbles = () => {
  const r = scatter(36, 8);
  return (
    <g fill="#fff" fillOpacity={0.35} stroke="#fff" strokeWidth={1.4}>
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={(r[i * 3] * 350).toFixed()} cy={(r[i * 3 + 1] * 150).toFixed()} r={(4 + r[i * 3 + 2] * 10).toFixed(1)} />
      ))}
    </g>
  );
};
const Mangrove = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-14 0Q-8-40-10-84H10Q8-40 16 0z" fill="#a98a62" />
    <path d="M-10-50Q-4-40 9-52M-11-26Q0-16 12-28" stroke="#c9ab7e" strokeWidth={4} fill="none" />
    <path d="M-44-78Q-42-112 0-114T44-78Q20-68 0-76-22-68-44-78z" fill={GREEN} />
  </g>
);

export function Scaffold() {
  return (
    <>
      <Sky c="#a9c3cf" />
      <Cloud x={60} y={44} c="#dfe8ea" />
      <Cloud x={290} y={36} s={1.2} c="#dfe8ea" />
      <path d="M0 150V92h34V70h36v30h28v50zM350 150V84h-40V66h-32v34h-26v50z" fill="#d9cdb8" />
      <path d="M-2 94 17 74 36 94zM32 72 52 50 72 72zM276 68 294 48 312 68zM308 86 330 66 352 86z" fill={RED} />
      <path d="M142 160 154 62h42l12 98M148 120h54M152 92h46M146 144 200 96M204 144 152 96" stroke={HULL_DARK} strokeWidth={4} fill="none" />
      <path d="M138 56h74v8h-74z" fill={HULL} />
      <Person x={175} y={56} s={1} c="#8a2f33" sit />
      <path d="M150 56V20M200 56V20" stroke={DARK} strokeWidth={2.4} />
      <rect y={148} width={350} height={52} fill={STONE} />
      <Crowd y={168} n={16} seed={4} s={0.85} />
      <Crowd y={194} n={11} seed={7} s={1.2} />
    </>
  );
}

export function SetSail() {
  return (
    <>
      <Sky />
      <circle cx={52} cy={42} r={17} fill="#ffe39a" />
      <Cloud x={280} y={50} s={1.1} />
      <Island x={306} y={134} s={0.7} />
      <Sea y={132} />
      <Ship x={160} y={150} s={1.15}>
        <Person x={-46} y={-16} s={0.7} c={COOK} />
        <Person x={52} y={-20} s={0.7} c={COAT} arm />
      </Ship>
      <path d="M88 178q30 10 70 2t70 2" stroke={FOAM} strokeWidth={4} fill="none" strokeLinecap="round" />
    </>
  );
}

export function ReverseMountain() {
  return (
    <>
      <Sky c="#5f7488" />
      <path d="M0 26Q80 10 160 26T350 22V0H0z" fill="#46586b" />
      <path d="M0 200 40 96 96 40 150 24 206 30 268 70 312 120 350 200z" fill="#8c4a3c" />
      <path d="M176 200 Q150 120 168 26H190Q206 120 244 200z" fill={SEA} />
      <path d="M190 190Q172 120 178 40M218 194Q196 120 184 40" stroke={FOAM} strokeWidth={4} fill="none" />
      <path d="M128 200V148h22v52zM256 200v-52h22v52zM122 140h34v10h-34zM250 140h34v10h-34z" fill={STONE} />
      <g transform="rotate(-24 206 150)">
        <Ship x={206} y={152} s={0.62} />
      </g>
      <path d="M0 190Q60 176 120 190T240 190T350 186V200H0z" fill={SEA_DARK} />
      <path d="M30 40l-8 22M70 30l-8 22M300 40l-8 22M330 60l-8 22M20 90l-8 22" stroke="#c4d2dc" strokeWidth={2} />
    </>
  );
}

export function DevilFruit() {
  return (
    <>
      <Sky c="#e6cfa0" />
      <rect width={350} height={120} fill={HULL} />
      <path d="M0 30H350M0 60H350M0 90H350" stroke={HULL_DARK} strokeWidth={2} />
      <circle cx={286} cy={52} r={24} fill={SKY} stroke={YELLOW} strokeWidth={5} />
      <path d="M264 60h44" stroke={SEA} strokeWidth={9} />
      <path d="M0 120H350V200H0z" fill="#b98a55" />
      <Glow x={176} y={112} r={70} c="#d9b6ff" />
      <path d="M126 150h100v10H126zM136 160h8v34h-8zM208 160h8v34h-8z" fill={HULL_DARK} />
      <path d="M148 128q-2-26 28-26t28 26-28 24-28-24z" fill="#7a4fa3" />
      <g stroke="#b893dc" strokeWidth={2.6} fill="none">
        <path d="M158 122q0-8 7-8t6 7-6 4M178 116q0-8 7-8t6 7-6 4M168 138q0-8 7-8t6 7-6 4M188 134q0-7 6-7t5 6-5 4" />
      </g>
      <path d="M176 102q0-12 12-14 2 8-4 11" stroke={GREEN} strokeWidth={3.4} fill="none" />
      <Person x={78} y={192} s={1.55} c={COOK} />
      <Person x={276} y={192} s={1.55} c={COAT} flip />
    </>
  );
}

export function AuctionHall() {
  return (
    <>
      <Sky c="#3a2b3f" />
      <path d="M0 0H70Q60 80 20 130H0zM350 0H280Q290 80 330 130H350z" fill="#8a2f3d" />
      <path d="M110 0 80 130H270L240 0z" fill="#f3dfa0" opacity={0.18} />
      <path d="M50 124H300V146H50z" fill={HULL} />
      <circle cx={175} cy={88} r={36} fill="#bfe3ee" opacity={0.55} stroke="#e6f4f8" strokeWidth={3} />
      <g transform="translate(175 116)">
        <path d="M-8-26Q0-30 8-26L10 0H-10z" fill={YELLOW} />
        <circle cy={-33} r={8} fill="#7fb8c4" />
        <path d="M0-41 5-50 7-39M-8-33l-6-3 5-3M8-33l6-3-5-3" fill="#5a93a3" />
        <circle cx={-3} cy={-33} r={1.4} fill={DARK} />
        <circle cx={3} cy={-33} r={1.4} fill={DARK} />
      </g>
      <Person x={264} y={126} s={1.15} c={RED} hat="brim" arm flip />
      {[36, 84, 132, 180, 228, 276, 324].map((x, i) => (
        <g key={x} fill={i === 2 || i === 3 ? '#efeae0' : '#1e1722'}>
          <circle cx={x} cy={166} r={10} />
          {(i === 2 || i === 3) && <circle cx={x} cy={164} r={15} fill="none" stroke="#efeae0" strokeWidth={2} />}
          <rect x={x - 16} y={176} width={32} height={30} rx={9} />
        </g>
      ))}
    </>
  );
}

export function NewWorld() {
  return (
    <>
      <Sky c="#e2b48d" />
      <Cloud x={66} y={40} c="#f2d6ba" />
      <Cloud x={276} y={34} c="#f2d6ba" s={1.2} />
      <Sea y={132} c="#476f8c" d="#33566f" foam="#d9c2ae" />
      <path d="M194 134q6 22 34 24h84q22-4 34-30V84H214z" fill="#59463f" />
      <path d="M214 84h132v-8H214zM236 132v-14h12v14zM264 132v-14h12v14zM292 132v-14h12v14z" fill={DARK} />
      <path d="M244 76V10M300 76V4" stroke={HULL_DARK} strokeWidth={5} />
      <path d="M222 18Q246 26 270 18 276 44 268 66 246 72 224 66 214 44 222 18zM278 12q22 8 44 0 8 28 0 54-22 6-44 0-8-28 0-54z" fill="#efe9da" />
      <Ship x={88} y={158} s={0.62} />
      <path d="M52 172h70" stroke="#d9c2ae" strokeWidth={3} strokeLinecap="round" />
    </>
  );
}

export function WarScreen() {
  return (
    <>
      <Sky c="#7d9db0" />
      <Mangrove x={28} y={156} s={1.2} />
      <Mangrove x={324} y={156} s={1.2} />
      <rect x={82} y={18} width={186} height={102} rx={5} fill={DARK} />
      <rect x={89} y={25} width={172} height={88} fill="#dfe7ec" />
      <path d="M89 86h172v27H89z" fill="#9fc4d6" />
      <path d="M112 86V58h16v-12h22v12h16v28zM214 90q4 10 18 10h16V76h-34z" fill="#8a96a3" />
      <path d="M156 100 178 78l10 14 12-20 8 26z" fill="#f29a4b" />
      <path d="M178 96l6-10 6 12z" fill="#ffe08a" />
      <path d="M196 60q-8-12 6-16 2-14 16-8 14-4 12 10 8 10-6 14z" fill="#5b6672" />
      <rect y={150} width={350} height={50} fill="#8fae7c" />
      <Bubbles />
      <Crowd y={172} n={15} seed={6} s={0.95} />
      <Crowd y={196} n={11} seed={3} s={1.2} />
    </>
  );
}

export function FlaglessIsland() {
  return (
    <>
      <Sky c="#cfdbe0" />
      <Cloud x={280} y={38} c="#f1f5f6" />
      <Sea y={108} c="#5d8ba0" d="#5d8ba0" />
      <path d="M262 110q4 14 20 14h46q10-2 16-16V84h-82z" fill="#d98aa6" />
      <path d="M302 84V44" stroke={HULL_DARK} strokeWidth={3.4} />
      <path d="M280 48q22 6 44 0 6 16 0 32-22 6-44 0-6-16 0-32z" fill="#fbe3ea" />
      <path d="M0 126Q120 108 230 132T350 160V200H0z" fill={SAND} />
      <Hut x={52} y={140} s={1.1} />
      <Hut x={108} y={134} s={0.9} />
      <path d="M160 176V70" stroke={HULL} strokeWidth={5} />
      <path d="M160 74h9M160 92h6" stroke="#8b8f94" strokeWidth={2.4} />
      <Person x={198} y={190} s={1.45} c="#8a7a5a" stick />
      <Person x={120} y={192} s={1.45} c={COAT} />
      <Person x={84} y={192} s={1.45} c={COOK} />
      <Person x={232} y={190} s={0.85} c={YELLOW} />
      <Person x={254} y={190} s={0.85} c={RED} />
    </>
  );
}

export function CaptainPan() {
  return (
    <>
      <rect width={350} height={200} fill="#8f5d38" />
      <path d="M0 34H350M0 68H350M0 102H350" stroke={HULL_DARK} strokeWidth={2} />
      <circle cx={52} cy={56} r={24} fill="#f2c08a" stroke={YELLOW} strokeWidth={5} />
      <path d="M30 64h44" stroke={SEA} strokeWidth={9} />
      <rect y={150} width={350} height={50} fill="#6b4128" />
      <path d="M206 170h134v9H206zM212 179h7v16h-7zM326 179h7v16h-7z" fill={HULL_DARK} />
      <path d="M240 170q-4-24 36-24h48q14 4 14 24z" fill={RED} />
      <path d="M208 170v-12h34v12z" fill={SAIL} />
      <circle cx={234} cy={148} r={10} fill="#e6bd97" />
      <path d="M223 146q2-12 14-10 9 4 6 10-8-6-20 0z" fill="#d8d4cc" />
      <path d="M212 132h28" stroke={COOK} strokeWidth={7} strokeLinecap="round" />
      <Pan x={196} y={136} s={1.15} r={6} />
      <Person x={148} y={192} s={1.65} c={COAT} />
      <Person x={34} y={192} s={1.3} c={CREW[1]} />
      <Person x={68} y={192} s={1.3} c={CREW[2]} hat="bun" />
      <Person x={100} y={192} s={1.2} c={CREW[3]} />
      <Candle x={300} y={92} h={12} />
      <path d="M280 92h44v5h-44z" fill={HULL_DARK} />
    </>
  );
}

export function SkyVoice() {
  return (
    <>
      <Sky c="#5c7f99" />
      <g fill="none" stroke="#dcebf1" strokeWidth={3} opacity={0.75}>
        <circle cx={258} cy={34} r={14} />
        <circle cx={258} cy={34} r={30} />
        <circle cx={258} cy={34} r={48} />
        <circle cx={258} cy={34} r={68} />
      </g>
      <circle cx={258} cy={34} r={6} fill={YELLOW} />
      <Cloud x={70} y={42} c="#8ba7ba" />
      <Island x={286} y={138} s={0.75} />
      <Sea y={132} c="#2a6684" d="#1d4d68" />
      <Ship x={122} y={158} s={1.05}>
        <Person x={-48} y={-16} s={0.7} c={RED} />
        <Person x={-20} y={-6} s={0.7} c={CREW[1]} />
        <Person x={20} y={-6} s={0.7} c={CREW[2]} />
        <Person x={52} y={-20} s={0.7} c={COAT} />
      </Ship>
    </>
  );
}

export function SeaPrison() {
  return (
    <>
      <rect width={350} height={200} fill="#27333c" />
      <path d="M0 40H350M0 84H350M0 128H350M60 0V40M170 0V40M280 0V40M110 40V84M230 40V84M50 84V128M180 84V128M300 84V128" stroke="#35454f" strokeWidth={2.4} />
      <rect y={160} width={350} height={40} fill="#1b242b" />
      <Glow x={176} y={138} r={48} />
      <path d="M160 150h34v-20h-34z" fill="#10171c" />
      <path d="M166 146q-2-16 12-16t12 16z" fill="#d9a35c" />
      <Person x={92} y={184} s={1.8} c={COAT} sit />
      <path d="M112 142Q140 134 160 142" stroke={COAT} strokeWidth={7} fill="none" strokeLinecap="round" />
      <g stroke="#7d8c96" strokeWidth={6}>
        <path d="M232 0V200M260 0V200M288 0V200M316 0V200M344 0V200" />
      </g>
      <path d="M224 100H350" stroke="#7d8c96" strokeWidth={5} />
      <path d="M20 184q14 10 34 2" stroke="#7d8c96" strokeWidth={3} strokeDasharray="5 3" fill="none" />
    </>
  );
}

export function OtherFlag() {
  return (
    <>
      <Sky c="#2d3550" />
      <Stars n={20} bottom={60} />
      <path d="M0 72Q60 92 116 72T234 72T350 72" stroke={YELLOW} strokeWidth={2} fill="none" />
      {[30, 84, 144, 204, 262, 320].map((x) => (
        <Glow key={x} x={x} y={80} r={15} />
      ))}
      <path d="M0 116H350V124H0z" fill={HULL} />
      {[34, 72, 110, 148].map((x, i) => (
        <Person key={x} x={x} y={116} s={0.8} c={CREW[i]} />
      ))}
      <path d="M22 108h140v6H22z" fill={SAIL} />
      <rect y={150} width={350} height={50} fill="#4a3530" />
      <path d="M190 176v-32h64v32z" fill={HULL} />
      <path d="M190 144 184 118h76l-6 26z" fill={HULL_DARK} />
      <PanFlag x={196} y={146} s={1.2} bg="#3f4657" />
      <Person x={296} y={194} s={1.7} c="#a23b4a" flip />
    </>
  );
}

export function Tavern() {
  return (
    <>
      <rect width={350} height={200} fill="#d9a86a" />
      <path d="M0 40H350M0 80H350M0 120H350" stroke="#c49255" strokeWidth={2} />
      <rect y={156} width={350} height={44} fill="#8a5a38" />
      <path d="M28 26h76v62H28z" fill={SKY} stroke={HULL} strokeWidth={5} />
      <path d="M31 66h70v19H31z" fill={SEA} />
      <path d="M62 66V42l14 18H62z" fill={SAIL} />
      <Pan x={166} y={56} s={1.6} r={-20} />
      <path d="M232 40h92v6h-92zM232 78h92v6h-92z" fill={HULL} />
      <path d="M240 40V22h9v18zM256 40V18h10v22zM274 40V24h8v16zM294 40V20h12v20zM244 78V60h12v18zM264 78V56h9v22zM286 78V62h16v16z" fill={GREEN} />
      <Person x={262} y={150} s={1.7} c={COOK} />
      <path d="M150 132H350V200H150z" fill={HULL} />
      <path d="M144 126H350v9H144z" fill="#a86f45" />
      <path d="M184 126q0-14 14-14t14 14z" fill={SAIL} />
      <path d="M192 108q-4-8 2-14M202 108q-4-8 2-14" stroke="#fff" strokeWidth={2.4} fill="none" />
      {[40, 82, 124].map((x, i) => (
        <Person key={x} x={x} y={190} s={1.3} c={CREW[i]} hat={i === 1 ? 'brim' : undefined} />
      ))}
    </>
  );
}

export function PanCaptain() {
  return (
    <>
      <Sky />
      <Cloud x={70} y={46} />
      <Sea y={106} />
      <Ship x={260} y={132} s={1} smoke />
      <path d="M0 146Q120 128 220 158T350 184V200H0z" fill={SAND} />
      <path d="M138 150h104v8H138zM148 158h6v28h-6zM226 158h6v28h-6z" fill={HULL} transform="translate(-60 10)" />
      <Pan x={128} y={156} s={0.9} r={-8} />
      <Person x={60} y={190} s={1.65} c={COAT} />
      {[196, 224, 252, 284].map((x, i) => (
        <Person key={x} x={x} y={192 - (i % 2) * 5} s={0.85} c={CREW[i]} arm flip />
      ))}
    </>
  );
}

export function StillAtSea() {
  return (
    <>
      <Sky c="#f4c48c" />
      <circle cx={196} cy={112} r={36} fill="#fbe0a0" />
      <Cloud x={60} y={52} c="#f9dcb4" />
      <Cloud x={304} y={38} c="#f9dcb4" s={0.9} />
      <Sea y={128} c="#6a7f9c" d="#4e6485" foam="#fbe0a0" />
      <path d="M178 140h40M170 152h58M184 166h36" stroke="#fbe0a0" strokeWidth={3.4} strokeLinecap="round" />
      <Island x={320} y={132} s={0.6} />
      <Ship x={128} y={142} s={0.62} smoke />
      <path d="M232 70q7-7 13 0 7-7 13 0M264 88q6-6 11 0 6-6 11 0" stroke={DARK} strokeWidth={2} fill="none" />
      <Sheet x={22} y={172} w={22} h={15} r={-12} />
    </>
  );
}
