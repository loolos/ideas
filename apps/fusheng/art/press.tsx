import { Candle, Glow, Sheet, Stars } from './kit';

// Ink black, vellum, rubricator's red and blue, workshop oak.
const VELLUM = '#f6ecd3';
const WALL = '#d9c7a3';
const WALL_DARK = '#c2ab82';
const OAK = '#7b5534';
const OAK_DARK = '#573a24';
const FLOOR = '#a58a62';
const RED = '#b03a2c';
const BLUE = '#30568c';
const GOLD = '#d5a13c';
const INK = '#27221f';
const LEAD = '#8b9094';
const GREEN = '#5c7a56';
const SKIN = '#d9a882';
const STONE = '#b8b0a2';
const NIGHT = '#232a40';
const SEA = '#4f93a0';

interface FigureProps {
  x: number;
  y: number;
  s?: number;
  c?: string;
  /** cap = craftsman, beret = master or rich man, tonsure = monk, veil = woman, none = boy, helm = soldier. */
  hat?: 'cap' | 'beret' | 'tonsure' | 'veil' | 'none' | 'helm';
  apron?: boolean;
  beard?: string;
  arm?: boolean;
  sit?: boolean;
  spear?: boolean;
  lean?: number;
  flip?: boolean;
}

/** A figure in a belted gown, 40 units tall like `Person`. */
function Figure({ x, y, s = 1, c = BLUE, hat = 'cap', apron, beard, arm, sit, spear, lean = 0, flip }: FigureProps) {
  const long = hat === 'tonsure' || hat === 'veil' || hat === 'beret';
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${lean})`}>
      {spear && <path d="M12-56V0" stroke={INK} strokeWidth={1.8} />}
      {!sit && <path d="M-3.5-12V0M3.5-12V0" stroke={INK} strokeWidth={3.6} />}
      <path d={sit ? 'M-7-28Q0-32 7-28L14 0H-12z' : long ? 'M-6-28Q0-31 6-28L9-2H-9z' : 'M-6-28Q0-31 6-28L8-10H-8z'} fill={c} />
      {apron && <path d="M-3-25H5L7-7H-3z" fill={VELLUM} />}
      {arm && <path d="M5-26 16-32" stroke={c} strokeWidth={4} strokeLinecap="round" />}
      <circle cy={-34} r={4.8} fill={SKIN} />
      {beard && <path d="M-3-32Q1-18 5-32 1-30-3-32z" fill={beard} />}
      {hat === 'cap' && <path d="M-5.8-34Q-7-42 0-42T5.4-36z" fill={RED} />}
      {hat === 'beret' && <path d="M-9-37Q-8-45 1-44T8-37Q0-39-9-37z" fill={INK} />}
      {hat === 'tonsure' && <path d="M-5-32Q-6-38-3-38H3Q6-38 5-34L3-36H-3z" fill="#5b4030" />}
      {hat === 'veil' && <path d="M-7-26Q-8-42 0-42T5-36Q-1-37-2-26z" fill={INK} />}
      {hat === 'none' && <path d="M-5.4-32Q-6-40 0-40T5-35Q0-37-5.4-32z" fill="#7a4b2a" />}
      {hat === 'helm' && <path d="M-8-36Q-6-44 0-44T8-36z" fill={LEAD} />}
    </g>
  );
}

const Room = ({ c = WALL, f = FLOOR, y = 152 }: { c?: string; f?: string; y?: number }) => (
  <>
    <rect width={350} height={200} fill={c} />
    <path d={`M0 ${y}H350V200H0z`} fill={f} />
  </>
);
const Press = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-36 0V-104H-26V0zM26 0V-104H36V0z" fill={OAK_DARK} />
    <path d="M-42-104H42V-92H-42zM-36-70H36V-60H-36z" fill={OAK} />
    <path d="M-5-92V-52H5V-92z" fill={LEAD} />
    <path d="M-5-86 5-82M-5-78 5-74" stroke={INK} strokeWidth={1.6} />
    <path d="M0-56 52-64" stroke={OAK_DARK} strokeWidth={4} strokeLinecap="round" />
    <path d="M-17-52H17V-45H-17z" fill={INK} />
    <path d="M-44-34H44V-26H-44z" fill={OAK} />
    <path d="M-20-38H20V-34H-20z" fill={VELLUM} />
    <path d="M-30-26V0H-22V-26zM22-26V0H30V-26z" fill={OAK} />
  </g>
);
/** The sloping case that holds the letters. */
const Case = ({ x, y, w = 80 }: { x: number; y: number; w?: number }) => (
  <g>
    <path d={`M${x + 6} ${y}V${y - 34}M${x + w - 6} ${y}V${y - 34}`} stroke={OAK_DARK} strokeWidth={5} />
    <path d={`M${x} ${y - 30}L${x + 8} ${y - 54}H${x + w + 8}L${x + w} ${y - 30}z`} fill={OAK} />
    <path d={Array.from({ length: Math.floor(w / 13) }, (_, i) => `M${x + 9 + i * 13} ${y - 35}h8M${x + 11 + i * 13} ${y - 42}h8M${x + 13 + i * 13} ${y - 49}h8`).join('')} stroke={LEAD} strokeWidth={3.4} />
  </g>
);
/** Sheets hung up to dry on a line. */
const Line = ({ x = 0, y, n = 5, gap = 34 }: { x?: number; y: number; n?: number; gap?: number }) => (
  <g>
    <path d={`M${x} ${y}H${x + n * gap + 14}`} stroke={OAK_DARK} strokeWidth={1.6} />
    {Array.from({ length: n }, (_, i) => (
      <Sheet key={i} x={x + 10 + i * gap} y={y} w={24} h={30} c={VELLUM} ink={INK} />
    ))}
  </g>
);
const Books = ({ x, y, n, w = 40, seed = 0 }: { x: number; y: number; n: number; w?: number; seed?: number }) => (
  <g>
    {Array.from({ length: n }, (_, i) => (
      <g key={i}>
        <rect x={x + ((i * 5 + seed) % 7)} y={y - (i + 1) * 9} width={w} height={8} fill={[RED, BLUE, OAK, GREEN, GOLD][(i + seed) % 5]} />
        <path d={`M${x + ((i * 5 + seed) % 7) + 4} ${y - (i + 1) * 9 + 4}h${w - 4}`} stroke={VELLUM} strokeWidth={3} />
      </g>
    ))}
  </g>
);
const Window = ({ x, y, c = '#cfe0e2' }: { x: number; y: number; c?: string }) => (
  <g>
    <path d={`M${x} ${y}V${y - 34}q17-22 34 0V${y}z`} fill={c} />
    <path d={`M${x + 17} ${y}V${y - 45}M${x} ${y - 18}h34`} stroke={OAK_DARK} strokeWidth={2} />
  </g>
);
const Gable = ({ x, y, w = 44, h = 60, c = VELLUM, roof = '#a5553c' }: { x: number; y: number; w?: number; h?: number; c?: string; roof?: string }) => (
  <g>
    <path d={`M${x} ${y}V${y - h}h${w}V${y}z`} fill={c} />
    <path d={`M${x - 4} ${y - h}L${x + w / 2} ${y - h - 26} ${x + w + 4} ${y - h}z`} fill={roof} />
    <path d={`M${x} ${y - h + 22}h${w}M${x} ${y - h}l${w / 2} 22 ${w / 2}-22`} stroke={OAK} strokeWidth={2.4} fill="none" />
    <path d={`M${x + w / 2 - 5} ${y}v-18h10v18z`} fill={OAK_DARK} />
  </g>
);
/** One piece of type, seen from the front; the letter is a mirror image. */
const Type = ({ x, y, s = 1, r = 0, d }: { x: number; y: number; s?: number; r?: number; d: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-10-14H10V26H-10z" fill={LEAD} />
    <path d="M-10-14H10V12H-10z" fill="#b9bec1" />
    <path d={d} fill="none" stroke={INK} strokeWidth={3} />
  </g>
);
const R_MIRROR = 'M5 7V-9H-1Q-6-9-6-5T-1-1H5M0-1-6 7';
const E_MIRROR = 'M5-9V7M5-9H-5M5-1H-3M5 7H-5';
const J_MIRROR = 'M-4-9V3Q-4 8 1 8T5 4';
const Fish = ({ x, y, s = 1, c = INK }: { x: number; y: number; s?: number; c?: string }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M-10 0Q0-9 9 0L16-6V6L9 0Q0 9-10 0z" fill={c} />
);

export const SecretShop = () => (
  <>
    <Room />
    <Window x={20} y={88} />
    <Press x={208} y={176} s={1.25} />
    <Line x={66} y={34} n={2} />
    <Figure x={128} y={182} s={1.5} c={GREEN} hat="none" apron />
    <Figure x={302} y={182} s={1.6} c="#6b3f4c" hat="beret" beard="#8d7a66" flip arm />
    <Case x={14} y={184} w={62} />
  </>
);

export const UpsideDown = () => (
  <>
    <Room />
    <Line y={26} n={10} />
    <path d="M34 184 52 92H298L316 184z" fill={OAK} />
    <path d="M62 174 76 102H274L288 174z" fill={INK} />
    {[0, 1, 2, 3, 4].map((i) => (
      <Type key={i} x={98 + i * 38} y={128} s={1.5} r={i === 3 ? 180 : 0} d={[E_MIRROR, J_MIRROR, E_MIRROR, R_MIRROR, E_MIRROR][i]} />
    ))}
    <circle cx={212} cy={122} r={31} fill="none" stroke={RED} strokeWidth={3} />
  </>
);

export const BlankName = () => (
  <>
    <Room c="#cdbb98" />
    <path d="M220 152V58h72v94z" fill="#dfe8e6" />
    <Figure x={256} y={176} s={1.5} c="#4b4650" hat="veil" flip />
    <path d="M0 158H190V200H0z" fill={OAK} />
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${14 + i * 58} ${98 + (i % 2) * 6}) rotate(${i * 5 - 5})`}>
        <path d="M0 0H50V60H0z" fill={VELLUM} />
        <path d="M5 9H45M5 17H42M5 33H45M5 41H39" stroke={INK} strokeWidth={2} />
        <path d="M5 25H16M36 25H45" stroke={INK} strokeWidth={2} />
        <path d="M18 27H34" stroke={RED} strokeWidth={1.4} strokeDasharray="3 2" />
        <circle cx={25} cy={52} r={5} fill={RED} />
      </g>
    ))}
  </>
);

