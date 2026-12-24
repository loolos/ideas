import { Candle, Glow, Person, Sheet, Sign, scatter } from './kit';

// Woodblock colours: ochre paper, blue-grey brick, cinnabar.
const SKY = '#ead9b4';
const BRICK = '#6f7a70';
const BRICK_DARK = '#57625a';
const ROOF = '#2f3a38';
const RED = '#b8452c';
const WALL_RED = '#9c4a33';
const GROUND = '#c4a672';
const GROUND_DARK = '#b08f5a';
const INK = '#33271d';
const INK_2 = '#4a3b2a';
const INK_3 = '#6b5238';
const WOOD = '#7a5636';
const GREEN = '#6f8460';

const Sky = ({ c = SKY }: { c?: string }) => <rect width={350} height={200} fill={c} />;
const Clouds = ({ c = '#d3b983' }: { c?: string }) => (
  <path d="M12 34h72M40 46h98M214 26h46M226 62h108M4 64h34" stroke={c} strokeWidth={3} strokeLinecap="round" />
);
const Ground = ({ y = 160, c = GROUND, d = GROUND_DARK }: { y?: number; c?: string; d?: string }) => (
  <>
    <path d={`M0 ${y}Q90 ${y - 8} 175 ${y}T350 ${y - 2}V200H0z`} fill={c} />
    <path d={`M0 ${y + 20}Q120 ${y + 10} 220 ${y + 22}T350 ${y + 18}V200H0z`} fill={d} />
  </>
);

function Roof({ x, y, w, h = 20 }: { x: number; y: number; w: number; h?: number }) {
  return (
    <g fill={ROOF}>
      <path d={`M${x - 8} ${y}Q${x + w * 0.16} ${y - 4} ${x + w * 0.22} ${y - h}H${x + w * 0.78}Q${x + w * 0.84} ${y - 4} ${x + w + 8} ${y}Q${x + w / 2} ${y + 4} ${x - 8} ${y}z`} />
      <rect x={x + w * 0.2} y={y - h - 3} width={w * 0.6} height={4} rx={2} />
    </g>
  );
}

function CityWall({ name }: { name?: string }) {
  const r = scatter(140);
  return (
    <g>
      <g fill={BRICK}>
        <rect y={89} width={350} height={75} />
        {Array.from({ length: 24 }, (_, i) => (
          <rect key={i} x={-4 + i * 15} y={82} width={9} height={8} />
        ))}
      </g>
      <path
        d={Array.from({ length: 44 }, (_, i) => `M${(r[i * 3] * 350).toFixed()} ${(98 + r[i * 3 + 1] * 56).toFixed()}h${(7 + r[i * 3 + 2] * 9).toFixed()}`).join('')}
        stroke="#5c675e"
        strokeWidth={1.4}
      />
      <rect x={132} y={80} width={86} height={84} fill={BRICK_DARK} />
      <path d="M158 164v-35a17 17 0 0 1 34 0v35z" fill="#241f1b" />
      <rect x={143} y={56} width={64} height={25} fill={WALL_RED} />
      <path d="M151 63h9v12h-9zM170.500 63h9v12h-9zM190 63h9v12h-9z" fill={SKY} />
      <Roof x={138} y={57} w={74} />
      {name && <Sign x={175} y={85} text={name} />}
    </g>
  );
}

const BareTree = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M0 0V-52M0-28l-15-15M0-36l13-15M0-46l-8-14M-14-42l-8-2M13-51l2-9"
    stroke={INK_2}
    strokeWidth={2.6}
    fill="none"
    strokeLinecap="round"
  />
);

const Fields = () => (
  <g stroke="#94884f" strokeWidth={1.4} fill="none">
    <path d="M0 150 90 132M0 164 130 136M10 178 176 140M350 150 262 132M350 166 226 138" />
  </g>
);

