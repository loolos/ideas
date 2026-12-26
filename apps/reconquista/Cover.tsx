import { useState } from 'react';
import { tx } from '../../shared/i18n';

interface Props {
  /** What the button does: "Start", "Continue"... */
  action: string;
  /** How far a saved game is. */
  progress?: string;
  onGo: () => void;
  /** Throws the saved game away; there is none to throw away without it. */
  onRestart?: () => void;
}

/** The first screen: a picture of the crossing, the time and place in two sentences, one button. */
export function Cover({ action, progress, onGo, onRestart }: Props) {
  const [sure, setSure] = useState(false);
  return (
    <div className="rq-cover">
      <Crossing />
      <a className="rq-icon" href={import.meta.env.BASE_URL} aria-label={tx('关闭，回到所有 app', 'Close and return to all ideas')}>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path d="M5 5 19 19M19 5 5 19" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </a>
      <div className="rq-cover__text">
        <h1>{tx('骰定半岛', 'Dice of Iberia')}</h1>
        <p>
          {tx(
            '公元 711 年，西哥特王国为王位内斗。塔里克率军从休达渡海，登上伊比利亚半岛。这支军队，由你指挥。',
            'In 711 the Visigoths are fighting over their throne. Tariq’s army sails from Ceuta to the Iberian Peninsula. It is yours to command.',
          )}
        </p>
        <button type="button" className="rq-btn rq-btn--main" onClick={onGo}>
          {action}
        </button>
        {progress && <small>{progress}</small>}
        {onRestart && (
          <button type="button" className="rq-cover__again" onClick={() => (sure ? onRestart() : setSure(true))} onBlur={() => setSure(false)}>
            {sure ? tx('进度会清空，再点一次重开', 'This clears your game. Tap again') : tx('重新开始', 'Start over')}
          </button>
        )}
      </div>
    </div>
  );
}

function Ship({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <g className="rq-cover__ship">
        <path d="M-4-6 6-74" stroke="#3a2418" strokeWidth="3" strokeLinecap="round" />
        <path d="M-36-22C-20-60 8-84 34-92 30-62 34-34 40-14 14-10-12-12-36-22Z" fill="#fff3da" />
        <path d="M-36-22C-20-60 8-84 34-92 22-62 10-34-4-14-16-15-26-18-36-22Z" fill="#f3dcb2" />
        <path d="M-40-20 37-95" stroke="#3a2418" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M-52-10C-46 8-34 14-20 14H26C40 14 50 4 56-14 40-6 20-4 0-4S-38-4-52-10Z" fill="#5a3320" />
        <path d="M-48-2C-30 3 30 3 51-4" stroke="#c98a4a" strokeWidth="2" fill="none" />
      </g>
    </g>
  );
}

function Crossing() {
  return (
    <svg className="rq-cover__art" viewBox="0 0 360 640" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <defs>
        <linearGradient id="rq-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f4a72" />
          <stop offset="0.55" stopColor="#d98a5b" />
          <stop offset="1" stopColor="#f6cf8f" />
        </linearGradient>
        <linearGradient id="rq-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c98a63" />
          <stop offset="0.18" stopColor="#4a6b8a" />
          <stop offset="1" stopColor="#16283f" />
        </linearGradient>
      </defs>
      <rect width="360" height="232" fill="url(#rq-sky)" />
      <circle cx="112" cy="206" r="34" fill="#ffe9b8" />
      <path d="M0 214C40 206 70 212 112 216S170 208 200 214V234H0Z" fill="#9a6a5c" />
      {/* The rock that still bears Tariq's name: Gibraltar. */}
      <path d="M170 232C186 222 196 204 210 184 220 160 232 126 252 112 266 104 276 118 290 122 306 128 318 150 334 158 346 164 354 160 360 162V234Z" fill="#5d4a57" />
      <path d="M252 112C266 104 276 118 290 122 306 128 318 150 334 158 346 164 354 160 360 162V234H300C292 200 270 160 252 112Z" fill="#4a3b4a" />
      <rect y="230" width="360" height="410" fill="url(#rq-water)" />
      <g stroke="#fff" strokeLinecap="round" strokeWidth="2" opacity="0.28">
        <path d="M84 242H140M96 252H128M30 268H62M210 262H250M288 286H330M20 312H58M236 330H262M150 384H190M40 400H84M280 404H322" />
      </g>
      <Ship x={64} y={268} size={0.42} />
      <Ship x={286} y={282} size={0.55} />
      <Ship x={166} y={348} size={1.15} />
    </svg>
  );
}