export const TheLawsuit = () => (
  <>
    <Room c="#b9a988" f="#8a7150" />
    <Window x={60} y={90} />
    <Window x={256} y={90} />
    <Figure x={68} y={172} s={1.5} c="#6b2f35" hat="beret" beard="#d8d2c4" arm />
    <Figure x={106} y={172} s={1.45} c={BLUE} hat="cap" />
    <Figure x={176} y={162} s={1.4} c={INK} hat="beret" />
    <path d="M136 200V152H216V200z" fill={OAK} />
    <Sheet x={158} y={140} w={34} h={26} c={VELLUM} ink={INK} />
    <Figure x={262} y={174} s={1.45} c={GREEN} hat="cap" apron flip />
    <Figure x={296} y={174} s={1.45} c="#8a6a4a" hat="cap" apron flip />
    {[0, 1, 2, 3].map((i) => (
      <ellipse key={i} cx={30 + (i % 2) * 3} cy={194 - i * 5} rx={12} ry={4} fill={GOLD} stroke={OAK} />
    ))}
  </>
);

export const TwoNames = () => (
  <>
    <Room c="#4c3b30" f={OAK_DARK} y={166} />
    <Candle x={316} y={166} h={30} />
    <path d="M44 172 58 34H172V172zM172 172V34H284L300 172z" fill={VELLUM} />
    <path d="M172 34V172" stroke={WALL_DARK} strokeWidth={3} />
    <path d="M70 48H100V80H70z" fill={BLUE} />
    <path d="M78 73V55h7q7 0 7 5t-7 5h-7" fill="none" stroke={RED} strokeWidth={4} />
    <path d="M106 52h52M106 62h50M106 72h53M66 92h92M65 102h90M64 112h94M63 122h88M62 132h95M61 142h84" stroke={INK} strokeWidth={3} />
    <path d="M186 48h86M186 58h82M186 68h88" stroke={INK} strokeWidth={3} />
    <path d="M196 92h64M200 102h56M206 112h44" stroke={RED} strokeWidth={3} />
    <path d="M208 122l12-6 12 6" stroke={INK} strokeWidth={2} fill="none" />
    <path d="M206 126l10-4 4 18-10 4zM222 122l10 4-4 18-10-4z" fill={RED} />
  </>
);