/** Inside a room: back wall, floor and an optional lattice window. */
function Room({ wall = '#dcc594', floor = '#a5814f', lattice, night }: { wall?: string; floor?: string; lattice?: number; night?: boolean }) {
  return (
    <>
      <rect width={350} height={200} fill={wall} />
      <rect y={148} width={350} height={52} fill={floor} />
      <rect y={145} width={350} height={4} fill={night ? '#241d1a' : WOOD} />
      {lattice !== undefined && (
        <g transform={`translate(${lattice} 34)`}>
          <rect width={78} height={62} fill={night ? '#2b3c50' : '#f4e8c6'} />
          {night && <circle cx={54} cy={20} r={9} fill="#efe4c4" />}
          <path d="M0 0h78v62H0zM19.500 0v62M39 0v62M58.500 0v62M0 20.600h78M0 41.300h78" stroke={night ? '#1d1715' : WOOD} strokeWidth={3} fill="none" />
        </g>
      )}
    </>
  );
}

const Desk = ({ x, y, w, c = WOOD, d = '#5b3f27' }: { x: number; y: number; w: number; c?: string; d?: string }) => (
  <g>
    <rect x={x} y={y} width={w} height={7} rx={2} fill={c} />
    <path d={`M${x + 5} ${y + 7}h7v32h-7zM${x + w - 12} ${y + 7}h7v32h-7z`} fill={d} />
  </g>
);

export function Exam() {
  return (
    <>
      <rect width={350} height={200} fill="#d9bf8c" />
      <rect y={128} width={350} height={72} fill="#b3925f" />
      <path d="M125 128 88 200M225 128l37 72M175 128v72" stroke="#a07f4d" strokeWidth={1.5} />
      <rect x={128} y={60} width={94} height={70} fill="#c89a5a" />
      <path d="M150 130V84h50v46z" fill="#7d2f1f" />
      <path d="M138 130h74v6h-74zM130 136h90v6h-90z" fill="#8f7a55" />
      <Person x={175} y={128} s={0.95} c="#c9962f" hat="official" sit />
      <rect width={350} height={26} fill={ROOF} />
      <path d="M0 26h350v7H0z" fill={WALL_RED} />
      <Sign x={175} y={38} text="集英殿" bg="#2f3a38" fg="#e8cf95" />
      {[18, 84, 252, 318].map((x) => (
        <g key={x}>
          <rect x={x} y={33} width={14} height={112} fill={RED} />
          <rect x={x - 3} y={143} width={20} height={7} fill="#8f7a55" />
        </g>
      ))}
      {[
        [64, 160, 0.72],
        [124, 160, 0.72],
        [226, 160, 0.72],
        [286, 160, 0.72],
        [36, 190, 0.95],
        [112, 192, 0.95],
        [238, 192, 0.95],
        [314, 190, 0.95],
      ].map(([x, y, s]) => (
        <g key={`${x}`}>
          <Person x={x} y={y} s={s} c={INK_2} hat="bun" sit />
          <rect x={x - 17 * s} y={y - 6} width={34 * s} height={4} fill={WOOD} />
          <rect x={x - 6 * s} y={y - 8} width={12 * s} height={2.5} fill="#fbf3dc" />
        </g>
      ))}
      <Person x={175} y={194} s={1.15} c={RED} hat="bun" sit />
      <rect x={152} y={186} width={46} height={5} fill="#5b3f27" />
      <rect x={165} y={183} width={20} height={3} fill="#fbf3dc" />
    </>
  );
}

