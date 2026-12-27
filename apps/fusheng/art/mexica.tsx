import { Glow, Stars, scatter } from './kit';

// Lake turquoise, cochineal red, Maya blue and lime plaster.
const SKY = '#cfe6df';
const DUSK = '#e9b98a';
const LAKE = '#3f9a98';
const LAKE_LIGHT = '#86c6bd';
const LAND = '#d8bf8c';
const LAND_DARK = '#bd9f69';
const LIME = '#f3e9d2';
const LIME_DARK = '#d8c6a2';
const RED = '#b5283a';
const BLUE = '#2f78a8';
const OCHRE = '#dc9a35';
const GREEN = '#55834f';
const DARK = '#2e2224';
const SKIN = '#b67a50';
const PALE = '#e2b591';
const CLAY = '#a85f3c';
const IRON = '#9aa3a8';
const NIGHT = '#22324a';

interface FigureProps {
  x: number;
  y: number;
  s?: number;
  c?: string;
  /** horns = a married woman's hair, braid = a girl, plume = noble, helm = Spaniard, hood = friar, bowl = a man's or student's hair. */
  hat?: 'horns' | 'braid' | 'plume' | 'helm' | 'hood' | 'bowl';
  grey?: boolean;
  sit?: boolean;
  arm?: boolean;
  child?: boolean;
  sword?: boolean;
  flip?: boolean;
}

/** A figure in a tunic with a coloured hem, 40 units tall like `Person`. */
function Figure({ x, y, s = 1, c = LIME, hat = 'horns', grey, sit, arm, child, sword, flip }: FigureProps) {
  const hair = grey ? '#d9d6cf' : DARK;
  const foreign = hat === 'helm' || hat === 'hood';
  const hem = foreign ? c : c === RED ? OCHRE : RED;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {!sit && <path d="M-3.5-8V0M3.5-8V0" stroke={hat === 'helm' ? DARK : foreign ? PALE : SKIN} strokeWidth={3.4} />}
      <path d={sit ? 'M-7-28Q0-32 7-28L14 0H-12z' : 'M-6-28Q0-31 6-28L9-4H-9z'} fill={c} />
      <path d={sit ? 'M-11-5H13L14 0H-12z' : 'M-8.5-8H8.5L9-4H-9z'} fill={hem} />
      {arm && <path d="M5-26 16-33" stroke={foreign ? c : SKIN} strokeWidth={3.6} strokeLinecap="round" />}
      {child && (
        <g>
          <path d="M4-22Q11-26 14-20L12-9H4z" fill={OCHRE} />
          <circle cx={9} cy={-25} r={3.6} fill={SKIN} />
          <path d="M5.4-25Q6-30 9-29T12.6-25Q9-28 5.4-25z" fill={DARK} />
        </g>
      )}
      {sword && <path d="M9-20 24-40M8-24l6 5" stroke={IRON} strokeWidth={2} />}
      <circle cy={-34} r={4.8} fill={foreign ? PALE : SKIN} />
      {hat === 'horns' && <path d="M-5.6-32Q-7-40-4-41L-3-45-0.5-40.5 0.5-40.5 3-45 4-41Q7-38 5-35 0-38-5.6-32z" fill={hair} />}
      {hat === 'braid' && <path d="M5-35Q3-41-1-40-7-39-6-30L-8-18-5-17-3-31Q-2-36 5-35z" fill={hair} />}
      {hat === 'bowl' && <path d="M-5.6-31Q-7-40 0-40T5.4-35Q0-37-3-35L-3.6-30z" fill={hair} />}
      {hat === 'plume' && (
        <>
          <path d="M-4-38Q-16-48-14-58M-2-39Q-7-52-3-62M1-39Q4-52 9-59M3-38Q12-46 17-50" stroke={GREEN} strokeWidth={3} fill="none" strokeLinecap="round" />
          <path d="M-5.6-33Q-6-40 0-40T5.4-35L-3-35z" fill={RED} />
        </>
      )}
      {hat === 'helm' && (
        <>
          <path d="M-4.6-33Q0-24 4.8-32 2-31 0-32z" fill="#a5532f" />
          <path d="M-10-36Q0-39 10-36 6-44 0-45-6-44-10-36z" fill={IRON} />
        </>
      )}
      {hat === 'hood' && <path d="M-6-28Q-8-42 0-41T5-37Q-1-37-2-28z" fill="#7d7166" />}
    </g>
  );
}

