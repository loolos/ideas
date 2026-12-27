// All pictures are drawn in code. To swap a dish for a photo later, change DishArt only.
import { memo, useId, type ReactNode } from 'react';
import type { DishId, Taste } from './dishes';

/** Gradients shared by every picture; rendered once at the top of the page. */
export function ArtDefs() {
  const radial = (id: string, stops: [number, string][], cx = 0.4, cy = 0.35) => (
    <radialGradient id={id} cx={cx} cy={cy} r="0.75">
      {stops.map(([o, c]) => (
        <stop key={o} offset={o} stopColor={c} />
      ))}
    </radialGradient>
  );
  return (
    <svg className="tp-defs" width="0" height="0" aria-hidden="true">
      <defs>
        {radial('tp-china', [[0, '#ffffff'], [0.7, '#fbf3e2'], [1, '#e6d6b8']])}
        {radial('tp-clay', [[0, '#c97a45'], [1, '#8a4622']])}
        {radial('tp-oil', [[0, '#f7b64a'], [0.7, '#e08a2c'], [1, '#b9601c']])}
        {radial('tp-tomato', [[0, '#e2583a'], [1, '#a32a18']])}
        {radial('tp-wine', [[0, '#8f2a2a'], [1, '#4d1016']])}
        {radial('tp-ball', [[0, '#b9764a'], [0.6, '#8d4e2b'], [1, '#5e2f18']])}
        {radial('tp-pepper', [[0, '#8fc255'], [0.6, '#558f2e'], [1, '#2f5e1d']])}
        {radial('tp-toast', [[0, '#f3cf8d'], [1, '#c98a41']])}
        {radial('tp-potato', [[0, '#ffe08a'], [1, '#dc9a32']])}
        {radial('tp-board', [[0, '#c98f58'], [1, '#8f5a30']])}
        <linearGradient id="tp-fish" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7f97a8" />
          <stop offset="0.35" stopColor="#dfe8ec" />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
        <linearGradient id="tp-red" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a3163a" />
          <stop offset="1" stopColor="#56081f" />
        </linearGradient>
        <linearGradient id="tp-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbe7a0" />
          <stop offset="1" stopColor="#dcae48" />
        </linearGradient>
        <linearGradient id="tp-white" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3f6bb" />
          <stop offset="1" stopColor="#cfd67a" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const China = () => (
  <>
    <circle r="47" fill="url(#tp-china)" stroke="#cdb893" strokeWidth="1.5" />
    <circle r="42" fill="none" stroke="#1f5c8a" strokeWidth="2.2" strokeDasharray="5 4" />
    <circle r="36" fill="#fffaf0" stroke="#e5d7bb" />
  </>
);

/** The brown clay dish tapas are cooked and served in. */
const Cazuela = ({ sauce }: { sauce: string }) => (
  <>
    <path d="M-50-7h10v14h-10zM40-7h10v14h-10z" fill="#8a4622" />
    <circle r="45" fill="url(#tp-clay)" stroke="#6e3417" strokeWidth="1.5" />
    <circle r="37" fill="#6e3417" />
    <circle r="35.5" fill={`url(#${sauce})`} />
  </>
);

const Board = () => (
  <>
    <circle r="47" fill="url(#tp-board)" stroke="#6f4322" strokeWidth="1.5" />
    <g fill="none" stroke="#7a4a26" strokeOpacity="0.45" strokeWidth="1.2">
      <path d="M-40-20Q0-28 40-18M-46 0Q0-8 46 2M-40 21Q0 14 40 23" />
    </g>
    <circle r="41" fill="none" stroke="#e2b47e" strokeOpacity="0.6" />
  </>
);

type Spot = [number, number, number?];
const at = (spots: Spot[], draw: (i: number) => ReactNode) =>
  spots.map(([x, y, r = 0], i) => (
    <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
      {draw(i)}
    </g>
  ));

/** The pieces still on a plate: `full` is the share left; the last pieces in the list go first. */
const rest = (spots: Spot[], full: number) => spots.slice(0, Math.ceil(spots.length * full));

const parsley = (spots: Spot[]) =>
  at(spots, () => <path d="M-3 0q0-3 3-3q3 0 3 3q-1 3-3 2q-3 1-3-2z" fill="#4f8a2f" />);

interface GlassProps {
  wine: string;
  bowl: string;
  level: string;
  /** Top of the wine when the glass is full. */
  top: number;
  rim: number;
  full: number;
}

const Glass = ({ wine, bowl, level, top, rim, full }: GlassProps) => {
  const clip = useId();
  return (
    <>
      <clipPath id={clip}>
        <rect x="-30" y={top + (1 - full) * (8 - top)} width="60" height="60" />
      </clipPath>
      <circle r="47" fill="#1f5c8a" />
      <circle r="42" fill="#fff8ea" />
      <g fill="#e2a93b">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <path key={a} transform={`rotate(${a})`} d="M0-40l5 9l-5 7l-5-7z" />
        ))}
      </g>
      <circle r="25" fill="#f3e4c4" />
      <ellipse cy="33" rx="15" ry="4" fill="#dfe9ee" stroke="#8fa6b2" strokeWidth="1.2" />
      <path d="M-1.8 10h3.6v22h-3.6z" fill="#c9d8df" stroke="#8fa6b2" strokeWidth="0.8" />
      <path d={bowl} fill="#fff" fillOpacity="0.85" stroke="#8fa6b2" strokeWidth="1.5" />
      <path d={level} fill={`url(#${wine})`} clipPath={`url(#${clip})`} />
      <ellipse cy="-36" rx={rim} ry="3" fill="none" stroke="#8fa6b2" strokeWidth="1.3" />
      <path d={`M${-rim + 4}-27q-2 13 3 22`} fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" opacity="0.75" />
    </>
  );
};