export const MainzBurning = () => (
  <>
    <rect width={350} height={200} fill="#3a2430" />
    <Glow x={210} y={110} r={190} c="#ff9a4a" />
    <path d="M176 150V54l14-26 14 26V150z" fill="#4f3336" />
    <Gable x={14} y={156} h={56} c="#6b4a42" roof="#3f2830" />
    <Gable x={92} y={156} h={66} c="#6b4a42" roof="#3f2830" />
    <Gable x={222} y={156} h={58} c="#6b4a42" roof="#3f2830" />
    <Gable x={290} y={156} h={70} c="#6b4a42" roof="#3f2830" />
    {[[114, 72], [244, 80], [312, 66], [36, 86]].map(([x, y]) => (
      <g key={x}>
        <path d={`M${x - 15} ${y + 10}Q${x - 12} ${y - 18} ${x} ${y - 36} ${x + 4} ${y - 14} ${x + 14} ${y - 20} ${x + 18} ${y + 2} ${x + 12} ${y + 10}z`} fill="#f07a2c" />
        <path d={`M${x - 7} ${y + 10}Q${x - 4} ${y - 8} ${x + 2} ${y - 16} ${x + 10} ${y} ${x + 6} ${y + 10}z`} fill="#ffd166" />
      </g>
    ))}
    <path d="M0 156H350V200H0z" fill="#2b1f28" />
    <Figure x={150} y={190} s={1.4} c={GREEN} apron lean={10} />
    <path d="M112 154h26v18h-26z" fill={OAK} />
    <Figure x={268} y={186} s={1.1} c={INK} hat="helm" spear />
    <Figure x={302} y={186} s={1.1} c={INK} hat="helm" spear />
  </>
);