export function Notice() {
  return (
    <>
      <Sky c="#dfd6bd" />
      <Clouds c="#c9bd9c" />
      <path d="M0 122Q70 92 140 120T350 112V200H0z" fill="#a9a780" />
      <Fields />
      <Ground y={158} />
      <g>
        <path d="M196 170V84M286 170V84" stroke="#5b3f27" strokeWidth={7} />
        <Roof x={186} y={84} w={110} h={16} />
        <rect x={204} y={90} width={74} height={50} fill={WOOD} />
        <Sheet x={214} y={94} w={54} h={42} />
        <Sign x={241} y={97} text="青苗" bg="#fbf3dc" fg={RED} />
      </g>
      <Person x={308} y={174} s={1.05} c={RED} hat="official" />
      <Person x={34} y={178} s={1.05} c={INK} hat="straw" stick />
      <Person x={62} y={172} s={0.95} c={INK_2} hat="straw" />
      <Person x={86} y={176} s={1} c={INK_3} hat="bun" />
      <Person x={106} y={178} s={0.6} c={INK_2} />
      <Person x={130} y={170} s={0.9} c={INK_2} pack hat="straw" />
      <BareTree x={12} y={150} s={0.8} />
    </>
  );
}

export function March() {
  const r = scatter(60, 23);
  return (
    <>
      <Sky />
      <Clouds />
      <circle cx={52} cy={52} r={17} fill={RED} />
      <path d="M0 118Q80 88 170 112T350 104V200H0z" fill="#b9a878" />
      <g transform="translate(262 66) scale(.42)">
        <CityWall />
      </g>
      <path d="M0 134Q120 118 350 126V200H0z" fill={GROUND} />
      <path d="M300 128Q220 142 120 168T0 200H190Q240 160 318 130z" fill="#dcc48f" />
      {Array.from({ length: 24 }, (_, i) => {
        const t = i / 23;
        const x = 292 - t * 214 + (r[i] - 0.5) * 26 * t;
        const y = 134 + t * 50 + (r[i + 24] - 0.5) * 12 * t;
        return <Person key={i} x={x} y={y} s={0.22 + t * 0.72} c={[INK, INK_2, INK_3][i % 3]} hat={i % 3 ? 'straw' : 'bun'} stick={i % 5 === 0} lean={6} />;
      })}
      <path d="M126 176V112" stroke={INK} strokeWidth={2.4} />
      <path d="M127 113h34l-6 10 6 10h-34z" fill="#fbf3dc" />
      <Sign x={141} y={115} text="冤" bg="#fbf3dc" fg={RED} />
      <Person x={36} y={188} s={1.1} c={RED} hat="official" />
    </>
  );
}

export function Market() {
  return (
    <>
      <Sky c="#e6d4ab" />
      <rect x={0} y={92} width={130} height={70} fill="#b98b57" />
      <Roof x={-20} y={94} w={150} h={26} />
      <rect x={12} y={106} width={34} height={56} fill="#5b3f27" />
      <rect x={62} y={108} width={52} height={28} fill="#5b3f27" />
      <Sign x={134} y={84} text="茶" size={18} bg={RED} fg="#f4e8c6" />
      <path d="M134 78v8" stroke={INK} strokeWidth={2} />
      <rect x={176} y={66} width={174} height={96} fill={WALL_RED} />
      <Roof x={170} y={68} w={190} h={30} />
      <Sign x={264} y={74} text="市易务" bg={ROOF} fg="#e8cf95" />
      <rect x={196} y={102} width={138} height={60} fill="#33271d" />
      <Person x={286} y={152} s={1} c="#c9962f" hat="official" />
      <rect x={190} y={134} width={150} height={28} fill={WOOD} />
      <path d="M190 134h150v5H190z" fill="#a5814f" />
      <g fill="#c9962f" stroke="#7a5c1a">
        <circle cx={222} cy={130} r={4} />
        <circle cx={230} cy={130} r={4} />
        <circle cx={226} cy={124} r={4} />
      </g>
      <Ground y={162} />
      {[
        [150, 158],
        [170, 158],
        [160, 142],
      ].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <rect x={x} y={y} width={19} height={16} fill="#d8bd80" stroke={WOOD} />
          <path d={`M${x} ${y}l19 16M${x + 19} ${y}l-19 16`} stroke={WOOD} />
        </g>
      ))}
      <Person x={128} y={180} s={1.1} c={INK} hat="bun" arm />
      <Person x={90} y={182} s={1.1} c={RED} hat="official" />
      <Person x={218} y={184} s={1} c={INK_2} hat="straw" pack />
      <Person x={246} y={186} s={1} c={INK_3} hat="bun" />
      <Person x={24} y={186} s={1} c={INK_2} pole />
    </>
  );
}

