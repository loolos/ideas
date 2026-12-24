import { Candle, Glow, Sheet, Stars, scatter } from './kit';

// Old print colours: Prussian blue, bone white, madder red, gunpowder grey.
const BLUE = '#2f4568';
const BLUE_DARK = '#22314c';
const WHITE = '#f1eadb';
const RED = '#b23a34';
const GOLD = '#d8ab4a';
const SKIN = '#e3bd9a';
const DARK = '#231f24';
const WOOD = '#6f4c33';
const SMOKE = '#cfc9c2';
const SNOW = '#eef1f3';

interface OfficerProps {
  x: number;
  y: number;
  s?: number;
  coat?: string;
  hat?: 'bicorne' | 'shako' | 'top' | 'none';
  arm?: boolean;
  musket?: boolean;
  cape?: string;
  sit?: boolean;
  grey?: boolean;
  flip?: boolean;
}

/** A figure in coat and breeches, 40 units tall like `Person`. */
function Officer({ x, y, s = 1, coat = BLUE, hat = 'bicorne', arm, musket, cape, sit, grey, flip }: OfficerProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {musket && <path d="M9-46V-4" stroke={DARK} strokeWidth={1.8} />}
      {sit ? <path d="M-5-14H12V0H7V-8H-5z" fill={WHITE} /> : <path d="M-5-16H-1V-5H-5zM1-16H5V-5H1z" fill={WHITE} />}
      {!sit && <path d="M-6-6H0V0H-6zM1-6H7V0H1z" fill={DARK} />}
      {cape && <path d="M-6-29H6L11-5H-11z" fill={cape} />}
      <path d="M-6-29Q0-32 6-29L7-13H-7z" fill={coat} />
      {!cape && (hat === 'bicorne' || hat === 'shako') && <path d="M-4-28 4-15M4-28-4-15" stroke={WHITE} strokeWidth={1.4} />}
      {arm && <path d="M5-27 16-34" stroke={coat} strokeWidth={4} strokeLinecap="round" />}
      <circle cy={-34} r={4.6} fill={SKIN} />
      <path d="M-4.5-33Q-5-39 0-39T4.5-36" fill={grey ? '#dcd8d2' : '#4a3424'} />
      {hat === 'bicorne' && <path d="M-12-36Q0-49 12-36Q0-39-12-36z" fill={DARK} />}
      {hat === 'shako' && <path d="M-5-37-6-48H6L5-37z" fill={DARK} />}
      {hat === 'shako' && <path d="M0-48v-6" stroke={RED} strokeWidth={2.4} />}
      {hat === 'top' && <path d="M-8-37H8v-2H4.5V-49H-4.5V-39H-8z" fill={DARK} />}
    </g>
  );
}

/** A horse facing right, with or without a rider. */
function Horse({ x, y, s = 1, c = '#5b4030', rider, coat, flip }: { x: number; y: number; s?: number; c?: string; rider?: boolean; coat?: string; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-20-20-26 0M-14-18-12 0M12-18 10 0M17-20 24-2" stroke={c} strokeWidth={4.2} strokeLinecap="round" />
      <path d="M-23-30Q0-36 14-32L24-48 31-49 38-38 35-34 28-38 20-18Q0-14-21-17z" fill={c} />
      <path d="M-22-29Q-32-26-31-10" stroke={DARK} strokeWidth={3.4} fill="none" strokeLinecap="round" />
      <path d="M24-48 16-34" stroke={DARK} strokeWidth={3.4} />
      {rider && (
        <g transform="translate(-2 -18)">
          <path d="M-3-14 6-2 4 8" stroke={WHITE} strokeWidth={4.5} fill="none" />
          <Officer x={-1} y={0} coat={coat} sit />
        </g>
      )}
    </g>
  );
}

