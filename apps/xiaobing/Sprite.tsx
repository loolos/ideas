// Original SVG soldiers, drawn facing right in a 48×48 box. CSS animates the poses.
import { useEffect, useState, type CSSProperties } from 'react';
import type { Dir, Pose, Side } from './engine';
import { FRAMES, SPRITES, type SpriteSet } from './sprites';
import type { Kind } from './stages';

const COLORS: Record<Side, { coat: string; trim: string; plume: string }> = {
  blue: { coat: '#2f5fb8', trim: '#9cc0ff', plume: '#e23b2e' },
  yellow: { coat: '#c99a2e', trim: '#fff0b0', plume: '#7a4b25' },
  red: { coat: '#b0322a', trim: '#ffb08a', plume: '#2a2a2a' },
};

const SKIN = '#f1c793';
const IRON = '#c9d1da';
const WOOD = '#7a4b25';

function Body({ side, gold }: { side: Side; gold?: boolean }) {
  const c = COLORS[side];
  return (
    <g>
      {/* legs */}
      <rect x="18" y="35" width="4.5" height="8" rx="1.5" fill="#3a2f28" className="xb-leg xb-leg--a" />
      <rect x="25" y="35" width="4.5" height="8" rx="1.5" fill="#3a2f28" className="xb-leg xb-leg--b" />
      {/* coat and armour */}
      <path d="M15 24 Q24 19 33 24 L34 37 Q24 40 14 37 Z" fill={c.coat} />
      <path d="M17 25 Q24 22 31 25 L31 32 Q24 34 17 32 Z" fill={gold ? '#e2b746' : c.trim} opacity="0.9" />
      <rect x="15" y="32" width="19" height="2.6" fill="#4a2d16" />
      {/* head and helmet */}
      <circle cx="24" cy="16" r="6" fill={SKIN} />
      <circle cx="26.3" cy="16" r="0.9" fill="#222" />
      <path d="M17.5 15 Q18 7.5 24 7.5 Q30 7.5 30.5 15 Z" fill={gold ? '#c99a2e' : '#59606b'} />
      <rect x="17" y="13.6" width="14" height="2" rx="1" fill={gold ? '#f0cc63' : '#8b939e'} />
      <path d="M24 7.5 Q22 3 25.5 1.5 Q25 4.5 27 6 Z" fill={c.plume} className="xb-plume" />
    </g>
  );
}

function Spear() {
  return (
    <g className="xb-weapon">
      <line x1="12" y1="38" x2="42" y2="12" stroke={WOOD} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M41 13 L47 6.5 L44 14.5 Z" fill={IRON} stroke="#8a929c" strokeWidth="0.5" />
      <circle cx="40.5" cy="14" r="1.6" fill="#e23b2e" />
      <circle cx="30" cy="27" r="2.6" fill={SKIN} />
    </g>
  );
}

function Halberd() {
  return (
    <g className="xb-weapon">
      <line x1="10" y1="40" x2="42" y2="10" stroke="#3b2414" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M41 11 L47.5 4 L44.5 13 Z" fill={IRON} />
      <path d="M38 13 Q35 6 40 6 L42 10 Z" fill={IRON} />
      <circle cx="30" cy="27" r="2.8" fill={SKIN} />
    </g>
  );
}

function Bow() {
  return (
    <g className="xb-weapon">
      <path d="M34 12 Q44 25 34 38" fill="none" stroke={WOOD} strokeWidth="2.2" strokeLinecap="round" />
      <line x1="34" y1="12" x2="34" y2="38" stroke="#e8e2d0" strokeWidth="0.7" />
      <line x1="26" y1="25" x2="42" y2="25" stroke="#d9c7a0" strokeWidth="1.2" />
      <path d="M42 23.5 L45.5 25 L42 26.5 Z" fill={IRON} />
      <circle cx="34" cy="25" r="2.4" fill={SKIN} />
    </g>
  );
}

function Quiver() {
  return (
    <g>
      <rect x="11" y="19" width="5" height="13" rx="1.5" fill={WOOD} transform="rotate(-18 13 25)" />
      <path d="M10 18 l1.5 -3 M12.5 18 l1.5 -3.5 M15 18.5 l1.2 -3" stroke="#eee" strokeWidth="1" />
    </g>
  );
}

function Horse({ side }: { side: Side }) {
  return (
    <g className="xb-horse">
      <ellipse cx="22" cy="34" rx="14" ry="6" fill="#6b4226" />
      <path d="M33 31 Q38 22 43 23 Q46 25 44 28 L39 30 Q37 35 34 36 Z" fill="#6b4226" />
      <path d="M36 24 Q38 20 41 22" stroke="#2a1a10" strokeWidth="2" fill="none" />
      <circle cx="42.5" cy="25" r="0.8" fill="#111" />
      <rect x="11" y="37" width="3" height="9" rx="1" fill="#55341d" className="xb-leg xb-leg--a" />
      <rect x="17" y="38" width="3" height="8" rx="1" fill="#55341d" className="xb-leg xb-leg--b" />
      <rect x="27" y="38" width="3" height="8" rx="1" fill="#55341d" className="xb-leg xb-leg--a" />
      <rect x="32" y="37" width="3" height="9" rx="1" fill="#55341d" className="xb-leg xb-leg--b" />
      <path d="M9 31 Q3 33 5 40" stroke="#2a1a10" strokeWidth="2.5" fill="none" />
      <rect x="15" y="28" width="14" height="4" rx="1.5" fill={COLORS[side].coat} />
    </g>
  );
}