export function Gate() {
  return (
    <>
      <Sky />
      <circle cx={292} cy={42} r={19} fill={RED} />
      <Clouds />
      <CityWall name="安上门" />
      <Ground />
      <path d="M20 190l14-6 8 5M250 192l12-7 14 4M130 193l10-5" stroke="#8d6f42" strokeWidth={1.2} fill="none" />
      <BareTree x={322} y={170} />
      <Person x={196} y={163} s={0.62} c={INK_2} />
      <Person x={212} y={165} s={0.66} c={INK_3} stick />
      <Person x={229} y={167} s={0.72} c={INK_2} hat="straw" />
      <Person x={120} y={170} s={0.8} c={INK_3} pack lean={9} />
      <Person x={98} y={174} s={0.9} c={INK} stick hat="straw" lean={9} />
      <Person x={80} y={175} s={0.5} c={INK_3} />
      <Person x={52} y={184} s={1.08} c={INK} pole lean={7} />
      <Person x={256} y={180} s={1} c={INK} pack lean={-7} />
      <Person x={272} y={181} s={0.58} c={INK_2} lean={-4} />
    </>
  );
}

export function Ledger() {
  return (
    <>
      <Room lattice={20} />
      <rect x={252} y={30} width={78} height={118} fill={WOOD} />
      {[42, 68, 94, 120].map((y, row) => (
        <g key={y}>
          <rect x={258} y={y - 8} width={66} height={22} fill="#4b3421" />
          {Array.from({ length: 7 }, (_, i) => (
            <rect key={i} x={260 + i * 9} y={y - 5 + ((i + row) % 3)} width={7} height={18 - ((i + row) % 3)} fill={['#d8bd80', '#9fae9a', '#c98f5b'][(i + row) % 3]} />
          ))}
        </g>
      ))}
      <Person x={184} y={150} s={1.3} c={RED} hat="official" />
      <Desk x={120} y={128} w={120} />
      <g fill="#fbf3dc" stroke="#b79a68">
        <rect x={206} y={121} width={28} height={7} />
        <rect x={208} y={114} width={26} height={7} />
        <rect x={205} y={107} width={28} height={7} />
      </g>
      <g fill="#c9962f" stroke="#7a5c1a">
        <circle cx={140} cy={124} r={4} />
        <circle cx={149} cy={124} r={4} />
        <circle cx={144.500} cy={117} r={4} />
      </g>
      <Person x={74} y={186} s={1.25} c={INK} hat="bun" arm />
      <Person x={28} y={190} s={1.15} c={INK_3} hat="straw" lean={-5} />
    </>
  );
}

export function Poem() {
  return (
    <>
      <Room wall="#4b3d35" floor="#33271f" lattice={228} night />
      <Glow x={150} y={104} r={92} />
      <Person x={96} y={176} s={1.6} c="#1f1814" hat="bun" sit />
      <Desk x={70} y={138} w={156} c="#8a6239" d="#4a3320" />
      <Candle x={150} y={138} h={22} />
      <Sheet x={172} y={106} w={40} h={30} r={6}>
        <path d="M34 5v20M28 5v16M22 5v20M16 5v13M10 5v18" stroke={INK} strokeWidth={2} strokeDasharray="4 2" />
      </Sheet>
      <rect x={262} y={158} width={64} height={30} rx={2} fill="#7d4a2c" />
      <path d="M262 158l8-24h64l-8 24z" fill="#5e351f" />
      <path d="M276 156l6-10h20l-4 10z" fill="#fbf3dc" />
      <rect x={290} y={166} width={9} height={9} fill="#c9962f" />
    </>
  );
}

