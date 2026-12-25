import type { ReactNode } from 'react';
import { Glow, Sheet, Stars, scatter } from './kit';

// Mordor in ash and ember, with one green corner by the lake at the end.
const ASH = '#4a403c';
const ASH_DARK = '#352d2b';
const ROCK = '#2a2423';
const SMOKE = '#6b5a52';
const EMBER = '#d9642c';
const FLAME = '#f2a541';
const PALE = '#b9d6c2';
const ORC = '#7f8a55';
const ORC_DARK = '#5f6a44';
const RAG = '#6e4a35';
const IRON = '#8b8a86';
const BONE = '#e2d8c0';
const NIGHT = '#1c2030';
const WOOD = '#6b4a31';
const SKIN = '#e0b896';

interface OrcProps {
  x: number;
  y: number;
  s?: number;
  c?: string;
  skin?: string;
  helmet?: boolean;
  spear?: boolean;
  whip?: boolean;
  arm?: boolean;
  sit?: boolean;
  /** Eyes shut. */
  asleep?: boolean;
  flip?: boolean;
}

/** An orc with big ears and bent legs, 40 units tall like `Person`. */
function Orc({ x, y, s = 1, c = RAG, skin = ORC, helmet, spear, whip, arm, sit, asleep, flip }: OrcProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {sit ? (
        <path d="M-6-9H9V0H4V-4H-6z" fill={skin} />
      ) : (
        <path d="M-4-12-6-5-4 0M4-12 6-5 5 0" fill="none" stroke={skin} strokeWidth={4} strokeLinejoin="round" />
      )}
      <g transform={sit ? 'translate(0 6)' : undefined}>
        <path d="M-7-27Q0-31 7-27L8-10 4-13 1-9-3-13-8-10z" fill={c} />
        {(arm || whip) && <path d="M5-25 15-34" stroke={skin} strokeWidth={3.6} strokeLinecap="round" />}
        {whip && <path d="M15-34Q30-52 36-34T48-26" fill="none" stroke={BONE} strokeWidth={1.4} />}
        <path d="M-5-34-14-39-6-30zM5-34 14-39 6-30z" fill={skin} />
        <circle cy={-33} r={6.4} fill={skin} />
        {asleep ? (
          <path d="M-4-33h3M1.5-33h3" stroke={ROCK} strokeWidth={1.1} />
        ) : (
          <g fill={FLAME}>
            <circle cx={-2.4} cy={-34} r={1.5} />
            <circle cx={3} cy={-34} r={1.5} />
          </g>
        )}
        <path d="M-2.5-29.5H3.5" stroke={ROCK} strokeWidth={1} />
        {helmet && <path d="M-7.5-35Q-6-43 0-46 6-43 7.5-35z" fill={IRON} />}
      </g>
      {spear && <path d="M11 0V-50" stroke={WOOD} strokeWidth={1.8} />}
      {spear && <path d="M8-49 11-58 14-49z" fill={IRON} />}
    </g>
  );
}