const Sky = ({ c = SKY }: { c?: string }) => <rect width={350} height={200} fill={c} />;
const Ground = ({ y = 150, c = LAND, d = LAND_DARK }: { y?: number; c?: string; d?: string }) => (
  <>
    <path d={`M0 ${y}H350V200H0z`} fill={c} />
    <path d={`M0 ${y + 27}Q120 ${y + 20} 220 ${y + 28}T350 ${y + 24}V200H0z`} fill={d} />
  </>
);
const Water = ({ y, c = LAKE, d = LAKE_LIGHT }: { y: number; c?: string; d?: string }) => {
  const r = scatter(28, 5);
  return (
    <>
      <path d={`M0 ${y}H350V200H0z`} fill={c} />
      <path d={Array.from({ length: 14 }, (_, i) => `M${(r[i * 2] * 330).toFixed(0)} ${(y + 7 + r[i * 2 + 1] * (190 - y)).toFixed(0)}h${14 + (i % 3) * 7}`).join('')} stroke={d} strokeWidth={2} />
    </>
  );
};
/** The twin temple: one shrine red, one blue. */
const Temple = ({ x, y, s = 1, c = LIME_DARK, broken }: { x: number; y: number; s?: number; c?: string; broken?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60 0-52-20H-46L-40-40H-34L-29-58H29L34-40H40L46-20H52L60 0z" fill={c} />
    <path d="M-16 0-10-58H10L16 0z" fill={LIME} />
    <path d="M0 0V-58" stroke={c} strokeWidth={3} />
    {!broken && (
      <>
        <path d="M-24-58V-78H-3V-58z" fill={RED} />
        <path d="M3-58V-78H24V-58z" fill={BLUE} />
        <path d="M-17-58v-12h7v12zM10-58v-12h7v12z" fill={DARK} />
      </>
    )}
  </g>
);
const Volcanoes = ({ y = 110, c = '#a9c3c4' }: { y?: number; c?: string }) => (
  <>
    <path d={`M150 ${y}L225 ${y - 52} 300 ${y}zM240 ${y}L300 ${y - 38} 350 ${y - 10}V${y}z`} fill={c} />
    <path d={`M208 ${y - 40}L225 ${y - 52} 242 ${y - 40} 232 ${y - 42} 225 ${y - 36} 217 ${y - 42}z`} fill="#fff" />
  </>
);
const House = ({ x, y, w = 60, h = 40, c = LIME, lit }: { x: number; y: number; w?: number; h?: number; c?: string; lit?: boolean }) => (
  <g>
    <path d={`M${x} ${y}V${y - h}h${w}V${y}z`} fill={c} />
    <path d={`M${x - 3} ${y - h}h${w + 6}v5h${-w - 6}z`} fill={RED} />
    <path d={`M${x + w / 2 - 7} ${y}v-24h14v24z`} fill={lit ? '#f3b451' : DARK} />
  </g>
);
const Jar = ({ x, y, s = 1, c = RED, body = CLAY }: { x: number; y: number; s?: number; c?: string; body?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-7-16Q-13-8-7 0H7Q13-8 7-16z" fill={body} />
    <ellipse cy={-16} rx={8} ry={3} fill={c} />
  </g>
);
const Awning = ({ x, y, w = 90, c = BLUE }: { x: number; y: number; w?: number; c?: string }) => (
  <g>
    <path d={`M${x + 4} ${y}V${y - 62}M${x + w - 4} ${y}V${y - 62}`} stroke="#7a5637" strokeWidth={3} />
    <path d={`M${x - 4} ${y - 60}L${x + 8} ${y - 76}H${x + w - 8}L${x + w + 4} ${y - 60}z`} fill={c} />
  </g>
);
const Mat = ({ x, y, w = 90 }: { x: number; y: number; w?: number }) => (
  <path d={`M${x} ${y}h${w}l8 12H${x - 8}z`} fill={OCHRE} opacity={0.75} />
);
const Pot = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Glow x={0} y={-6} r={42} />
    <path d="M-15 0Q-8-14-3 0 1-16 5 0 10-12 15 0z" fill="#ee8a34" />
    <path d="M-20-28Q-24-8-10-5H10Q24-8 20-28z" fill={DARK} />
    <ellipse cy={-28} rx={20} ry={5} fill={LIME} />
    <path d="M-8-38q-6-8 0-16t0-14M8-38q6-8 0-16" stroke={LIME} strokeWidth={2.4} fill="none" opacity={0.6} />
  </g>
);
const Smoke = ({ x, y, c = '#6b5a58' }: { x: number; y: number; c?: string }) => (
  <g fill={c} opacity={0.6}>
    <circle cx={x} cy={y} r={11} />
    <circle cx={x + 10} cy={y - 18} r={15} />
    <circle cx={x + 26} cy={y - 38} r={20} />
  </g>
);

export const FalseBean = () => (
  <>
    <Sky c={LIME} />
    <Mat x={20} y={150} w={310} />
    <Jar x={62} y={150} s={2.4} />
    <Jar x={116} y={150} s={1.8} c={BLUE} />
    <path d="M176 200Q170 150 200 128 232 112 268 126 300 142 296 200z" fill={SKIN} />
    <path d="M206 132 196 108M226 122 222 98M248 121 252 98" stroke={SKIN} strokeWidth={13} strokeLinecap="round" />
    <path d="M286 168 322 146" stroke={SKIN} strokeWidth={15} strokeLinecap="round" />
    {[[212, 150, -20], [238, 142, 10], [264, 148, 30], [222, 172, 15], [250, 170, -15]].map(([x, y, r]) => (
      <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
        <ellipse rx={11} ry={7} fill="#6b3b26" />
        <path d="M-8 0q8-4 16 0" stroke="#8f5a3c" strokeWidth={2} fill="none" />
      </g>
    ))}
    <Glow x={160} y={96} r={44} c={OCHRE} />
    <g transform="translate(160 96) rotate(-12)">
      <path d="M-19-5Q-16-19 0-19T19-5z" fill="#6b3b26" />
      <path d="M-19 5Q-16 19 0 19T19 5z" fill="#6b3b26" />
      <path d="M-15 5Q-12-3 0-3T15 5z" fill="#fffaf0" />
    </g>
  </>
);

export const BeardedStrangers = () => (
  <>
    <Sky />
    <Volcanoes />
    <Temple x={70} y={128} s={0.9} />
    <Water y={110} />
    <Ground y={138} />
    <Awning x={26} y={170} w={92} />
    <Figure x={74} y={172} s={1.2} hat="braid" />
    <Jar x={48} y={180} />
    <Jar x={100} y={180} c={BLUE} />
    <g fill="#7d4b30">
      <path d="M236 136Q262 126 296 136L304 122 312 104 328 108 324 120 314 126 308 152H236z" />
      <path d="M240 148V182M252 148V182M290 148V182M302 148V182" stroke="#7d4b30" strokeWidth={6} />
      <path d="M236 138q-14 8-10 28" stroke={DARK} strokeWidth={4} fill="none" />
    </g>
    <Figure x={270} y={142} c="#7b3340" hat="helm" />
    <Figure x={164} y={176} s={1.3} c="#7b3340" hat="helm" arm flip />
  </>
);

export const ToxcatlYard = () => (
  <>
    <Sky c={DUSK} />
    <Temple x={175} y={132} s={1.3} />
    <Ground y={132} />
    <path d="M0 146V96H40V146zM310 146V96H350V146z" fill={LIME_DARK} />
    <Figure x={112} y={166} c={BLUE} hat="plume" arm />
    <Figure x={150} y={172} c={OCHRE} hat="plume" flip arm />
    <Figure x={194} y={172} c={RED} hat="plume" arm />
    <Figure x={232} y={166} c={GREEN} hat="plume" flip arm />
    <path d="M164 190V174h22v16z" fill={CLAY} />
    <ellipse cx={175} cy={174} rx={11} ry={3.6} fill={LIME} />
    <Figure x={30} y={186} s={1.2} c={DARK} hat="helm" sword />
    <Figure x={320} y={186} s={1.2} c={DARK} hat="helm" sword flip />
  </>
);

export const SilentHearths = () => (
  <>
    <Sky c="#b9c4c2" />
    <Volcanoes c="#9dadb0" />
    <Ground y={140} c="#c4b596" d="#a99a7b" />
    <House x={14} y={146} w={72} h={48} c="#ddd5c2" />
    <House x={104} y={142} w={62} h={42} c="#ddd5c2" />
    <House x={262} y={146} w={74} h={50} c="#ddd5c2" />
    <Mat x={196} y={164} w={64} />
    <path d="M200 164q10-12 24-10 24 2 36 10z" fill={LIME} />
    <circle cx={204} cy={160} r={6} fill={SKIN} />
    <Figure x={170} y={178} s={1.2} hat="braid" c={BLUE} arm />
    <path d="M190 134h16q-2 9-8 9t-8-9z" fill={CLAY} />
  </>
);

export const LastStand = () => (
  <>
    <Sky c="#d99b74" />
    <Smoke x={50} y={78} />
    <Smoke x={262} y={66} />
    <Temple x={250} y={132} s={0.8} broken c="#a98664" />
    <Water y={132} c="#4b7f80" d="#7ba6a0" />
    <path d="M0 200V104H128V200z" fill="#cdb48a" />
    <path d="M-4 100h136v8H-4z" fill={RED} />
    <Figure x={30} y={100} c={LIME} arm />
    <Figure x={66} y={100} c={OCHRE} hat="braid" arm />
    <Figure x={102} y={100} c={BLUE} arm />
    <g fill={DARK}>
      <circle cx={132} cy={56} r={4} />
      <circle cx={158} cy={74} r={4} />
      <circle cx={172} cy={104} r={4} />
    </g>
    <path d="M178 172h132l-16 16H196z" fill="#6b4a34" />
    <path d="M244 172v-50l34 40z" fill={LIME} />
    <Figure x={214} y={174} s={0.8} c="#7b3340" hat="helm" flip />
    <Figure x={292} y={174} s={0.8} c="#7b3340" hat="helm" flip />
  </>
);

export const LongLine = () => (
  <>
    <Sky c={DUSK} />
    <Smoke x={34} y={74} />
    <Temple x={60} y={112} s={0.7} broken c="#a98664" />
    <Water y={112} />
    <path d="M0 146H350V176H0z" fill={LAND} />
    <path d="M0 170H350V176H0z" fill={LAND_DARK} />
    {[[24, OCHRE], [54, LIME], [84, BLUE]].map(([x, c]) => (
      <Figure key={x} x={x as number} y={166} s={0.9} c={c as string} hat="bowl" />
    ))}
    <Figure x={134} y={170} s={1.2} c="#a9977c" hat="horns" grey />
    <Figure x={164} y={170} s={1.2} c="#8d7758" hat="braid" />
    <Figure x={238} y={170} s={1.25} c="#7b3340" hat="helm" arm flip />
    <Figure x={286} y={168} s={1.2} c={DARK} hat="helm" sword />
    <circle cx={214} cy={128} r={3} fill="#ffd35c" />
  </>
);

export const WhiteWall = () => (
  <>
    <Sky c="#e8dcc0" />
    <path d="M0 0H350V158H0z" fill="#f8f3e4" />
    <path d="M0 158H350V200H0z" fill={LAND_DARK} />
    <path d="M0 136H350V158H0z" fill="#a7a196" />
    <path d="M44 136v22M98 136v22M160 136v22M222 136v22M290 136v22" stroke="#867f74" strokeWidth={2} />
    <path d="M58 146h14v-5h6v9H58zM246 142q8 8 16 0" stroke="#867f74" strokeWidth={2} fill="none" />
    <path d="M150 132Q144 78 176 64 208 78 202 132z" fill={RED} />
    <circle cx={176} cy={50} r={10} fill={PALE} />
    <circle cx={176} cy={50} r={17} fill="none" stroke={OCHRE} strokeWidth={3} />
    <g fill={BLUE}>
      <circle cx={222} cy={122} r={4} />
      <circle cx={230} cy={122} r={4} />
      <circle cx={226} cy={116} r={4} />
      <circle cx={226} cy={128} r={4} />
    </g>
    <circle cx={226} cy={122} r={3} fill={OCHRE} />
    <Figure x={122} y={186} s={1.35} hat="bowl" arm />
    <Figure x={272} y={188} s={1.35} c="#8f8376" hat="hood" flip />
    <Figure x={54} y={188} s={1.35} />
    <Jar x={86} y={190} />
  </>
);

export const PaintedBook = () => (
  <>
    <Sky c={NIGHT} />
    <Stars bottom={70} />
    <path d="M0 0H86V200H0z" fill="#17233a" />
    <Glow x={190} y={118} r={110} />
    <path d="M0 176H350V200H0z" fill="#3a2c2a" />
    {[0, 1, 2, 3].map((i) => (
      <g key={i} transform={`translate(${96 + i * 46} ${i % 2 ? 108 : 100}) skewY(${i % 2 ? -10 : 10})`}>
        <path d="M0 0H46V54H0z" fill={i % 2 ? '#efdcae' : '#e0c893'} />
        <circle cx={23} cy={20} r={10} fill={[RED, BLUE, OCHRE, GREEN][i]} />
        <path d="M14 34h18v6H14z" fill={[GREEN, RED, BLUE, RED][i]} />
        <path d="M6 48h34" stroke={RED} strokeWidth={2} strokeDasharray="4 4" />
      </g>
    ))}
    <Figure x={52} y={188} s={1.6} c="#5a6a80" hat="bowl" arm />
    <Figure x={310} y={188} s={1.6} c={LIME} flip />
  </>
);

export const AskedOld = () => (
  <>
    <Sky />
    <path d="M190 118V70h96v48z" fill={LIME} />
    <path d="M186 70h104v6H186z" fill={RED} />
    <path d="M234 70V42M226 50h16" stroke={DARK} strokeWidth={3} />
    <Ground y={118} />
    <Awning x={24} y={176} w={110} c={RED} />
    <Mat x={26} y={174} w={104} />
    <Figure x={78} y={176} s={1.45} grey sit />
    <Jar x={38} y={184} />
    <Jar x={122} y={184} c={BLUE} />
    <Figure x={190} y={184} s={1.35} c="#f8f3e4" hat="bowl" sit flip />
    <path d="M154 166l22-6 3 14-22 6z" fill="#fffaf0" stroke={DARK} />
    <path d="M176 164 186 142" stroke={DARK} strokeWidth={2} />
    <Figure x={250} y={184} s={1.35} c="#8f8376" hat="hood" flip />
  </>
);

export const LastRed = () => (
  <>
    <Sky c="#4a3c3e" />
    <Glow x={260} y={90} r={110} />
    <path d="M0 150H350V200H0z" fill="#7a5637" />
    <path d="M60 156 78 62H204L214 156z" fill="#f6ecd2" />
    <path d="M140 62 138 156" stroke={LIME_DARK} strokeWidth={2} />
    <g fill="none" stroke={DARK} strokeWidth={2.2}>
      <path d="M88 96H126V76H88zM82 142q12-8 24 0t24 0M82 130q12-8 24 0t24 0" />
      <circle cx={174} cy={84} r={7} />
      <path d="M164 118 168 92H180L186 118zM154 142q14-9 28 0t24 0" />
    </g>
    <Jar x={262} y={164} s={2.6} />
    <path d="M206 142 240 100" stroke={DARK} strokeWidth={3} />
    <path d="M206 142l3-10 5 4z" fill={RED} />
  </>
);

export const FlorencePage = () => (
  <>
    <Sky c="#3a2f33" />
    <path d="M0 160H350V200H0z" fill="#5a4038" />
    <path d="M80 34H270V168H80z" fill="#f6ecd2" />
    <g fill="none" stroke={DARK} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
      <path d="M94 46h72M94 54h66M94 62h70M184 46h72M184 54h60M184 62h70" strokeWidth={1.4} opacity={0.5} />
      <path d="M110 82 122 74 230 75 241 83 110 83M117 84 118 150M234 84 233 150" />
      <circle cx={175} cy={103} r={9} />
      <path d="M167 98 168 90 173 95 178 90 184 98M171 106q4 4 8 0M164 114q11-4 22 1L198 149 152 150z" />
      <path d="M128 134q-6 8 1 15h12q7-7 1-15zM209 134q-6 8 1 15h12q7-7 1-15zM104 151 247 150" />
    </g>
    <Figure x={310} y={196} s={1.7} c={BLUE} hat="braid" flip />
  </>
);

export const RedInWater = () => (
  <>
    <Sky c="#2c2a33" />
    <Glow x={175} y={100} r={150} c="#f6ecd2" />
    <path d="M56 20H294V184H56z" fill="#f6ecd2" />
    <g fill="none" stroke={DARK} strokeWidth={2}>
      <path d="M130 88 138 70H144L150 54H200L206 70H212L220 88zM156 54V40H172V54M178 54V40H194V54" />
      <path d="M72 88H278M72 168q14-9 28 0t28 0 28 0 28 0 28 0 28 0 28 0M72 146q14-9 28 0t28 0M214 146q14-9 28 0t28 0M72 122q14-9 28 0t28 0M214 122q14-9 28 0t28 0" />
      <path d="M94 110h40l-8 9H102zM222 104h40l-8 9H230z" />
    </g>
    <path d="M142 128Q156 114 176 121 200 118 204 134 196 152 172 148 144 150 142 128z" fill={RED} />
  </>
);

export const ThirdBrick = () => (
  <>
    <Sky c="#cfa877" />
    {Array.from({ length: 6 }, (_, r) =>
      Array.from({ length: 7 }, (_, i) => (
        <rect key={`${r}-${i}`} x={i * 58 - (r % 2) * 29} y={r * 32} width={54} height={28} fill={r === 3 && i === 3 ? '#e2bf8a' : (r + i) % 3 ? '#b98a58' : '#ad7e4e'} />
      )),
    )}
    <path d="M145 98v4M199 98v4" stroke={LIME} strokeWidth={2} />
    <path d="M0 184H350V200H0z" fill={LAND_DARK} />
    <Figure x={108} y={192} s={1.8} c={LIME} grey />
    <Figure x={222} y={192} s={1.25} c={RED} hat="braid" arm flip />
  </>
);

export const LaneOfBowls = () => (
  <>
    <Sky c={NIGHT} />
    <Stars />
    <Ground y={134} c="#6d5a4c" d="#54443a" />
    <House x={6} y={140} w={76} h={52} c="#a89a86" lit />
    <House x={98} y={136} w={62} h={44} c="#a89a86" lit />
    <House x={178} y={136} w={62} h={44} c="#a89a86" lit />
    <House x={258} y={140} w={84} h={56} c="#a89a86" lit />
    {[44, 129, 209, 300].map((x) => (
      <Glow key={x} x={x} y={128} r={34} />
    ))}
    {Array.from({ length: 8 }, (_, i) => (
      <path key={i} d={`M${66 + i * 25} 170h16q-1 9-8 9t-8-9z`} fill={i % 2 ? CLAY : OCHRE} />
    ))}
    <Figure x={284} y={192} s={0.95} c={RED} hat="braid" flip />
    <Figure x={310} y={188} s={0.8} c={LIME} hat="bowl" flip />
    <Pot x={30} y={188} s={0.9} />
  </>
);

export const StillOpen = () => (
  <>
    <Sky />
    <Volcanoes y={104} />
    <path d="M30 120V62H78V120z" fill={LIME} />
    <path d="M36 62V40H54V62z" fill={LIME_DARK} />
    <path d="M45 40V26M40 31h10" stroke={DARK} strokeWidth={2.4} />
    <Ground y={118} />
    <Awning x={104} y={178} w={132} c={RED} />
    <Mat x={108} y={174} w={124} />
    <Figure x={170} y={178} s={1.5} c={BLUE} grey sit arm />
    <ellipse cx={198} cy={126} rx={5} ry={3.4} fill="#6b3b26" />
    <Jar x={120} y={184} />
    <Jar x={222} y={184} c={BLUE} />
    <Jar x={246} y={188} c={OCHRE} />
    <Figure x={288} y={182} s={1.3} c={LIME} hat="bowl" flip />
    <Figure x={54} y={182} s={1.3} c={OCHRE} />
    <Figure x={324} y={166} s={0.9} c="#7b3340" hat="helm" />
  </>
);