function Rider({ side }: { side: Side }) {
  const c = COLORS[side];
  return (
    <g transform="translate(0 -7) scale(0.92) translate(2 0)">
      <path d="M16 24 Q24 19 32 24 L32 33 Q24 35 16 33 Z" fill={c.coat} />
      <path d="M18 25 Q24 22 30 25 L30 30 Q24 32 18 30 Z" fill={c.trim} opacity="0.9" />
      <circle cx="24" cy="16" r="6" fill={SKIN} />
      <circle cx="26.3" cy="16" r="0.9" fill="#222" />
      <path d="M17.5 15 Q18 7.5 24 7.5 Q30 7.5 30.5 15 Z" fill="#59606b" />
      <rect x="17" y="13.6" width="14" height="2" rx="1" fill="#8b939e" />
      <path d="M24 7.5 Q22 3 25.5 1.5 Q25 4.5 27 6 Z" fill={c.plume} className="xb-plume" />
      <g className="xb-weapon">
        <line x1="8" y1="34" x2="46" y2="16" stroke={WOOD} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M45 16.5 L50 13 L47 18.5 Z" fill={IRON} />
        <circle cx="31" cy="27" r="2.6" fill={SKIN} />
      </g>
    </g>
  );
}

function Shield({ side }: { side: Side }) {
  return (
    <g className="xb-shield">
      <rect x="27" y="20" width="11" height="17" rx="3" fill="#8a5a2b" stroke={COLORS[side].trim} strokeWidth="1.4" />
      <circle cx="32.5" cy="28.5" r="2.2" fill={IRON} />
    </g>
  );
}

function SoldierArt({ kind, side }: { kind: Kind; side: Side }) {
  return (
    <svg viewBox="0 0 48 48" className="xb-art" aria-hidden="true">
      <ellipse cx="24" cy="44.5" rx={kind === 'horse' ? 17 : 11} ry="2.8" fill="rgba(0,0,0,0.25)" />
      {kind === 'horse' ? (
        <>
          <Horse side={side} />
          <Rider side={side} />
        </>
      ) : (
        <>
          {kind === 'bow' && <Quiver />}
          {kind === 'general' && <path d="M15 23 Q8 32 11 41 L17 37 Z" fill={COLORS[side].plume} />}
          <Body side={side} gold={kind === 'general'} />
          {kind === 'spear' && <Spear />}
          {kind === 'bow' && <Bow />}
          {kind === 'general' && <Halberd />}
        </>
      )}
      <Shield side={side} />
    </svg>
  );
}

// ---- Pixel sprite strips (see sprites.ts) ----

type Strip = keyof typeof FRAMES;

type Frame = [Strip, number];

interface Anim {
  frames: Frame[];
  ms: number;
  loop: boolean;
  flip: boolean;
}

function animFor(pose: Pose, facing: Dir, weak: boolean): Anim {
  const d = facing === 'down' ? 0 : facing === 'up' ? 1 : 2;
  const flip = facing === 'right';
  const one = (strip: Strip, i: number): Anim => ({ frames: [[strip, i]], ms: 0, loop: false, flip });
  switch (pose) {
    case 'walk':
      return { frames: [['mov', d * 2], ['mov', d * 2 + 1]], ms: 130, loop: true, flip };
    case 'attack':
      return { frames: [0, 1, 2, 3].map((k): Frame => ['atk', d * 4 + k]), ms: 75, loop: false, flip };
    case 'hit':
      return one('spc', 3);
    case 'guard':
      return one('spc', d);
    case 'cheer':
      return { frames: [['spc', 4], ['mov', 6]], ms: 300, loop: true, flip: false };
    case 'dead':
      return one('mov', 9);
    default:
      return weak ? { frames: [['mov', 9], ['mov', 10]], ms: 420, loop: true, flip } : one('mov', 6 + d);
  }
}

function StripFrames({ set, anim }: { set: SpriteSet; anim: Anim }) {
  const [tick, setTick] = useState(0);
  const n = anim.frames.length;
  const { ms, loop } = anim;
  // A one-shot animation stops its timer on the last frame instead of ticking forever.
  const done = !loop && tick >= n - 1;
  useEffect(() => {
    if (n < 2 || done) return;
    const id = setInterval(() => setTick((t) => t + 1), ms);
    return () => clearInterval(id);
  }, [n, ms, done]);
  const [strip, frame] = anim.frames[anim.loop ? tick % n : Math.min(tick, n - 1)];
  const count = FRAMES[strip];
  const style: CSSProperties = {
    backgroundImage: `url(${set[strip]})`,
    backgroundSize: `${count * 100}% 100%`,
    backgroundPosition: `${(frame / (count - 1)) * 100}% 0`,
  };
  return <div className={`xb-px xb-px--${strip}${anim.flip ? ' is-flip' : ''}`} style={style} />;
}

interface UnitArtProps {
  kind: Kind;
  side: Side;
  pose: Pose;
  facing: Dir;
  weak: boolean;
}

/** A unit's picture: the sprite strip when the manifest has one, else the SVG drawing. */
export function UnitArt({ kind, side, pose, facing, weak }: UnitArtProps) {
  const set = SPRITES[`${kind}-${side}`];
  if (!set) {
    return (
      <div className={`xb-svg${facing === 'left' ? ' is-flip' : ''}`}>
        <SoldierArt kind={kind} side={side} />
      </div>
    );
  }
  return <StripFrames key={`${pose}-${facing}-${weak}`} set={set} anim={animFor(pose, facing, weak)} />;
}
