import { useState, type ReactNode } from 'react';
import { tx } from '../../shared/i18n';

interface Props {
  art: ReactNode;
  /** The time and place, in two or three short sentences. */
  children: ReactNode;
  levels: { id: number; name: string }[];
  level: number;
  onLevel: (id: number) => void;
  /** Difficulties. One that cannot be picked yet has no onPick. */
  modes?: { id: string; name: string; on: boolean; onPick?: () => void }[];
  /** What the button does: "Start", "Continue"... */
  action: string;
  /** How far a saved game is. */
  progress?: string;
  onGo: () => void;
  /** Throws the saved game away; there is none to throw away without it. */
  onRestart?: () => void;
}

/** The first screen: a picture, the level, the time and place in two sentences, one button. */
export function Cover({ art, children, levels, level, onLevel, modes, action, progress, onGo, onRestart }: Props) {
  const [sure, setSure] = useState(false);
  return (
    <div className="rq-cover">
      {art}
      <a className="rq-icon" href={import.meta.env.BASE_URL} aria-label={tx('关闭，回到所有 app', 'Close and return to all ideas')}>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path d="M5 5 19 19M19 5 5 19" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </a>
      <div className="rq-cover__text">
        <h1>{tx('骰定半岛', 'Dice of Iberia')}</h1>
        <div className="rq-cover__levels">
          {levels.map((l) => (
            <button key={l.id} type="button" aria-pressed={l.id === level} onClick={() => onLevel(l.id)}>
              {l.name}
            </button>
          ))}
        </div>
        <p>{children}</p>
        {modes && (
          <div className="rq-cover__levels">
            {modes.map((m) => (
              <button key={m.id} type="button" aria-pressed={m.on} disabled={!m.onPick} onClick={m.onPick}>
                {m.name}
              </button>
            ))}
          </div>
        )}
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

/** Toledo on its rock, still in the light, and a black fleet that fills the sea below. */
export function Sails() {
  const ships: [number, number, number][] = [[52, 318, 0.8], [128, 308, 0.6], [214, 316, 0.75], [306, 310, 0.65], [90, 356, 1.2], [182, 348, 1.05], [280, 360, 1.3], [34, 408, 1.7], [146, 416, 1.9], [250, 420, 2], [334, 412, 1.7]];
  return (
    <svg className="rq-cover__art" viewBox="0 0 360 640" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <defs>
        <linearGradient id="rq-storm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a1520" />
          <stop offset="0.6" stopColor="#a23a2a" />
          <stop offset="1" stopColor="#f0a45c" />
        </linearGradient>
      </defs>
      <rect width="360" height="300" fill="url(#rq-storm)" />
      <circle cx="180" cy="188" r="62" fill="#ffd48a" opacity="0.55" />
      <path d="M70 288C92 232 126 206 180 204S268 232 290 288Z" fill="#6b4630" />
      <path d="M112 226V196H120V202H128V196H136V178H143V184H150V178H157V150H165V157H172V150H188V157H195V150H203V178H210V184H217V178H224V196H232V202H240V196H248V226C222 208 138 208 112 226Z" fill="#e2b56e" />
      <path d="M172 212V190A8 8 0 0 1 188 190V212Z" fill="#4a2c20" />
      <path d="M180 150V120" stroke="#2a1d1b" strokeWidth="2.4" />
      <path d="M180 120 208 127 180 135Z" fill="#f4cf5a" />
      <path d="M0 282C70 272 130 288 190 282S300 274 360 282V640H0Z" fill="#3b2b38" />
      <path d="M0 330C100 320 240 340 360 328V640H0Z" fill="#251b27" />
      {ships.map(([x, y, s]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M0-24C13-18 18-7 16 4H0ZM-3-18C-11-11-15-4-15 4H-3ZM-20 7H20C18 14 14 17 9 17H-9C-15 17-18 13-20 7Z" fill="#0b090c" stroke="#8d3426" strokeWidth="0.7" />
        </g>
      ))}
    </svg>
  );
}

/** Two armies face each other over the plain, green against red, and a small gold banner watches from a hill. */
export function TwoBanners() {
  const flag = (x: number, y: number, size: number, fill: string, back: boolean) => (
    <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${back ? -size : size} ${size})`}>
      <path d="M0 0V-70" stroke="#2a1d1b" strokeWidth="3" strokeLinecap="round" />
      <path d="M0-69C14-75 26-61 44-68L38-54 44-40C26-34 14-48 0-41Z" fill={fill} />
      <path d="M-14 26C-14 8-8 0 0 0S14 8 14 26Z" fill="#33282a" />
      <circle cy="-8" r="8" fill="#33282a" />
    </g>
  );
  return (
    <svg className="rq-cover__art" viewBox="0 0 360 640" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <defs>
        <linearGradient id="rq-smoke" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#54364a" />
          <stop offset="0.6" stopColor="#c9734f" />
          <stop offset="1" stopColor="#f3c07a" />
        </linearGradient>
      </defs>
      <rect width="360" height="300" fill="url(#rq-smoke)" />
      {/* The palace burns between them */}
      <path d="M118 236V196H128V204H136V196H146V176H156C156 160 164 152 172 148V140H176V148C184 152 192 160 192 176H204V196H214V204H222V196H232V236Z" fill="#6d3f3c" />
      <path d="M178 176C172 160 184 156 180 138 194 148 200 164 192 176ZM140 196C136 186 144 182 142 170 152 178 156 188 150 196Z" fill="#ffd27a" />
      <path d="M186 138C170 118 200 104 182 82S196 46 176 22C214 40 200 66 210 84S204 118 200 140Z" fill="#3b2735" opacity="0.5" />
      <path d="M0 244C70 228 130 240 190 234S300 226 360 240V640H0Z" fill="#8a5a3e" />
      <path d="M0 300C90 284 220 312 360 290V640H0Z" fill="#6d4433" />
      {([[34, 262, 0.62], [84, 268, 0.68], [30, 312, 0.95], [98, 318, 1]] as const).map(([x, y, s]) => flag(x, y, s, '#3f8f58', false))}
      {([[330, 258, 0.62], [278, 266, 0.68], [334, 308, 0.95], [264, 316, 1]] as const).map(([x, y, s]) => flag(x, y, s, '#b5563a', true))}
      <path d="M40 470C90 392 140 372 182 370S280 398 330 470L360 640H0Z" fill="#402a28" />
      {flag(178, 372, 1.05, '#f0c14a', false)}
      <path d="M0 440C100 420 260 424 360 440V640H0Z" fill="#2b1d22" />
    </svg>
  );
}

/** The sun goes dark over Simancas and the river, with the caliph's tents on the near bank. */
export function Eclipse() {
  const tents: [number, number, number][] = [
    [66, 372, 1],
    [150, 352, 0.7],
    [232, 366, 0.9],
    [312, 350, 0.75],
  ];
  return (
    <svg className="rq-cover__art" viewBox="0 0 360 640" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <defs>
        <linearGradient id="rq-dusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b2140" />
          <stop offset="0.7" stopColor="#6d5470" />
          <stop offset="1" stopColor="#d99a6c" />
        </linearGradient>
        <radialGradient id="rq-corona">
          <stop offset="0.4" stopColor="#fff2cf" />
          <stop offset="0.55" stopColor="#ffd98a" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="360" height="270" fill="url(#rq-dusk)" />
      <circle cx="244" cy="96" r="76" fill="url(#rq-corona)" />
      <circle cx="244" cy="96" r="31" fill="#1a1c33" />
      <path d="M0 236C60 216 110 232 170 222S290 206 360 226V300H0Z" fill="#4b4358" />
      {/* The town on its hill */}
      <path d="M10 262C40 226 66 206 96 204S150 220 188 262Z" fill="#6b5a55" />
      <path d="M58 212V176H66V182H74V176H82V160H90V166H98V160H106V166H112V184H120V178H128V184H136V178H142V214Z" fill="#c9a77c" />
      <path d="M94 212V196A6 6 0 0 1 106 196V212Z" fill="#4a3328" />
      <path d="M98 160V136" stroke="#2a1d1b" strokeWidth="2" />
      <path d="M98 136 120 141 98 147Z" fill="#e8e2f2" />
      <path d="M0 262C80 250 150 274 220 262S320 254 360 262V304C290 292 220 318 150 304S50 296 0 306Z" fill="#7d93ad" />
      <path d="M0 300C60 292 110 306 160 302S290 290 360 300V640H0Z" fill="#7a5a45" />
      <path d="M0 384C90 366 200 392 360 374V640H0Z" fill="#54392f" />
      {tents.map(([x, y, s]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M-40 0-6-46H6L40 0Z" fill="#3f8a55" />
          <path d="M-6-46H6L14 0H-14Z" fill="#f0dcb4" />
          <path d="M0-14 8 0H-8Z" fill="#3a231c" />
          <path d="M0-46V-64" stroke="#2a1d1b" strokeWidth="2.4" />
          <path d="M0-64 18-59 0-53Z" fill="#f2f0e4" />
        </g>
      ))}
    </svg>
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

export function Crossing() {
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

/** A river valley between steep mountains, with the cave where Pelayo's men wait. */
export function Mountains() {
  return (
    <svg className="rq-cover__art" viewBox="0 0 360 640" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <defs>
        <linearGradient id="rq-dawn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3d5b7c" />
          <stop offset="0.7" stopColor="#b9c9c4" />
          <stop offset="1" stopColor="#f2e3bd" />
        </linearGradient>
      </defs>
      <rect width="360" height="640" fill="url(#rq-dawn)" />
      <path d="M0 190 40 132 66 158 108 84 146 146 176 112 214 170 252 74 296 140 322 112 360 160V640H0Z" fill="#7f97a3" />
      <path d="M108 84 146 146 128 138 116 152 104 126 92 136 84 126ZM252 74 296 140 274 128 262 146 246 116 234 130 226 140Z" fill="#eef3f2" />
      <g transform="translate(0 -128)">
      <path d="M0 262 56 188 98 236 142 286 172 330 206 282 262 202 306 246 360 180V800H0Z" fill="#55775f" />
      <path d="M0 330 62 262 116 330 158 420 178 520H0Z" fill="#33543f" />
      {/* The rock with the cave */}
      <path d="M360 226 300 238 262 268 240 330 214 372 196 440 190 520H360Z" fill="#6b6660" />
      <path d="M300 238 262 268 240 330 214 372 196 440 190 520H226L240 440 268 380 282 320Z" fill="#87817a" />
      <path d="M276 392C274 362 288 346 306 346S338 364 336 392Z" fill="#1f1d22" />
      <path d="M294 392C294 376 299 368 306 368S318 376 318 392Z" fill="#e39a3f" />
      <path d="M300 392C300 382 303 377 306 377S312 382 312 392Z" fill="#ffe2a0" />
      <path d="M172 330C166 372 190 392 176 430S132 480 150 800H262C214 560 188 500 196 450S192 372 172 330Z" fill="#a9c6cb" />
      <g fill="#1f3a2c">
        <path d="M22 420 40 366 58 420ZM60 452 82 386 104 452ZM8 486 32 412 56 486ZM100 500 118 446 136 500ZM330 474 344 428 358 474ZM292 498 310 440 328 498Z" />
      </g>
      {/* A column of men with a green banner comes up the river. */}
      <g fill="#2a1d1b">
        <circle cx="150" cy="462" r="4" />
        <circle cx="160" cy="476" r="4.6" />
        <circle cx="146" cy="488" r="5.2" />
        <circle cx="164" cy="500" r="5.8" />
        <path d="M146 466H154L156 482H144ZM155 481H165L167 498H153ZM140 493H152L155 512H137ZM157 506H171L174 528H154Z" />
      </g>
      <path d="M170 520V452" stroke="#2a1d1b" strokeWidth="2.4" />
      <path d="M170 452 196 460 170 470Z" fill="#2f7d4a" />
      </g>
    </svg>
  );
}