export const HillMonastery = () => (
  <>
    <rect width={350} height={200} fill="#d5e4de" />
    <path d="M0 130 60 50 120 104 190 28 280 110 350 60V200H0z" fill="#9fb3a0" />
    <path d="M0 156Q100 112 206 126L350 120V200H0z" fill={GREEN} />
    <path d="M206 134V84H318V128z" fill={VELLUM} />
    <path d="M200 84 262 62 324 84z" fill="#a5553c" />
    <path d="M286 72V38H306V80z" fill={VELLUM} />
    <path d="M282 38 296 24 310 38z" fill="#a5553c" />
    <path d="M220 130v-20a8 8 0 0 1 16 0v19zM246 129v-20a8 8 0 0 1 16 0v20zM272 129v-20a8 8 0 0 1 16 0v19z" fill={OAK_DARK} />
    <path d="M0 200Q90 158 226 138L240 136Q150 166 120 200z" fill={WALL} />
    <path d="M44 176h44v8H44zM50 176V152h34v24z" fill={OAK} />
    <circle cx={54} cy={186} r={8} fill="none" stroke={INK} strokeWidth={3} />
    <circle cx={80} cy={186} r={8} fill="none" stroke={INK} strokeWidth={3} />
    <path d="M58 152v-13h18v13M67 139v-6" stroke={OAK_DARK} strokeWidth={3} fill="none" />
    <Figure x={112} y={184} s={1.15} c={BLUE} />
    <Figure x={24} y={190} s={1.15} c={RED} hat="none" arm />
    <Figure x={196} y={156} s={0.95} c={INK} hat="tonsure" flip />
  </>
);