export function FiveDays() {
  return (
    <>
      <Sky c="#efe0b8" />
      <circle cx={48} cy={44} r={17} fill={RED} />
      <path d="M0 128Q90 104 175 124T350 116V200H0z" fill="#d6b457" />
      <path d={Array.from({ length: 34 }, (_, i) => `M${i * 10 + 4} 158q${i % 2 ? 4 : -4}-12 0-24`).join('')} stroke="#a98327" strokeWidth={2} fill="none" />
      <rect x={196} y={76} width={140} height={86} fill="#e9dcb9" />
      <rect x={244} y={98} width={46} height={64} fill="#5b3f27" />
      <Roof x={190} y={78} w={152} h={28} />
      <Sign x={267} y={82} text="县衙" bg={ROOF} fg="#e8cf95" />
      <Ground y={160} />
      <path d="M58 82h128" stroke={INK_2} strokeWidth={3} />
      <path d="M58 82v84M186 82v84" stroke={INK_2} strokeWidth={4} />
      {['一', '二', '三', '四', '五'].map((d, i) => (
        <g key={d}>
          <path d={`M${74 + i * 24} 82v8`} stroke={INK_2} />
          <Sign x={74 + i * 24} y={90} text={d} bg={i < 4 ? '#c9b98f' : RED} fg={i < 4 ? '#7a6a4a' : '#fbf3dc'} vertical />
        </g>
      ))}
      <Person x={222} y={182} s={1.15} c={RED} hat="official" arm flip />
      <Person x={40} y={184} s={1.05} c={INK} hat="straw" stick />
      <Person x={96} y={180} s={1} c={INK_2} hat="straw" />
      <Person x={124} y={184} s={1.05} c={INK_3} hat="straw" pack />
      <Person x={320} y={184} s={1} c={INK_2} hat="official" />
    </>
  );
}

export function Accuse() {
  return (
    <>
      <Room wall="#b9a57c" floor="#7e6540" />
      <path d="M205 0 350 60V148H150z" fill="#d9c593" opacity={0.55} />
      {[30, 300].map((x) => (
        <rect key={x} x={x} width={20} height={150} fill={WALL_RED} />
      ))}
      <path d="M236 184 316 148H190z" fill="#574326" opacity={0.5} />
      <path d="M190 148Q176 100 188 66a15 15 0 0 1 30 0Q240 100 232 148z" fill="#6e5a3c" opacity={0.55} />
      <path d="M170 58h66v6h-66z" fill="#6e5a3c" opacity={0.55} />
      <Person x={256} y={184} s={1.7} c={INK} hat="official" arm flip />
      <Desk x={74} y={146} w={104} />
      <Sheet x={106} y={134} w={40} h={12} />
      <path d="M150 146l7-22" stroke={INK} strokeWidth={2.4} />
      <Person x={66} y={188} s={1.45} c={RED} hat="official" sit />
      <path d="M140 196l26-8" stroke={INK_2} strokeWidth={3} strokeLinecap="round" />
    </>
  );
}

export function Edict() {
  return (
    <>
      <Sky c="#a9a48e" />
      <circle cx={76} cy={46} r={24} fill="#e9c765" />
      <circle cx={82} cy={42} r={22} fill="#4a4a44" />
      <path d="M40 78h70M150 30h66M250 52h80" stroke="#938e78" strokeWidth={3} strokeLinecap="round" />
      <rect y={92} width={350} height={74} fill={BRICK} />
      <path d="M0 108h60M90 118h46M20 136h70M286 106h50M300 130h44M120 150h30" stroke="#5c675e" strokeWidth={1.6} />
      <rect y={86} width={350} height={7} fill={ROOF} />
      <rect x={172} y={98} width={84} height={52} fill="#e9c765" />
      <Sheet x={178} y={102} w={72} h={44} />
      <Sign x={214} y={106} text="求直言" bg="#fbf3dc" fg={RED} />
      <Ground y={164} c="#a5946d" d="#8e7d58" />
      <Person x={290} y={182} s={1.05} c={INK_2} hat="bun" arm flip />
      <Person x={318} y={186} s={1.1} c={INK} hat="straw" />
      <Person x={196} y={180} s={0.95} c={INK_3} hat="bun" />
      <Person x={224} y={184} s={1} c={INK_2} hat="official" />
      <Person x={92} y={188} s={1.25} c={RED} hat="official" stick />
      <Sheet x={104} y={156} w={14} h={18} r={8} c="#dcc486" />
    </>
  );
}