const Sky = ({ c = '#dcd9cf' }: { c?: string }) => <rect width={350} height={200} fill={c} />;
const Hills = ({ y = 130, c = '#93986f', d = '#7b8159' }: { y?: number; c?: string; d?: string }) => (
  <>
    <path d={`M0 ${y}Q90 ${y - 18} 180 ${y}T350 ${y - 8}V200H0z`} fill={c} />
    <path d={`M0 ${y + 34}Q120 ${y + 20} 220 ${y + 34}T350 ${y + 28}V200H0z`} fill={d} />
  </>
);
const Smoke = ({ x, y, s = 1, c = SMOKE }: { x: number; y: number; s?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c} opacity={0.85}>
    <circle r={10} />
    <circle cx={13} cy={-5} r={13} />
    <circle cx={29} cy={1} r={9} />
  </g>
);
const Cannon = ({ x, y, flip }: { x: number; y: number; flip?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
    <path d="M-22-4 4-16" stroke={WOOD} strokeWidth={5} />
    <path d="M-6-20 30-24V-16L-6-12z" fill="#3d3c40" />
    <circle cx={2} cy={-9} r={9} fill="none" stroke={DARK} strokeWidth={3} />
  </g>
);
const Tricolour = ({ x, y, h = 60 }: { x: number; y: number; h?: number }) => (
  <g>
    <path d={`M${x} ${y}v${-h}`} stroke={WOOD} strokeWidth={2.4} />
    <rect x={x} y={y - h} width={10} height={20} fill={BLUE} />
    <rect x={x + 10} y={y - h} width={10} height={20} fill={WHITE} />
    <rect x={x + 20} y={y - h} width={10} height={20} fill={RED} />
  </g>
);
const Flakes = () => {
  const r = scatter(150, 3);
  return (
    <g fill="#fff">
      {Array.from({ length: 70 }, (_, i) => (
        <circle key={i} cx={(r[i * 2] * 350).toFixed()} cy={(r[i * 2 + 1] * 200).toFixed()} r={i % 3 ? 1.5 : 2.3} />
      ))}
    </g>
  );
};
function Room({ wall = '#b9a88b', floor = '#7c5d42' }: { wall?: string; floor?: string }) {
  return (
    <>
      <rect width={350} height={200} fill={wall} />
      <rect y={150} width={350} height={50} fill={floor} />
      <rect y={146} width={350} height={5} fill="#5a4130" />
    </>
  );
}
const Table = ({ x, y, w }: { x: number; y: number; w: number }) => (
  <path d={`M${x} ${y}h${w}v7H${x}zM${x + 6} ${y + 7}h6v34h-6zM${x + w - 12} ${y + 7}h6v34h-6z`} fill={WOOD} />
);

export function Cairo() {
  return (
    <>
      <Sky c="#f0dcae" />
      <circle cx={290} cy={38} r={15} fill="#e59a48" />
      <g fill="#d3b27a">
        <path d="M196 118V84q24-32 48 0v34zM258 118V44h10v74zM254 58h18v5h-18zM263 32l5 12h-10z" />
        <path d="M150 118V92h40v26zM276 118V88h74v30z" />
      </g>
      <path d="M0 118Q170 108 350 118V200H0z" fill="#dcb878" />
      <path d="M24 162V52h20v110zM70 162V52h20v110zM16 42h82v12H16z" fill="#c6a066" />
      <path d="M30 70h8M30 84h8M30 98h8M76 70h8M76 84h8M76 98h8" stroke="#8a6a3c" strokeWidth={2} />
      <Officer x={132} y={176} s={1.25} coat="#7a5a3e" hat="top" />
      <Sheet x={146} y={134} w={24} h={20} r={-8} />
      <Officer x={214} y={180} s={1.35} />
      <Horse x={292} y={180} s={1.05} rider />
    </>
  );
}

export function Jaffa() {
  return (
    <>
      <Sky c="#dba878" />
      <circle cx={246} cy={98} r={22} fill="#e8814a" />
      <rect y={98} width={350} height={44} fill="#54707f" />
      <path d="M210 110h70M226 120h40M20 112h50" stroke="#e8a874" strokeWidth={2.4} strokeLinecap="round" />
      <path d="M0 138Q170 126 350 142V200H0z" fill="#c69f69" />
      <path d="M0 138V70h22V56h16v14h18v-20h22v30h16v56z" fill="#8f6d4c" />
      <path d="M10 84h6v10h-6zM46 78h6v10h-6zM68 66h6v10h-6z" fill="#5a4230" />
      <Smoke x={34} y={46} c="#6f5a50" />
      <Officer x={152} y={186} s={1.6} />
      <Sheet x={172} y={132} w={20} h={26} r={8} />
      <path d="M234 156l6-3 6 3M262 162l6-3 6 3M286 152l6-3 6 3" stroke="#8a6a44" strokeWidth={2} fill="none" />
    </>
  );
}

export function Brumaire() {
  return (
    <>
      <Sky c="#b8bfca" />
      <rect x={30} y={20} width={290} height={130} fill="#d8cdb6" />
      <path d="M22 14h306v10H22z" fill="#7b8292" />
      {[56, 226, 282].map((x) => (
        <g key={x}>
          <path d={`M${x} 118V56q13-16 26 0v62z`} fill="#46536b" />
          <path d={`M${x + 13} 48v70M${x} 80h26`} stroke={WHITE} strokeWidth={2} />
        </g>
      ))}
      <path d="M126 150V54q24-24 48 0v96z" fill="#2c2a33" />
      <path d="M0 148H350V200H0z" fill="#8c9273" />
      <path d="M280 116h30l8 18-12-6-8 14-8-14z" fill={RED} />
      <circle cx={306} cy={110} r={5} fill={SKIN} />
      {[70, 98, 126].map((x) => (
        <Officer key={x} x={x} y={182} s={1.2} hat="shako" musket />
      ))}
      <Officer x={196} y={186} s={1.35} flip />
      <path d="M232 186v-20h22v20z" fill={RED} />
      <path d="M232 166h22v4h-22z" fill={GOLD} />
    </>
  );
}

export function Register() {
  return (
    <>
      <Room />
      <Tricolour x={300} y={146} h={118} />
      <Table x={92} y={138} w={176} />
      <g>
        <path d="M108 136l8-20h44l4 20z" fill="#fbf5e6" />
        <path d="M118 121h36M117 125h38M115 129h42M114 133h44" stroke="#5a4f48" strokeWidth={1.3} />
        <path d="M196 136l4-20h44l8 20z" fill="#fbf5e6" />
        <path d="M206 121h14" stroke="#5a4f48" strokeWidth={1.3} />
      </g>
      <path d="M178 136v-9h8v9z" fill={DARK} />
      <path d="M182 128Q190 106 200 104" stroke={WHITE} strokeWidth={3} fill="none" />
      <Officer x={60} y={186} s={1.6} />
      <Officer x={296} y={184} s={1.4} hat="top" coat="#3a3640" flip />
    </>
  );
}

export function Austerlitz() {
  return (
    <>
      <Sky c="#e6cfa6" />
      <circle cx={246} cy={62} r={24} fill="#f0a24a" />
      <path d="M0 98h350v14H0z" fill="#e9dcc4" opacity={0.7} />
      <Hills y={118} c="#a7a786" d="#8a8c6c" />
      <path d="M190 160Q250 142 350 150V184Q260 192 200 178z" fill="#dfe9ec" />
      <path d="M226 162l22 6 14-8M286 158l12 12 24-6" stroke="#8fa9b4" strokeWidth={1.8} fill="none" />
      <path d="M240 172h10l-3-6zM304 176h10l-3-6z" fill={DARK} />
      <Smoke x={300} y={106} />
      <Tricolour x={36} y={148} h={70} />
      <Horse x={92} y={182} s={1.35} rider c="#d9d4c9" />
      <Officer x={164} y={186} s={1.2} />
    </>
  );
}

export function Eylau() {
  return (
    <>
      <Sky c="#a9b3bd" />
      <path d="M0 126Q110 112 210 126T350 120V200H0z" fill={SNOW} />
      <path d="M250 122V94h34v28zM258 94l9-32 9 32z" fill="#7f8993" />
      <Cannon x={306} y={138} flip />
      <Smoke x={252} y={116} s={0.8} c="#8b929a" />
      {[196, 214, 232].map((x) => (
        <path key={x} d={`M${x} 152h12l4-4h-14z`} fill="#6b7787" />
      ))}
      <Horse x={98} y={176} s={1.5} rider c="#3a2e2a" />
      <path d="M0 184Q100 168 200 184T350 178V200H0z" fill="#dde3e8" />
      <Flakes />
    </>
  );
}

export function Madrid() {
  return (
    <>
      <Sky c="#1f2230" />
      <Stars n={14} bottom={40} />
      <path d="M0 96h40V76h20v20h36V60h14l8-16 8 16h12v36h60v34H0z" fill="#31354a" />
      <path d="M150 130Q250 66 350 92V200H150z" fill="#6b5a40" />
      <path d="M0 130H350V200H0z" fill="#4a4034" />
      <Glow x={182} y={160} r={88} />
      <rect x={168} y={146} width={28} height={30} fill="#f2d98a" stroke={DARK} strokeWidth={3} />
      {[24, 50, 76].map((x) => (
        <Officer key={x} x={x} y={178} s={1.2} hat="shako" cape="#5e5a55" musket />
      ))}
      <Officer x={134} y={190} s={1.4} />
      <Sheet x={148} y={144} w={16} h={22} r={6} />
      <g transform="translate(262 184) scale(1.25)">
        <path d="M-6-29Q0-32 6-29L7-13H-7z" fill={WHITE} />
        <path d="M-5-14H5V0H1V-9H-1V0H-5z" fill="#9b7b45" />
        <circle cy={-34} r={4.6} fill={SKIN} />
        <path d="M-5-33Q-5-40 0-40T5-33L0-37z" fill={DARK} />
        <path d="M7-14 13-4M13-14 7-4" stroke="#d9dde2" strokeWidth={1.6} />
      </g>
    </>
  );
}

export function Berezina() {
  return (
    <>
      <Sky c="#8f99a6" />
      <path d="M0 100Q100 88 200 100T350 94V120H0z" fill="#d5dbe1" />
      <path d="M20 100V64M40 98V56M300 96V58M324 96V66" stroke="#4d5058" strokeWidth={4} />
      <rect y={114} width={350} height={56} fill="#46596b" />
      <path d="M40 126h30l8 8H36zM230 120h26l6 7h-34zM280 146h34l6 8h-44zM18 152h26l8 8H14z" fill="#d7e0e6" />
      <path d="M88 170 214 108H236L124 178z" fill={WOOD} />
      <path d="M112 162v18M144 146v20M176 130v20M206 116v18" stroke="#4a3222" strokeWidth={4} />
      {[146, 170, 194].map((x, i) => (
        <Officer key={x} x={x + 8} y={150 - i * 12} s={0.62} cape="#6b5a4c" hat="none" flip />
      ))}
      {[232, 246, 262, 276, 292].map((x, i) => (
        <Officer key={x} x={x} y={108 - (i % 2) * 3} s={0.5} cape="#55504e" hat="none" />
      ))}
      <path d="M0 168Q80 156 130 176T350 172V200H0z" fill={SNOW} />
      <Officer x={62} y={190} s={1.5} cape={BLUE_DARK} />
      <path d="M88 188V152" stroke={WOOD} strokeWidth={3} />
      <path d="M88 154q9-12 0-24-9 13 0 24z" fill="#f0a63c" />
      <Glow x={88} y={144} r={26} />
      <Flakes />
    </>
  );
}

export function Laffrey() {
  return (
    <>
      <Sky c="#cfdbe0" />
      <path d="M0 110 60 46 104 92 160 30 220 96 280 52 350 104V130H0z" fill="#8fa0ab" />
      <path d="M60 46l14 15-12 4-12-8zM160 30l18 20-16 4-16-8zM280 52l15 15-13 3-13-7z" fill={SNOW} />
      <Hills y={124} />
      <path d="M150 200Q190 150 172 122" stroke="#d2bd92" strokeWidth={26} fill="none" />
      {[40, 66, 92, 118].map((x) => (
        <Officer key={x} x={x} y={182} s={1.2} hat="shako" musket />
      ))}
      <Officer x={216} y={184} s={1.5} cape="#8d9095" coat="#4c6a50" flip />
      {[276, 302, 328].map((x) => (
        <Officer key={x} x={x} y={164} s={0.9} hat="shako" flip />
      ))}
    </>
  );
}

export function Waterloo() {
  return (
    <>
      <Sky c="#a3a9b0" />
      <path d="M0 26Q60 12 120 26T240 22T350 28V0H0z" fill="#868d97" />
      <path d="M60 34l-6 16M120 32l-6 16M190 34l-6 16M270 34l-6 16" stroke="#c8d0d8" strokeWidth={1.6} />
      <Hills y={116} c="#b7a458" d="#9a8a48" />
      <path d="M246 112V92h40v20zM242 92l24-14 24 14z" fill="#8a5a48" />
      <Smoke x={186} y={102} />
      <Smoke x={292} y={98} s={0.8} />
      <Cannon x={226} y={140} />
      <Table x={34} y={148} w={92} />
      <Sheet x={50} y={134} w={58} h={13} />
      <Officer x={150} y={188} s={1.5} arm />
      <Sheet x={174} y={122} w={15} h={20} r={10} />
      <Officer x={24} y={186} s={1.35} cape="#8d9095" coat="#4c6a50" />
      <Horse x={292} y={186} s={1.15} />
    </>
  );
}

export function RideEnd() {
  const r = scatter(160, 9);
  return (
    <>
      <Sky c="#d99a72" />
      <circle cx={84} cy={98} r={22} fill="#efb06a" />
      <path d="M0 110Q170 96 350 110V200H0z" fill="#c9a24c" />
      <Horse x={206} y={164} s={1.5} />
      <path d={Array.from({ length: 80 }, (_, i) => `M${(r[i * 2] * 350).toFixed()} ${(150 + r[i * 2 + 1] * 50).toFixed()}q2-14 ${i % 2 ? 5 : -5}-26`).join('')} stroke="#e4c36a" strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Officer x={292} y={184} s={1.2} hat="none" coat="#7d6a4c" flip />
      <path d="M152 176q12-13 24 0-12-4-24 0z" fill={DARK} />
    </>
  );
}

export function Memoir() {
  return (
    <>
      <Room wall="#51475a" floor="#3b2f33" />
      <rect x={36} y={28} width={62} height={76} fill="#26304a" />
      <path d="M67 28v76M36 66h62" stroke="#6f6070" strokeWidth={3} />
      <Table x={110} y={140} w={176} />
      <Candle x={260} y={140} h={20} />
      <Officer x={156} y={192} s={1.7} hat="none" coat="#4c4652" grey />
      <rect x={128} y={140} width={150} height={7} fill={WOOD} />
      <Sheet x={186} y={122} w={34} h={18} r={-6} />
      <path d="M222 140v-9h30v9zM226 131v-8h24v8z" fill="#e9dfc8" />
      <path d="M300 186h36v-26h-36zM310 160q8-10 16 0" fill="#7a4b2c" stroke="#7a4b2c" strokeWidth={3} />
      <Sheet x={306} y={146} w={20} h={18} r={8} />
    </>
  );
}

export function Exile() {
  return (
    <>
      <Sky c="#cfe0d8" />
      <path d="M0 96Q60 74 130 90T270 82T350 92V116H0z" fill="#6c8d68" />
      <rect y={108} width={350} height={36} fill="#6fa0ab" />
      <path d="M40 120h50M160 130h60M270 118h40" stroke="#b5d3d6" strokeWidth={2} strokeLinecap="round" />
      <path d="M0 140H350V200H0z" fill="#a4a868" />
      <path d="M196 158V92h120v66zM186 94l70-36 70 36z" fill="#9a6e48" />
      <path d="M206 100h100v42H206z" fill="#35443d" />
      <path d="M220 112q14-8 22 4t20 4 14-8M224 130h30M268 130h22" stroke={WHITE} strokeWidth={2} fill="none" />
      <Officer x={172} y={184} s={1.6} hat="none" coat="#5a5048" grey arm />
      {[72, 100, 128].map((x, i) => (
        <Officer key={x} x={x} y={188} s={0.85} hat="none" coat={[RED, '#5f7f8c', GOLD][i]} />
      ))}
    </>
  );
}

export function Baron() {
  return (
    <>
      <Room wall="#8a3f3c" floor="#5b3a2c" />
      <rect x={122} y={16} width={106} height={116} fill={GOLD} />
      <rect x={131} y={25} width={88} height={98} fill="#3a3a44" />
      <g transform="translate(175 150) scale(2.3)">
        <path d="M-15-12Q-13-27 0-28 13-27 15-12z" fill={BLUE} />
        <circle cy={-36} r={7} fill={SKIN} />
        <path d="M-7-36Q-7-45 0-45T7-36Q3-41-7-36z" fill="#dcd8d2" />
        <path d="M-9-19h2M-5-19h2M-9-15h2M-5-15h2" stroke={GOLD} strokeWidth={2.6} />
      </g>
      <path d="M0 0h54q-10 70-32 142H0zM350 0h-54q10 70 32 142h22z" fill="#5f2a2e" />
      <Officer x={92} y={190} s={1.5} hat="none" coat="#33303a" grey />
      <Officer x={250} y={190} s={0.95} hat="none" coat="#e6c9c4" />
    </>
  );
}

export function HalfPay() {
  return (
    <>
      <Room wall="#a99670" floor="#6d533d" />
      <rect x={40} y={26} width={104} height={84} fill="#5d6c7c" />
      <path d="M92 26v84M40 68h104" stroke={WOOD} strokeWidth={4} />
      <path d="M56 40l-4 12M78 48l-4 12M108 38l-4 12M130 52l-4 12M66 80l-4 12M116 84l-4 12" stroke="#b9c6d2" strokeWidth={1.6} />
      <path d="M232 48h84v5h-84zM232 86h84v5h-84z" fill={WOOD} />
      <path d="M240 48V34h7v14zM256 48V30h8v18zM274 48V36h10v12zM296 48V30h8v18zM244 86V70h10v16zM266 86V68h7v18zM288 86V72h12v14z" fill="#4f6b58" />
      <Officer x={92} y={192} s={1.6} coat="#4a4a58" grey hat="top" />
      <Officer x={262} y={192} s={1.6} coat="#4a4a58" grey flip hat="none" />
      <Table x={114} y={146} w={124} />
      <path d="M134 146v-6h7v6zM148 146v-6h7v6zM162 146v-6h7v6zM182 146v-6h7v6zM182 140v-6h7v6z" fill="#fff" />
      <path d="M206 146l-3-20h20l-3 20z" fill="#c9d6d8" />
    </>
  );
}