export const NoBread = () => (
  <>
    <Room c="#cdb48c" />
    <Window x={158} y={74} />
    <Books x={4} y={196} n={19} seed={1} />
    <Books x={52} y={196} n={15} seed={3} />
    <Books x={262} y={196} n={16} seed={2} />
    <Books x={306} y={196} n={20} seed={4} />
    <Books x={100} y={196} n={5} seed={2} />
    <path d="M156 196V160H250V196z" fill={OAK} />
    <ellipse cx={226} cy={159} rx={15} ry={4} fill={VELLUM} />
    <Sheet x={164} y={150} w={30} h={14} c={VELLUM} ink={INK} />
    <Figure x={204} y={162} s={1.4} c={BLUE} hat="cap" />
  </>
);

export const AngryAtDoor = () => (
  <>
    <rect width={350} height={200} fill="#dcebe8" />
    <path d="M0 0H176V166H0z" fill="#d79a78" />
    <path d="M60 166V74q26-34 52 0v92z" fill={OAK_DARK} />
    <path d="M14 74V46q12-17 24 0v28zM132 74V46q12-17 24 0v28z" fill={VELLUM} />
    <path d="M200 142V72h44v70zM250 142V52h40v90zM298 142V80h52v62z" fill="#e3b391" />
    <path d="M212 96v-10q6-8 12 0v10zM262 80V70q6-8 12 0v10zM314 104V94q6-8 12 0v10z" fill={OAK_DARK} />
    <path d="M176 142H350V200H176z" fill={SEA} />
    <path d="M208 160h26M290 156h34M246 186h40M318 184h22" stroke="#9cc9cc" strokeWidth={2} />
    <path d="M0 162H206V200H0z" fill={STONE} />
    <Figure x={86} y={178} s={1.45} c={GREEN} apron />
    <Figure x={156} y={184} s={1.6} c={INK} hat="tonsure" arm flip />
    <path d="M118 122l18-5 4 17-18 5z" fill={RED} />
  </>
);

export const VeniceShop = () => (
  <>
    <rect width={350} height={200} fill="#f0d3a4" />
    <path d="M0 134V60H46V134zM50 134V44H88V134zM262 134V52H304V134zM308 134V70H350V134z" fill="#d79a78" />
    <path d="M12 86V74q7-9 14 0v12zM62 72V60q7-9 14 0v12zM276 80V68q7-9 14 0v12z" fill={OAK_DARK} />
    <path d="M100 134V32H250V134z" fill={VELLUM} />
    <path d="M94 32H256V24H94z" fill="#a5553c" />
    <path d="M190 134V72h38v62z" fill={OAK_DARK} />
    <path d="M116 112V70h56v42z" fill="#cfe0e2" />
    <path d="M144 70v42M116 90h56" stroke={OAK_DARK} strokeWidth={2} />
    <path d="M92 134H258V146H92z" fill={STONE} />
    <path d="M0 146H350V200H0z" fill={SEA} />
    <path d="M20 160h30M130 158h40M300 162h34M70 190h36M220 192h30" stroke="#9cc9cc" strokeWidth={2} />
    <path d="M226 168Q276 190 336 162 318 188 282 188 244 186 226 168z" fill={INK} />
    <Figure x={278} y={180} s={0.9} c={RED} />
    <Figure x={124} y={142} s={1.1} c={BLUE} beard="#b5aca0" />
    <Figure x={156} y={142} s={0.8} c={GREEN} hat="none" flip arm />
  </>
);

export const LittleFish = () => (
  <>
    <rect width={350} height={200} fill="#3e4a52" />
    <path d="M40 20H226V200H40z" fill={VELLUM} />
    <path d="M58 40h150M58 54h142M58 68h148M58 82h136M58 96h150M58 110h90M58 124h84M58 138h80M58 152h78" stroke={INK} strokeWidth={3.4} />
    <path d="M250 158 312 196" stroke={OAK_DARK} strokeWidth={14} strokeLinecap="round" />
    <circle cx={204} cy={130} r={50} fill="#fffaf0" stroke={GOLD} strokeWidth={7} />
    <Fish x={202} y={131} s={2.3} />
  </>
);