export function Stele() {
  return (
    <>
      <Sky c="#d8c9a4" />
      <path d="M260 22 318 60M264 20l46 26M258 26l44 36" stroke="#fbf3dc" strokeWidth={2.4} strokeLinecap="round" />
      <circle cx={258} cy={21} r={6} fill="#fbf3dc" />
      <path d="M0 140Q90 112 190 134T350 126V200H0z" fill="#a9a780" />
      <Ground y={160} />
      <path d="M126 168V56Q126 30 160 30T194 56V168z" fill="#5d665f" />
      <path d="M126 56Q126 30 160 30T194 56V64H126z" fill="#4c554e" />
      <rect x={112} y={164} width={96} height={16} fill="#4c554e" />
      <Sign x={160} y={42} text="党籍" bg="#4c554e" fg="#d8c9a4" />
      <path d={Array.from({ length: 6 }, (_, i) => `M${136 + i * 9.6} 74v82`).join('')} stroke="#c9c2a8" strokeWidth={3.4} strokeDasharray="9 5" />
      <path d="M194 92l-18 14 8 12-16 16 6 14" stroke="#22261f" strokeWidth={2.6} fill="none" />
      <Person x={226} y={184} s={1.1} c={INK} hat="bun" arm flip />
      <Person x={64} y={184} s={1.05} c={INK_2} hat="straw" />
      <Person x={42} y={186} s={0.65} c={INK_3} />
      <BareTree x={316} y={172} s={1.1} />
    </>
  );
}

export function Purple() {
  return (
    <>
      <Room wall="#cdb27c" floor="#8d6a3e" lattice={250} />
      <path d="M24 26h52v92H24z" fill="#f4e8c6" stroke={WOOD} strokeWidth={3} />
      <path d="M30 104q12-30 20-12t20-34" stroke="#6f7a70" strokeWidth={4} fill="none" />
      <circle cx={62} cy={42} r={6} fill={RED} />
      <Person x={172} y={170} s={2.1} c="#5d3566" hat="official" sit />
      <Desk x={92} y={142} w={166} c="#5b3f27" d="#3f2a19" />
      {[104, 112, 120].map((x, i) => (
        <rect key={x} x={x - 4} y={135 - i * 7} width={44 - i * 4} height={7} fill="#fbf3dc" stroke="#b79a68" />
      ))}
      <Sheet x={196} y={128} w={42} h={14} />
      <Candle x={246} y={142} h={14} />
      <Sheet x={36} y={172} w={30} h={20} r={-12} />
      <Sheet x={286} y={170} w={30} h={20} r={14} />
    </>
  );
}