/** `full` runs from 1 (untouched) down to 0 (eaten up). */
const DISH_ART: Record<DishId, (full: number) => ReactNode> = {
  gambas: (full) => (
    <>
      <Cazuela sauce="tp-oil" />
      <g fill="#ffd77e" opacity="0.7">
        {at([[-26, -8], [24, 16], [4, -28], [-10, 27], [28, -10]], () => <circle r="2.4" />)}
      </g>
      {at(rest([[-15, -12, -20], [13, -15, 60], [18, 11, 150], [-5, 18, 215], [-20, 9, 280]], full), () => (
        <>
          <path d="M-8 6A10 10 0 1 1 7 7" fill="none" stroke="#d9552f" strokeWidth="9.5" strokeLinecap="round" />
          <path d="M-8 6A10 10 0 1 1 7 7" fill="none" stroke="#ff9d73" strokeWidth="6.5" strokeLinecap="round" />
          <path d="M-8 6A10 10 0 1 1 7 7" fill="none" stroke="#ffe0cf" strokeWidth="6.5" strokeDasharray="1.4 5" />
          <path d="M6 6l8 1l-4 3l3 5l-8-3z" fill="#d9401f" />
        </>
      ))}
      {at([[0, -2, 20], [-28, -20, 60], [27, -2, 100], [8, 28, 10]], () => (
        <path d="M-5 0q5-6 10 0q-5 4-10 0z" fill="#fff3cf" stroke="#d9a94c" strokeWidth="0.8" />
      ))}
      {at([[1, -25], [-29, 0], [6, 7]], () => <circle r="2.6" fill="none" stroke="#c51f12" strokeWidth="1.8" />)}
      {parsley([[-8, -26], [28, 5], [-14, 27], [2, 2]])}
    </>
  ),
  pulpo: (full) => (
    <>
      <Board />
      {at(rest([[-21, -17], [2, -25], [23, -13], [-28, 5], [-4, -3], [19, 9], [-15, 24], [9, 28], [33, 5]], full), (i) => (
        <g transform={`scale(${1 - (i % 3) * 0.1})`}>
          <circle r="11.5" fill="#7d2b45" />
          <circle r="9" fill="#ffeee6" />
          <circle r="5" fill="none" stroke="#efc6bb" strokeWidth="1.4" />
          <g fill="#b0506a">
            <circle cx="-10" cy="4" r="2" />
            <circle cx="-6" cy="9" r="2" />
          </g>
          <path d="M-6-4l4 2l-2 5l6-1l3-6z" fill="#d7472a" opacity="0.55" />
        </g>
      ))}
      <g fill="#c73a1c">
        {at([[-10, -14], [12, -8], [-18, 12], [4, 14], [28, 20], [-33, -8], [10, -34]], () => <circle r="1.5" />)}
      </g>
    </>
  ),
  boquerones: (full) => (
    <>
      <China />
      <ellipse rx="33" ry="29" fill="#eee9b8" opacity="0.7" />
      {at(rest([[-17, -4, 78], [-6, -3, 86], [5, -3, 94], [16, -4, 102]], full), () => (
        <>
          <path d="M-27 0q8-7 24-6q18 1 29 6q-11 6-29 6q-16 1-24-6z" fill="url(#tp-fish)" stroke="#8ba0ae" strokeWidth="0.9" />
          <path d="M-22 0h44" stroke="#b7c5cd" strokeWidth="1" />
        </>
      ))}
      {at([[-13, -14], [2, -18], [12, 2], [-5, 8], [-17, 14], [16, -18]], () => (
        <path d="M-2-1.5h4v3h-4z" fill="#fff6d8" stroke="#d6b765" strokeWidth="0.7" />
      ))}
      {parsley([[-20, -8], [8, -10], [-8, -4], [3, 14], [18, 12], [-12, 22]])}
    </>
  ),
  paella: (full) => (
    <>
      <path d="M-51-9q-1 9 0 18h9v-18zM51-9q1 9 0 18h-9v-18z" fill="none" stroke="#c9302c" strokeWidth="5" strokeLinejoin="round" />
      <circle r="45" fill="#3a3a40" stroke="#1d1d22" strokeWidth="1.5" />
      <circle r="40" fill="#5b5b63" />
      {/* One slice of rice with its seafood for every portion. */}
      {at(rest([[0, 0, 0], [0, 0, 180], [0, 0, 60], [0, 0, 240], [0, 0, 120], [0, 0, 300]], full), (i) => (
        <>
          <path d="M0 0L-19.5-33.8A39 39 0 0 1 19.5-33.8z" fill="#f2b632" stroke="#f2b632" strokeWidth="0.8" />
          <path d="M-9-29l3 1M2-33l3 1M9-26l2 2M-3-13l3 1M4-18l3-1M-12-24l2 2" stroke="#fbdc80" strokeWidth="2" strokeLinecap="round" />
          <circle cx="-12" cy="-29" r="2.3" fill="#5d9a34" />
          <circle cx="5" cy="-10" r="2.3" fill="#5d9a34" />
          {i % 2 ? (
            <g transform="translate(1 -23) rotate(20)">
              <path d="M-9 2Q-6-9 5-7Q12-3 6 5Q-2 9-9 2z" fill="#25283a" />
              <path d="M-6 2Q-3-5 4-4Q8-1 4 3Q-1 6-6 2z" fill="#ef9143" />
            </g>
          ) : (
            <g transform="translate(1 -22) scale(0.85)">
              <path d="M-8 6A10 10 0 1 1 7 7" fill="none" stroke="#d9552f" strokeWidth="9.5" strokeLinecap="round" />
              <path d="M-8 6A10 10 0 1 1 7 7" fill="none" stroke="#ff9d73" strokeWidth="6.5" strokeLinecap="round" />
              <path d="M6 6l8 1l-4 3l3 5l-8-3z" fill="#d9401f" />
            </g>
          )}
        </>
      ))}
    </>
  ),
  jamon: (full) => (
    <>
      <China />
      {at(rest([[0, -17, 0], [16, -7, 62], [13, 13, 128], [-6, 18, 190], [-18, 4, 250], [-14, -13, 312]], full), () => (
        <>
          <path d="M-15 5Q-14-10 2-11Q17-9 16 4Q8 0 1 5Q-7 10-15 5z" fill="#a51f2f" stroke="#ffe3d0" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M-9 1q8-9 19-4M-5 5q7-5 13-5" fill="none" stroke="#f3b9a6" strokeWidth="1.1" />
        </>
      ))}
      {full === 1 && <path d="M-8 2Q-8-8 1-8Q9-7 8 1Q2-2-1 4Q-5 6-8 2z" fill="#bb2a3a" stroke="#ffe3d0" strokeWidth="2" />}
    </>
  ),
  chorizo: (full) => (
    <>
      <Cazuela sauce="tp-wine" />
      {at(rest([[-19, -13, 10], [3, -21, 50], [22, -7, 90], [-22, 11, 140], [0, 2, 200], [17, 17, 250], [-5, 25, 300]], full), () => (
        <>
          <ellipse cy="2.5" rx="11.5" ry="10.5" fill="#6b150c" />
          <circle r="11" fill="#b8331a" stroke="#7d1b0d" strokeWidth="1.6" />
          <g fill="#ffc9a4">
            <circle cx="-4" cy="-3" r="1.9" />
            <circle cx="4" cy="-4" r="1.4" />
            <circle cx="2" cy="4" r="2.1" />
            <circle cx="-5" cy="4" r="1.2" />
          </g>
          <path d="M-7-6q6-5 13-1" fill="none" stroke="#ff9d73" strokeWidth="1.5" strokeLinecap="round" />
        </>
      ))}
      {at([[-31, 0, 40], [12, -31, 80]], () => <path d="M-7 0q7-6 14 0q-7 5-14 0z" fill="#5f8a3a" />)}
    </>
  ),
  albondigas: (full) => (
    <>
      <Cazuela sauce="tp-tomato" />
      {at(rest([[-14, -14], [14, -15], [-20, 11], [3, 7], [22, 9], [-2, 26]], full), () => (
        <>
          <circle cy="2.5" r="11.5" fill="#7c1d10" opacity="0.7" />
          <circle r="11.5" fill="url(#tp-ball)" />
          <path d="M-8-3q4-8 12-6q-3 5-6 5q-1 4-6 1z" fill="#dc5134" />
          <circle cx="-4" cy="-6" r="1.7" fill="#ffd3b8" />
        </>
      ))}
      <g fill="#7fb344">{at([[-1, -6], [-29, -3], [13, 25], [29, -5], [0, -28]], () => <circle r="2.6" />)}</g>
      {parsley([[-12, -26], [10, -4], [-13, 22]])}
    </>
  ),
  pan: (full) => (
    <>
      <China />
      {at(rest([[-13, -2, -18], [14, 3, -18]], full), () => (
        <>
          <path d="M-12-22Q0-31 12-22Q15-18 13-12V20Q12 25 7 25H-7Q-12 25-13 20V-12Q-15-18-12-22z" fill="#9c5f26" />
          <path d="M-9.5-20Q0-27 9.5-20Q12-16 10.5-11V18Q10 22 6 22H-6Q-10 22-10.5 18V-11Q-12-16-9.5-20z" fill="url(#tp-toast)" />
          <path d="M-7-17Q0-23 7-16Q9-8 7 0Q9 10 6 18Q0 21-6 18Q-9 9-7 1Q-9-9-7-17z" fill="#dd3f26" opacity="0.88" />
          <g fill="#ff9a72">
            <circle cx="-2" cy="-11" r="2.4" />
            <circle cx="3" cy="1" r="3" />
            <circle cx="-3" cy="11" r="2.2" />
          </g>
          <g fill="#fff">
            <path d="M-4-4h2v2h-2zM3-13h2v2h-2zM2 10h2v2h-2z" />
          </g>
        </>
      ))}
      <path d="M-30 25q5 4 9 0" fill="none" stroke="#d6a93b" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  padron: (full) => (
    <>
      <China />
      {at(rest([[-18, -13, 30], [6, -21, -15], [21, -5, 60], [-19, 10, -30], [3, 2, 15], [16, 18, -40], [-7, 24, 5]], full), () => (
        <>
          <path d="M-13 1Q-14-8-3-8Q9-8 15 1Q9 8-2 8Q-12 9-13 1z" fill="url(#tp-pepper)" stroke="#274f17" strokeWidth="1" />
          <path d="M-8-2q8-4 16 1M-6 4q6-2 11 0" fill="none" stroke="#c5e59a" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M-3-7q5 1 7 4q-5 1-7-4z" fill="#2c2a17" opacity="0.65" />
          <path d="M-13 0q-6-1-8 3" fill="none" stroke="#6f8f3c" strokeWidth="3" strokeLinecap="round" />
        </>
      ))}
      <g fill="#fff" stroke="#c9bfa6" strokeWidth="0.4">
        {at([[-10, -8, 20], [12, -10, 50], [4, 8, 10], [-14, 18, 70], [22, 10, 30], [-4, -20, 40]], () => (
          <path d="M-1.5-1.5h3v3h-3z" />
        ))}
      </g>
    </>
  ),
  bravas: (full) => (
    <>
      <China />
      {at(rest([[-1, 0, 8], [-19, -10, 12], [0, -20, -20], [-21, 11, -12], [19, -11, 30], [-4, 20, 35], [20, 9, -25], [13, 24, 5]], full), () => (
        <>
          <path d="M-9-6L2-10L10-4V6L-1 11L-9 5z" fill="#b87420" />
          <path d="M-9-6L2-10L10-4L-1 1z" fill="#ffe9a6" />
          <path d="M-9-6L-1 1V11L-9 5z" fill="url(#tp-potato)" />
        </>
      ))}
      <g transform={full < 1 ? `translate(${-9 * (1 - full)} ${-6 * (1 - full)}) scale(${0.35 + 0.65 * full})` : undefined}>
      <path d="M-26-8Q-14-24 2-18Q22-22 25-6Q17 0 14 8Q6 18-4 10Q-14 14-17 4Q-28 2-26-8z" fill="#cf3216" opacity="0.92" />
      <path d="M-18-11q9-7 17-3" fill="none" stroke="#ff8b63" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M-20 3L-9-13L-2 6L8-14L14 5L22-9" fill="none" stroke="#fff6dc" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {parsley([[-22, 16], [6, 16], [24, 0], [-6, -14]])}
    </>
  ),
  tinto: (full) => (
    <Glass full={full} top={-15} wine="tp-red" rim={13} bowl="M-13-36Q-22-8-11 5Q0 15 11 5Q22-8 13-36z" level="M-16.5-15Q-17-3-10 4Q0 12 10 4Q17-3 16.5-15Q0-11-16.5-15z" />
  ),
  fino: (full) => (
    <Glass full={full} top={-18} wine="tp-gold" rim={9} bowl="M-9-36Q-14-10-8 4Q0 14 8 4Q14-10 9-36z" level="M-11-18Q-11-4-7 3Q0 10 7 3Q11-4 11-18Q0-15-11-18z" />
  ),
  albarino: (full) => (
    <>
      <Glass full={full} top={-17} wine="tp-white" rim={12} bowl="M-12-36Q-18-9-10 4Q0 14 10 4Q18-9 12-36z" level="M-14.5-17Q-15-4-9 3Q0 11 9 3Q15-4 14.5-17Q0-13-14.5-17z" />
      <g fill="#fff" opacity={full < 1 ? 0 : 0.9}>{at([[6, -6], [10, -12], [3, 3], [-6, -2]], () => <circle r="1.3" />)}</g>
    </>
  ),
};

export const DishArt = memo(function DishArt({ id, full = 1 }: { id: DishId; full?: number }) {
  return (
    <svg className="tp-art" viewBox="-52 -52 104 104" aria-hidden="true">
      {DISH_ART[id](full)}
    </svg>
  );
});

const TASTE_ART: Record<Taste, ReactNode> = {
  sea: (
    <>
      <path d="M-11 0Q-2-10 7 0Q-2 10-11 0zM5 0l8-6v12z" fill="#fff" />
      <circle cx="-5.5" cy="-1.5" r="1.6" fill="#2f7fa8" />
    </>
  ),
  meat: (
    <>
      <path d="M2 2l9 8" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <circle cx="12" cy="8" r="2.6" fill="#fff" />
      <circle cx="9" cy="11.5" r="2.6" fill="#fff" />
      <ellipse cx="-2.5" cy="-2.5" rx="9.5" ry="8" transform="rotate(40)" fill="#fff" />
    </>
  ),
  veg: (
    <>
      <path d="M-8 9Q-12-10 11-11Q12 10-8 9z" fill="#fff" />
      <path d="M-10 11L4-4" stroke="#5d8a3a" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  drink: <path d="M-7-11H7Q9 2 1.6 3V9H6v2.5H-6V9H-1.6V3Q-9 2-7-11z" fill="#fff" />,
};

const TASTE_COLOR: Record<Taste, string> = { sea: '#2f7fa8', meat: '#b8412c', veg: '#5d8a3a', drink: '#7b3f73' };

export function TasteIcon({ taste }: { taste: Taste }) {
  return (
    <svg className="tp-taste" viewBox="-20 -20 40 40" aria-hidden="true">
      <circle r="18" fill={TASTE_COLOR[taste]} stroke="#fff3dc" strokeWidth="3" />
      {TASTE_ART[taste]}
    </svg>
  );
}

export type Mood = 'waiting' | 'pleased' | 'delighted' | 'angry';

interface Look {
  skin: string;
  hair: string;
  back?: ReactNode;
  front: ReactNode;
}

const LOOKS: Look[] = [
  { skin: '#f0c39a', hair: '#3f2519', front: <path d="M-20-8Q-22-32 2-32Q23-31 20-7Q15-19 5-20Q-8-17-20-8z" /> },
  {
    skin: '#e2a878',
    hair: '#231611',
    back: <circle cy="-35" r="9" />,
    front: <path d="M-20-6Q-22-31 0-31Q22-31 20-6Q15-21 0-22Q-15-21-20-6z" />,
  },
  {
    skin: '#f4cda9',
    hair: '#8a8580',
    front: (
      <>
        <path d="M-20-12Q-23-22-15-24Q-19-14-17-6zM20-12Q23-22 15-24Q19-14 17-6z" />
        <path d="M-9 1Q-4-4 0 0Q4-4 9 1Q4 5 0 2.5Q-4 5-9 1z" />
      </>
    ),
  },
  {
    skin: '#f3c49f',
    hair: '#a8562a',
    back: <path d="M-22-10Q-24-33 0-33Q24-33 22-10Q26 8 20 16H-20Q-26 8-22-10z" />,
    front: <path d="M-19-8Q-20-30-2-30Q-4-18-19-8zM19-8Q20-30-2-30Q4-18 19-8z" />,
  },
  {
    skin: '#a9683f',
    hair: '#1c1310',
    back: (
      <>
        <circle cx="-17" cy="-20" r="10" />
        <circle cx="17" cy="-20" r="10" />
        <circle cy="-29" r="12" />
      </>
    ),
    front: <path d="M-19-10Q-18-27 0-27Q18-27 19-10Q12-20 0-20Q-12-20-19-10z" />,
  },
  {
    skin: '#ecb98c',
    hair: '#4a2c1c',
    front: (
      <>
        <path d="M-27-17Q0-27 27-17Q26-13 0-16Q-26-13-27-17z" fill="#6b3b22" />
        <path d="M-16-19Q-14-35 0-34Q14-35 16-19Q0-24-16-19z" fill="#85502f" />
        <path d="M-18-6Q-17 14 0 15Q17 14 18-6Q15 2 9 1Q0-3-9 1Q-15 2-18-6z" />
      </>
    ),
  },
];

/** Changes at another pace than the faces, so that a returning face is dressed differently. */
const TOPS = ['#7d8f3c', '#c44536', '#2d6a7a', '#e0a030', '#6d4a8c', '#4b6a45', '#b05a7a'];

const heart = 'M0 4C-6-1-5-6-2.4-6Q0-6 0-3.4Q0-6 2.4-6C5-6 6-1 0 4z';

export const GuestArt = memo(function GuestArt({ look, mood }: { look: number; mood: Mood }) {
  const l = LOOKS[look % LOOKS.length];
  return (
    <svg className="tp-art" viewBox="-42 -46 84 84" aria-hidden="true">
      <g fill={l.hair}>{l.back}</g>
      <path d="M-31 38Q-31 13 0 12Q31 13 31 38z" fill={TOPS[look % TOPS.length]} />
      <path d="M-7 8h14v7q-7 6-14 0z" fill={l.skin} />
      <circle cy="-8" r="20" fill={l.skin} />
      <g fill={l.hair}>{l.front}</g>
      {mood === 'delighted' ? (
        <g fill="#e2263a">
          <path transform="translate(-7.5 -8)" d={heart} />
          <path transform="translate(7.5 -8)" d={heart} />
        </g>
      ) : mood === 'pleased' ? (
        <path d="M-11-8q3.5-4 7 0M4-8q3.5-4 7 0" fill="none" stroke="#2b1a12" strokeWidth="2.4" strokeLinecap="round" />
      ) : (
        <g fill="#2b1a12">
          <circle cx="-7.5" cy="-8" r="2.4" />
          <circle cx="7.5" cy="-8" r="2.4" />
        </g>
      )}
      {mood === 'angry' && <path d="M-13-15l9 4M13-15l-9 4" stroke="#2b1a12" strokeWidth="2.6" strokeLinecap="round" />}
      {mood === 'angry' ? (
        <path d="M-7 8q7-8 14 0" fill="none" stroke="#8c2a22" strokeWidth="2.6" strokeLinecap="round" />
      ) : mood === 'waiting' ? (
        <path d="M-4 5h8" stroke="#8c3b2b" strokeWidth="2.2" strokeLinecap="round" />
      ) : (
        <path d="M-7 3q7 9 14 0z" fill="#8c2a22" />
      )}
      <g fill="#e8745a" opacity={mood === 'waiting' ? 0.2 : mood === 'angry' ? 0.9 : 0.5}>
        <circle cx="-13" cy="-1" r="3.6" />
        <circle cx="13" cy="-1" r="3.6" />
      </g>
    </svg>
  );
});

export function HeartIcon() {
  return (
    <svg className="tp-heart" viewBox="-7 -8 14 14" aria-hidden="true">
      <path d={heart} fill="#e2263a" stroke="#fff3dc" strokeWidth="0.9" />
    </svg>
  );
}

/** A drink and its food pass each other on: two arrows, there and back. */
export function PassIcon() {
  return (
    <svg className="tp-pass" viewBox="-8 -8 16 16" aria-hidden="true">
      <path d="M-6-3H5M2-6.200L5.500-3L2 .2M6 3H-5M-2-.2L-5.500 3L-2 6.200" fill="none" stroke="#1c5f92" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** A tip: gold coin with a euro sign. */
export function CoinIcon() {
  return (
    <svg className="tp-coin" viewBox="-12 -12 24 24" aria-hidden="true">
      <circle r="11" fill="#b87410" />
      <circle r="9.6" fill="#ffc94d" />
      <circle r="7.6" fill="none" stroke="#e29a1f" strokeWidth="1" />
      <path d="M4-4.200A5 5 0 1 0 4 4.200M-6.500-1.500H1.500M-6.500 1.500H1" fill="none" stroke="#7a4406" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Last serving for this plate: whatever is not eaten now is cleared away. */
/** An hourglass with the number of rounds left written on it. */
export function HourglassIcon({ rounds, last }: { rounds: number; last: boolean }) {
  return (
    <svg className={last ? 'tp-rounds tp-rounds--last' : 'tp-rounds'} viewBox="-13 -15 26 30" aria-hidden="true">
      <path d="M-9.5-12H9.5Q9.5-5 6.5 0Q9.5 5 9.5 12H-9.5Q-9.5 5-6.5 0Q-9.5-5-9.5-12z" stroke="#fff3dc" strokeWidth="2" />
      <path d="M-11-12.5H11M-11 12.5H11" stroke="#fff3dc" strokeWidth="3.4" strokeLinecap="round" />
      <text y="6.4" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="800">
        {rounds}
      </text>
    </svg>
  );
}

/** One bite a guest needs: dark until eaten, blinking while it is only a preview. */
/** Two guests talking over their food. */
export function ChatIcon() {
  return (
    <svg className="tp-chat" viewBox="0 0 30 24" aria-hidden="true">
      <path d="M4 2h13q3 0 3 3v6q0 3-3 3h-7l-5 4v-4h-1q-3 0-3-3V5q0-3 3-3z" fill="#fff" stroke="#1f5c8a" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M15 9h9q4 0 4 3.5v3.5q0 3.5-3 3.5v3.5l-4.5-3.5h-5.5q-4 0-4-3.5v-3.5q0-3.5 4-3.5z" fill="#ffd34d" stroke="#1f5c8a" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M14.5 14.5h.1M19 14.5h.1M23.5 14.5h.1" stroke="#1f5c8a" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

/** A taste somebody cannot stand, crossed out. */
export function HateIcon({ taste, off }: { taste: Taste; off?: boolean }) {
  return (
    <span className={off ? 'tp-hate tp-hate--off' : 'tp-hate'}>
      <TasteIcon taste={taste} />
      <svg viewBox="-20 -20 40 40" aria-hidden="true">
        <circle r="16.5" fill="none" stroke="#e0261a" strokeWidth="5" />
        <path d="M-11-11L11 11" stroke="#fff" strokeWidth="8" />
        <path d="M-11.5-11.5L11.5 11.5" stroke="#e0261a" strokeWidth="5" />
      </svg>
    </span>
  );
}

export function ForkIcon({ state }: { state: 'empty' | 'soon' | 'eaten' | 'bad' }) {
  return (
    <svg className={`tp-fork tp-fork--${state}`} viewBox="0 0 12 20" aria-hidden="true">
      <path d="M1.500 1V6Q1.500 9.500 4.600 10V17.500Q4.600 19.500 6 19.500Q7.400 19.500 7.400 17.500V10Q10.500 9.500 10.500 6V1H8.700V5.500H6.900V1H5.100V5.500H3.300V1z" />
      {state === 'bad' && <path d="M1.5 5L10.5 15M10.5 5L1.5 15" stroke="#e0261a" strokeWidth="3" strokeLinecap="round" />}
    </svg>
  );
}

export function StarIcon({ on }: { on: boolean }) {
  return (
    <svg className={on ? 'tp-star tp-star--on' : 'tp-star'} viewBox="-12 -12 24 24" aria-hidden="true">
      <path d="M0-11L3.2-3.6L11-3L5 2.2L6.9 10L0 5.8L-6.9 10L-5 2.2L-11-3L-3.2-3.6z" />
    </svg>
  );
}