/** A hobbit: small, curly-haired and barefoot. */
function Hobbit({ x, y, s = 0.7, c = ASH, bent }: { x: number; y: number; s?: number; c?: string; bent?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${bent ? 14 : 0})`}>
      <path d="M-3-10V-1H1M4-10V-1H8" fill="none" stroke={SKIN} strokeWidth={3.6} />
      <path d="M-7-28Q0-32 7-28L9-8H-9z" fill={c} />
      <circle cy={-34} r={5.4} fill={SKIN} />
      <path d="M-6-32Q-8-41 0-41T6-34Q2-38-6-32z" fill="#5b3a22" />
    </g>
  );
}

const Sky = ({ c }: { c: string }) => <rect width={350} height={200} fill={c} />;
const Ground = ({ y = 155, c = ROCK }: { y?: number; c?: string }) => <path d={`M0 ${y}Q90 ${y - 6} 180 ${y}T350 ${y - 2}V200H0z`} fill={c} />;
const Peaks = ({ y = 130, c = ASH_DARK }: { y?: number; c?: string }) => (
  <path d={`M0 ${y - 30} 34 ${y - 62} 62 ${y - 30} 104 ${y - 74} 150 ${y - 24} 196 ${y - 58} 236 ${y - 26} 284 ${y - 70} 350 ${y - 28}V200H0z`} fill={c} />
);

/** The mountain with the fire inside. */
const Doom = ({ x, y, s = 1, lit = true }: { x: number; y: number; s?: number; lit?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {lit && <Glow x={0} y={-62} r={52} c={EMBER} />}
    <path d="M-70 0-12-60H12L70 0z" fill={ROCK} />
    {lit && <path d="M-12-60H12L5-44 9-26 0-36-5-22-4-46z" fill={EMBER} />}
  </g>
);

const Tower = ({ x, y, s = 1, c = ROCK, lit = true }: { x: number; y: number; s?: number; c?: string; lit?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-34 0V-44H-22V-78H-10V-118H-14V-126L-8-120-3-134 2-120 9-126V-118H6V-78H20V-44H34V0z" fill={c} />
    {lit && <path d="M-5-108h5v9h-5zM-16-68h5v8h-5zM8-66h5v8H8zM-26-32h5v8h-5zM18-32h5v8h-5z" fill={EMBER} />}
  </g>
);

const Torch = ({ x, y }: { x: number; y: number }) => (
  <g>
    <Glow x={x} y={y - 6} r={34} c={FLAME} />
    <path d={`M${x} ${y}v14`} stroke={WOOD} strokeWidth={3} />
    <path d={`M${x} ${y - 14}q8 9 0 15q-8-6 0-15z`} fill={FLAME} />
  </g>
);

/** Rows of helmets and spears far away. */
const Horde = ({ y, n, seed, c }: { y: number; n: number; seed: number; c: string }) => {
  const r = scatter(n, seed);
  return (
    <g fill={c} stroke={c}>
      {r.map((v, i) => {
        const x = ((i + 0.5) * 350) / n + v * 6;
        return <path key={i} d={`M${x - 6} ${y + 16}v-10q6-9 12 0v10zM${x + 7} ${y + 12}V${y - 14 - v * 8}`} strokeWidth={1.2} />;
      })}
    </g>
  );
};

const Room = ({ children }: { children?: ReactNode }) => (
  <>
    <Sky c={ASH} />
    <path d="M0 40H60M80 40H150M170 40H260M280 40H350M20 80H110M130 80H220M240 80H330M0 120H70M90 120H190M210 120H350" stroke={ASH_DARK} strokeWidth={3} />
    <path d="M0 158H350V200H0z" fill={ROCK} />
    {children}
  </>
);

export const Watchtower = () => (
  <>
    <Sky c="#5a3a33" />
    <path d="M0 34Q80 16 150 30T350 14V0H0z" fill={ASH_DARK} />
    <Peaks y={168} c={ASH} />
    <Doom x={72} y={162} s={1.15} />
    <Tower x={250} y={162} s={1.05} />
    <Ground y={158} />
    <Orc x={138} y={178} s={1.15} helmet spear />
  </>
);

export const LastBridge = () => (
  <>
    <Sky c="#77675c" />
    <path d="M18 120V62H40V78H54V50H72V120zM278 120V70H296V44H318V88H338V120z" fill={SMOKE} />
    <path d="M0 150H350V200H0z" fill="#3e5058" />
    <path d="M20 170h60M120 184h70M240 172h70" stroke="#5c727a" strokeWidth={2} />
    <path d="M0 116H164L156 128 166 136H150Q128 122 106 150H84Q60 122 36 150H0z" fill={ASH} />
    <path d="M350 116H214L222 126 210 136H232Q254 122 274 150H296Q316 124 350 142z" fill={ASH} />
    <path d="M176 146 190 140 194 152 182 158zM198 162 208 158 210 168z" fill={ASH_DARK} />
    <Orc x={138} y={116} s={0.95} helmet arm />
    <Orc x={104} y={116} s={1.1} helmet spear skin={ORC_DARK} />
    <Orc x={66} y={116} s={1.15} whip skin={ORC_DARK} />
    <g transform="translate(248 116)">
      <path d="M-3.5-12V0M3.5-12V0" stroke={NIGHT} strokeWidth={4} />
      <path d="M-7-28Q0-31 7-28L7-9H-7z" fill={NIGHT} />
      <circle cy={-34} r={4.8} fill={SKIN} />
      <path d="M-6-34Q-5-42 0-43T6-34z" fill={IRON} />
      <path d="M-6-24-18-34" stroke={BONE} strokeWidth={2.4} />
    </g>
    <path d="M150 34Q168 18 184 30 200 16 220 30 200 28 188 42 172 28 150 34z" fill={ROCK} />
  </>
);

export const NumberDesk = () => (
  <>
    <Sky c="#24332f" />
    <Glow x={256} y={80} r={96} c={PALE} />
    <Tower x={256} y={158} s={1} c="#8fb3a0" lit={false} />
    <Ground y={156} c="#1b2624" />
    <path d="M44 128H140V136H132V172H124V136H60V172H52V128z" fill={WOOD} />
    <Orc x={86} y={160} s={1.2} skin={ORC_DARK} c={ROCK} />
    <path d="M44 128H140V136H44z" fill={WOOD} />
    <Sheet x={94} y={112} w={32} h={16} c={BONE} />
    <Orc x={182} y={178} s={0.95} flip />
    <Orc x={218} y={180} s={1.15} flip skin={ORC_DARK} />
    <Orc x={256} y={180} s={1.05} flip />
  </>
);

export const LadyshipLarder = () => (
  <>
    <Sky c="#1d1a22" />
    <path d="M0 0H350V40Q290 26 256 48T160 34 70 52 0 36z" fill={ROCK} />
    <path d="M190 30 344 190M344 30 200 196M268 12V200M184 110H350M226 70Q268 88 310 70M214 92Q268 124 322 92M206 124Q268 164 330 124" fill="none" stroke="#8d8a92" strokeWidth={1.2} />
    <g transform="translate(268 128)">
      <path d="M-15-36Q0-52 15-36L12 30Q0 44-12 30z" fill="#c9c5c4" />
      <path d="M-15-14 14-22M-14 0 14-8M-13 14 13 6M-11 26 12 20" stroke="#9a9698" strokeWidth={1.6} />
      <path d="M-8-32-18-38-9-26zM8-32 18-38 9-26z" fill={ORC} />
      <circle cy={-30} r={8.5} fill={ORC} />
      <circle cx={-3} cy={-31} r={2} fill={FLAME} />
      <circle cx={4} cy={-31} r={2} fill={FLAME} />
    </g>
    <Ground y={172} c={ROCK} />
    <Orc x={120} y={182} s={1.2} arm />
    <Torch x={143} y={138} />
    <g fill="#c86a5a">
      <circle cx={48} cy={74} r={3} />
      <circle cx={58} cy={70} r={3.6} />
      <circle cx={69} cy={72} r={3} />
      <circle cx={54} cy={82} r={2} />
      <circle cx={64} cy={82} r={2} />
    </g>
  </>
);

export const HostLeaving = () => (
  <>
    <Sky c="#3c2526" />
    <path d="M246 0H262L258 96H250z" fill={EMBER} opacity={0.75} />
    <Glow x={254} y={30} r={80} c={EMBER} />
    <Peaks y={128} />
    <Tower x={254} y={134} s={0.55} c="#7d9d8d" lit={false} />
    <path d="M0 124H350V200H0z" fill={ASH_DARK} />
    <Horde y={124} n={26} seed={3} c="#1d1817" />
    <Horde y={142} n={21} seed={9} c="#151110" />
    <path d="M0 168H18V158H40V168H60V158H82V168H104V158H126V168H148V158H170V168H350V200H0z" fill={ASH} />
    <Orc x={94} y={170} s={1.2} helmet />
    <Orc x={134} y={172} s={1.05} arm />
  </>
);

export const TwoCaptains = () => (
  <>
    <Room />
    <Torch x={176} y={64} />
    <path d="M150 158V136H202V158z" fill={WOOD} />
    <path d="M160 136v-12h10v12zM182 136v-9h9v9z" fill={IRON} />
    <Orc x={124} y={162} s={1.6} c={ROCK} helmet sit skin={ORC_DARK} />
    <Orc x={228} y={162} s={1.6} c={RAG} sit flip skin="#8a7a4c" />
    <path d="M300 40H350V200H300z" fill={ROCK} />
    <Orc x={304} y={182} s={0.95} flip />
    <Orc x={328} y={186} s={1.1} flip skin={ORC_DARK} />
  </>
);

export const SilverShirt = () => (
  <>
    <Room />
    <Glow x={175} y={84} r={66} c="#e8eef2" />
    <path d="M150 58 164 52Q175 62 186 52L200 58 214 78 202 86 197 78V118H153V78L148 86 136 78z" fill="#dfe6ea" />
    <path d="M156 84h38M156 92h38M156 100h38M156 108h38M158 76h34" stroke="#a9b6bd" strokeWidth={1.4} strokeDasharray="3 2" />
    <Orc x={106} y={172} s={1.7} arm helmet c={ROCK} skin={ORC_DARK} />
    <Orc x={244} y={172} s={1.7} arm flip skin="#8a7a4c" />
    <path d="M20 176 60 168M286 178 332 170" stroke={IRON} strokeWidth={3} />
    <path d="M56 184q8-10 16 0zM280 188q8-10 16 0z" fill={IRON} />
  </>
);

export const SmallTracks = () => (
  <>
    <Sky c="#6d564b" />
    <Peaks y={104} c={ASH} />
    <path d="M0 96Q120 82 210 98T350 90V200H0z" fill="#574a42" />
    <g fill={ROCK}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} transform={`translate(${150 + i * 34} ${176 - i * 13 + (i % 2) * 11}) scale(${1 - i * 0.1}) rotate(70)`}>
          <ellipse rx={5} ry={9} />
          <circle cx={-4} cy={-11} r={1.6} />
          <circle cx={0} cy={-12.5} r={1.8} />
          <circle cx={4} cy={-11} r={1.6} />
        </g>
      ))}
    </g>
    <path d="M20 168 34 140 40 158 54 132 56 170zM286 190 300 168 306 180 320 160 326 192z" fill="none" stroke={ROCK} strokeWidth={2.4} />
    <Orc x={98} y={184} s={1.35} sit />
    <path d="M100 162 140 172" stroke={ORC} strokeWidth={4.5} strokeLinecap="round" />
  </>
);

export const ForcedMarch = () => (
  <>
    <Sky c={NIGHT} />
    <Peaks y={158} c={ASH_DARK} />
    <Doom x={190} y={148} s={1.2} />
    <path d="M0 146H350V200H0z" fill={ASH} />
    <Torch x={42} y={92} />
    <Torch x={318} y={96} />
    <Orc x={48} y={170} s={1.3} helmet spear skin={ORC_DARK} />
    <Orc x={96} y={172} s={1.25} helmet spear />
    <Hobbit x={146} y={174} s={0.92} c="#5b5148" bent />
    <Hobbit x={182} y={174} s={0.92} c="#4b4a52" />
    <Orc x={118} y={186} s={1} />
    <Orc x={228} y={172} s={1.3} helmet spear skin={ORC_DARK} />
    <Orc x={280} y={174} s={1.45} whip flip c={ROCK} skin="#8a7a4c" />
  </>
);

export const VoiceGone = () => (
  <>
    <Sky c="#8a7264" />
    <path d="M0 46Q90 26 180 44T350 30V0H0z" fill={SMOKE} />
    <path d="M150 0H200L212 44H142z" fill="#e9d6a8" opacity={0.75} />
    <g transform="translate(176 134) rotate(24)">
      <Tower x={0} y={0} s={0.72} lit={false} />
    </g>
    <path d="M122 134Q140 112 164 124 190 104 214 122 238 112 252 134z" fill={SMOKE} />
    <path d="M0 144V70H26V54H46V70H66V144zM350 144V70H324V54H304V70H284V144z" fill={ROCK} />
    <path d="M0 134H350V200H0z" fill={ASH} />
    <Orc x={176} y={180} s={1.35} />
    <path d="M206 184q9-13 18 0z" fill={IRON} />
    <Orc x={98} y={164} s={0.95} skin={ORC_DARK} />
    <Orc x={256} y={164} s={0.95} flip />
    <path d="M50 178 92 188M270 186 316 176" stroke={WOOD} strokeWidth={2.4} />
  </>
);

const Hut = ({ x, y, lit = true, smoke }: { x: number; y: number; lit?: boolean; smoke?: boolean }) => (
  <g transform={`translate(${x} ${y})`}>
    {lit && <Glow x={-10} y={-18} r={48} />}
    {smoke && <path d="M18-54Q26-64 18-74T24-94" fill="none" stroke={BONE} strokeWidth={3} opacity={0.6} />}
    <path d="M12-34V-54H22V-30z" fill={ASH} />
    <path d="M-34 0V-30H34V0z" fill={WOOD} />
    <path d="M-42-28 0-54 42-28z" fill="#a58850" />
    <path d="M-20-24h16v13h-16z" fill={lit ? FLAME : ROCK} />
    <path d="M10 0V-23H24V0z" fill={ROCK} />
  </g>
);

const Rows = ({ y, c }: { y: number; c: string }) => (
  <g fill={c}>
    {Array.from({ length: 16 }, (_, i) => (
      <path key={i} d={`M${8 + i * 22} ${y}q-7-8-5-12 5 2 5 8 0-8 5-9 1 6-5 13z`} />
    ))}
  </g>
);

export const LakeField = () => (
  <>
    <Sky c={NIGHT} />
    <Stars />
    <path d="M0 98 60 78 130 96 210 74 350 96V120H0z" fill="#2a3044" />
    <path d="M0 108H350V136H0z" fill="#3f5570" />
    <path d="M40 118h50M150 126h64M240 116h44" stroke="#7088a5" strokeWidth={1.6} />
    <path d="M0 134H350V200H0z" fill="#3a3a2c" />
    <Hut x={268} y={146} />
    <Rows y={164} c="#66794a" />
    <Rows y={194} c="#768b55" />
    <Orc x={84} y={182} s={1.2} sit />
  </>
);

export const NightGardener = () => (
  <>
    <Sky c="#26324a" />
    <Stars bottom={80} />
    <circle cx={292} cy={38} r={15} fill="#f2e6bd" />
    <path d="M0 110H350V130H0z" fill="#48638a" />
    <path d="M0 128H350V200H0z" fill="#3d4630" />
    <Hut x={62} y={140} />
    <Rows y={152} c="#7f9a57" />
    <g>
      <path d="M232 172V98M206 114H258" stroke={WOOD} strokeWidth={4} />
      <path d="M214 108H250L254 142H210z" fill={RAG} />
      <circle cx={232} cy={94} r={10} fill={BONE} />
      <path d="M214 90H250L240 88 236 74H226L222 88z" fill="#a58850" />
    </g>
    <Orc x={286} y={186} s={1.2} flip arm />
    <path d="M0 184H350V200H0z" fill="#2f3725" />
    <path d="M124 180H156Q153 194 140 194T124 180z" fill="#c98a55" />
    <path d="M132 174q-5-8 0-14M146 174q-5-8 0-14" fill="none" stroke={BONE} strokeWidth={1.8} opacity={0.8} />
    <path d="M168 194v-9h6l7 5v4zM186 194v-9h6l7 5v4z" fill={RAG} />
  </>
);

export const NoBossCave = () => (
  <>
    <Sky c="#d8a66a" />
    <circle cx={64} cy={56} r={20} fill="#f7dfa4" />
    <path d="M0 110Q70 80 150 108V200H0z" fill="#8d8a58" />
    <path d="M0 150Q60 140 110 160T220 200H0z" fill="#6f93a0" />
    <path d="M14 166h40M50 184h60" stroke="#a9c5cc" strokeWidth={2} />
    <path d="M124 200Q120 96 176 58T300 26L350 34V200z" fill={ASH} />
    <path d="M190 180Q186 104 246 98T306 180z" fill={ROCK} />
    <path d="M118 178Q220 170 350 178V200H118z" fill="#7b7448" />
    <Glow x={236} y={168} r={40} c={FLAME} />
    <path d="M222 180 250 172M224 172 250 181" stroke={WOOD} strokeWidth={4} />
    <path d="M236 150q12 14 0 25q-12-10 0-25z" fill={FLAME} />
    <Orc x={190} y={184} s={1.15} sit />
    <Orc x={280} y={184} s={1.25} sit flip skin={ORC_DARK} />
    <Orc x={320} y={188} s={1.05} sit asleep flip />
    <Orc x={146} y={186} s={1.1} arm skin="#8a7a4c" />
    <path d="M154 140 157 146 164 143 163 150H151L149 143 155 146z" fill={FLAME} transform="translate(-10 -4)" />
  </>
);

export const NewBoss = () => (
  <>
    <Sky c={ROCK} />
    <path d="M0 0H350V200H0z" fill={ASH_DARK} />
    <path d="M30 0 42 34 54 0zM92 0 100 22 110 0zM238 0 248 30 260 0zM300 0 308 20 318 0z" fill={ROCK} />
    <path d="M0 168H350V200H0z" fill={ROCK} />
    <Torch x={62} y={72} />
    <path d="M142 172V122H208V172zM136 122V84H146V122zM204 122V84H214V122z" fill={WOOD} />
    <Orc x={175} y={160} s={1.6} sit />
    <path d="M194 132Q230 104 226 142T262 160" fill="none" stroke={BONE} strokeWidth={2} />
    <g>
      {[0, 1, 2, 3].map((i) => (
        <Orc key={i} x={258 + i * 24} y={190 - (i % 2) * 6} s={0.62} flip skin={i % 2 ? ORC : ORC_DARK} />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <Orc key={i + 4} x={20 + i * 26} y={190 - (i % 2) * 6} s={0.62} skin={i % 2 ? ORC_DARK : ORC} />
      ))}
    </g>
  </>
);

export const StillOnGuard = () => (
  <>
    <Sky c="#b9c2b4" />
    <circle cx={74} cy={52} r={18} fill="#f3ead0" />
    <path d="M0 120 50 84 96 116 150 76 214 118 350 92V200H0z" fill="#8f9886" />
    <path d="M196 200V96H204V82H220V96H238V82H254V96H272V82H288V96H306V82H322V96H332V200z" fill={SMOKE} />
    <path d="M214 128h20v20h-20zM290 140h18v18h-18z" fill={ASH} />
    <path d="M196 180Q214 150 208 118M332 188Q312 160 322 128" fill="none" stroke="#6f8450" strokeWidth={5} />
    <g stroke={BONE} strokeWidth={1.8}>
      <path d="M250 116v12M255 116v12M260 116v12M265 116v12M247 126 268 118M250 136v12M255 136v12M260 136v12" />
    </g>
    <Orc x={262} y={97} s={1.15} arm flip helmet />
    <path d="M0 176Q80 160 196 184V200H0z" fill="#72805a" />
    <g transform="translate(66 180)">
      <path d="M-3-12V0M4-12V0" stroke={ROCK} strokeWidth={4} />
      <path d="M-7-28Q0-32 7-28L8-8H-8z" fill={EMBER} />
      <circle cy={-34} r={5} fill={SKIN} />
      <path d="M12 0V-34" stroke={WOOD} strokeWidth={2} />
      <ellipse cx={-10} cy={-20} rx={6} ry={8} fill={WOOD} />
    </g>
  </>
);

export const EastwardHouse = () => (
  <>
    <Sky c="#f0d7a0" />
    <circle cx={270} cy={84} r={30} fill="#f9ecc6" />
    <path d="M0 116Q90 96 190 114T350 104V200H0z" fill="#b5a764" />
    <path d="M0 144Q110 128 220 146T350 140V200H0z" fill="#94914f" />
    <path d="M350 118Q250 126 236 150T150 200H196Q240 170 262 152T350 126z" fill="#d9c68e" />
    <path d="M60 168V124H132V168z" fill={WOOD} />
    <path d="M50 126 96 96 142 126z" fill="#7b7448" />
    <path d="M86 168V128H108V168z" fill={ROCK} />
    <path d="M66 134h13v12H66zM115 134h12v12h-12z" fill={FLAME} />
    <Orc x={126} y={182} s={1} arm />
    <g stroke="#6f7a3e" strokeWidth={2}>
      <path d="M20 182v-12M26 184v-16M32 182v-11M300 182v-12M306 184v-16M312 182v-11" />
    </g>
  </>
);