export function Farewell() {
  return (
    <>
      <Sky c="#efdfb4" />
      <Clouds />
      <circle cx={300} cy={50} r={18} fill={RED} />
      <path d="M0 124Q80 92 170 118T350 104V200H0z" fill={GREEN} opacity={0.75} />
      <Fields />
      <Ground y={156} />
      <g fill={INK}>
        <path d="M150 144q24-9 52 0l12-20 13 1-3 9-9 2-8 22-3 24h-5l-2-20h-34l-3 20h-5l-2-24q-8 2-11 14-4-18 8-28z" />
      </g>
      <Person x={176} y={150} s={1.05} c={RED} hat="official" />
      <Person x={240} y={182} s={1.05} c={INK_2} hat="straw" arm flip />
      <Person x={268} y={184} s={1.1} c={INK_3} hat="bun" />
      <Person x={290} y={186} s={0.65} c={INK_2} />
      <Person x={318} y={182} s={1} c={INK} hat="straw" stick />
      <Person x={112} y={186} s={1.1} c={INK_2} hat="bun" arm />
      <Person x={84} y={186} s={0.6} c={INK_3} />
      <Person x={52} y={184} s={1.05} c={INK} hat="straw" />
      <g fill="#fbf3dc" stroke="#b79a68">
        <ellipse cx={130} cy={150} rx={3.500} ry={4.500} />
        <ellipse cx={137} cy={151} rx={3.500} ry={4.500} />
      </g>
      <path d="M123 153h21l-3 8h-15z" fill={WOOD} />
    </>
  );
}

export function Boat() {
  return (
    <>
      <Sky c="#cfcdb6" />
      <path d="M30 40h84M70 54h110M220 34h80" stroke="#b9b69c" strokeWidth={3} strokeLinecap="round" />
      <path d="M236 118q30-46 58-20 22-22 56 6v18z" fill="#7d8a78" />
      <rect y={118} width={350} height={82} fill="#7f9b98" />
      <path d="M10 134h50M96 128h38M200 138h60M20 158h34M250 164h70M130 184h64M40 188h40M300 186h36" stroke="#a9bfb6" strokeWidth={2.4} strokeLinecap="round" />
      <path d="M262 122v-12h30v12" fill={WOOD} />
      <Roof x={258} y={110} w={38} h={10} />
      <path d="M236 122h60M246 122v14M262 122v14M278 122v14" stroke={INK_2} strokeWidth={3} />
      <path d="M74 158h116q-10 20-26 20H98q-16 0-24-20z" fill={INK_2} />
      <path d="M122 158V74" stroke={INK} strokeWidth={3} />
      <path d="M126 78q42 26 40 70h-40z" fill="#e9dcb9" />
      <path d="M126 96h22M126 114h32M126 132h37" stroke="#b79a68" strokeWidth={1.500} />
      <Person x={96} y={160} s={1.1} c={RED} hat="official" />
      <path d="M210 60q6-6 12 0 6-6 12 0M176 48q5-5 10 0 5-5 10 0" stroke={INK_2} strokeWidth={2} fill="none" />
    </>
  );
}

export function School() {
  return (
    <>
      <Sky c="#eadfb8" />
      <Clouds c="#d8c793" />
      <path d="M0 116Q90 86 190 112T350 98V200H0z" fill="#9fae7f" />
      <Fields />
      <Ground y={160} c="#c9b276" d="#b0985c" />
      <path d="M40 162v-54h112v54z" fill="#e3cf9e" />
      <path d="M26 112 60 74h74l34 38q-70 8-142 0z" fill="#a98344" />
      <rect x={54} y={120} width={38} height={42} fill="#5b3f27" />
      <rect x={106} y={122} width={32} height={22} fill="#f4e8c6" stroke={WOOD} strokeWidth={3} />
      <Person x={176} y={180} s={1.2} c={INK_2} hat="bun" arm />
      <Person x={216} y={184} s={0.7} c={INK_3} sit />
      <Person x={238} y={186} s={0.7} c={INK} sit />
      <Person x={260} y={184} s={0.7} c={INK_2} sit />
      <path d="M296 176h34" stroke={RED} strokeWidth={2} strokeDasharray="5 3" />
      <Person x={294} y={178} s={0.72} c={INK} hat="straw" />
      <Person x={332} y={178} s={0.72} c={INK_3} hat="straw" />
      <path d="M20 170V92" stroke={INK_2} strokeWidth={5} />
      <circle cx={18} cy={78} r={24} fill={GREEN} />
      <circle cx={36} cy={92} r={14} fill={GREEN} />
    </>
  );
}