export const HandSign = () => (
  <>
    <rect width={350} height={200} fill="#e9c08d" />
    <path d="M0 0H350V148H0z" fill="#d79a78" />
    <path d="M0 148H350V200H0z" fill={STONE} />
    <path d="M206 148V50h62v98z" fill={OAK_DARK} />
    <Glow x={237} y={100} r={50} />
    <path d="M40 126V66H150V126z" fill="#ffe3a1" />
    <Case x={56} y={150} w={74} />
    <path d="M150 28H202" stroke={INK} strokeWidth={4} />
    <path d="M154 32v8M196 32v8" stroke={INK} strokeWidth={2} />
    <path d="M146 40H204V104H146z" fill={VELLUM} stroke={OAK_DARK} strokeWidth={3} />
    <Type x={175} y={62} s={0.85} d={R_MIRROR} />
    <path d="M156 100Q152 84 164 78L168 70 174 80 186 76 190 84Q194 96 188 100z" fill={SKIN} />
    <Figure x={300} y={186} s={1.5} c={BLUE} beard="#d8d2c4" flip />
  </>
);

export const CrookedR = () => (
  <>
    <rect width={350} height={200} fill="#b9b3a8" />
    <path d={Array.from({ length: 6 }, (_, r) => `M0 ${r * 30 + 24}H350` + Array.from({ length: 6 }, (_, i) => `M${i * 64 + (r % 2) * 32} ${r * 30 - 6}v30`).join('')).join('')} stroke="#a19a8e" strokeWidth={2} />
    <path d="M0 176H350V200H0z" fill="#8a8378" />
    <path d="M96 22 236 16 240 150 98 154z" fill={VELLUM} />
    <path d="M116 78V38h12q14 0 14 10t-14 10h-12M128 58q6 8 18 22" stroke={INK} strokeWidth={6} fill="none" />
    <path d="M158 44h62M158 56h58M158 68h62M116 94h104M116 106h98M116 118h102M116 130h76" stroke={INK} strokeWidth={3.4} />
    <Figure x={288} y={192} s={1.8} c="#6b5a4a" beard="#d8d2c4" flip />
  </>
);

export const LooseSlab = () => (
  <>
    <Room c="#8f8b84" f="#a7a196" y={134} />
    <path d="M30 120V50q22-38 44 0v70zM276 120V50q22-38 44 0v70z" fill="#c9dbe4" />
    <path d="M52 120V34M298 120V34M30 78h44M276 78h44" stroke="#6b6862" strokeWidth={3} />
    <path d="M140 0H160V134H140zM194 0H214V134H194z" fill="#7d7972" />
    <path d="M84 196 112 146H252L282 196z" fill="#cbc5b8" />
    <path d="M182 146 188 170 180 196" stroke="#6b6862" strokeWidth={3} fill="none" />
    <Type x={186} y={166} s={0.6} r={14} d={J_MIRROR} />
    <Figure x={128} y={188} s={1.5} c={BLUE} hat="none" beard="#d8d2c4" sit arm />
    <Candle x={248} y={178} h={16} />
  </>
);

export const BlindTouch = () => (
  <>
    <Room c={NIGHT} f="#4a382c" />
    <Stars bottom={36} />
    <path d="M0 40H350V152H0z" fill="#a58f6c" />
    <Glow x={176} y={92} r={120} />
    <Candle x={270} y={156} h={24} />
    <path d="M94 200V156H292V200z" fill={OAK} />
    <path d="M150 156 156 142H226L232 156z" fill={INK} />
    <path d="M160 147h62M158 152h66" stroke={LEAD} strokeWidth={3} strokeDasharray="4 2" />
    <Figure x={128} y={172} s={1.7} c={BLUE} beard="#e9e4d8" />
    <path d="M136 130 166 144" stroke={BLUE} strokeWidth={7} strokeLinecap="round" />
    <circle cx={169} cy={145} r={4.5} fill={SKIN} />
    <Figure x={52} y={188} s={1.2} c={GREEN} hat="none" apron />
    <Figure x={24} y={184} s={1.1} c={RED} hat="none" apron />
    <Figure x={312} y={188} s={1.25} c="#8a6a4a" hat="cap" apron flip />
    <Figure x={338} y={184} s={1.1} c={GREEN} hat="none" flip />
  </>
);
