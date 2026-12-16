import { useId } from 'react';
import { PEOPLE, nameOf } from './people';
import type { Look } from './types';

/** Hand-drawn style caricatures: each person's look in people.ts picks the parts. */

const SKIN = '#f1c9a5';
const PALE = '#fbe9dd';
const GOLD = '#e0b030';
const INK = '#3a2a20';

function has(look: Look, x: NonNullable<Look['extra']>[number]) {
  return look.extra?.includes(x) ?? false;
}

/** `noCrown`: draw a crowned person bare-headed, for the years before they reign. */
export function Avatar({ id, size = 40, className, noCrown }: { id: string; size?: number; className?: string; noCrown?: boolean }) {
  const clip = useId();
  const p = PEOPLE[id];
  if (!p) return null;
  const look = noCrown && p.look.hat === 'crown' ? { ...p.look, hat: undefined } : p.look;
  const female = p.sex === 'f';
  const kid = has(look, 'child') || has(look, 'baby');
  const skin = has(look, 'pale') ? PALE : SKIN;
  const hair = look.hair ?? INK;
  const coat = look.coat ?? '#555';
  const rx = has(look, 'wide') ? 13.5 : kid ? 10 : 11;
  const ry = kid ? 11.5 : 13;
  const cy = kid ? 32 : 30;
  const eyeY = cy - 1;
  const jaw = look.jaw ?? 0;

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label={nameOf(id)}
    >
      <defs>
        <clipPath id={clip}>
          <circle cx="32" cy="32" r="32" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <rect width="64" height="64" className={`rc-dyn-bg rc-dyn-${p.dynasty}`} />
        {has(look, 'halo') && <circle cx="32" cy={cy - 6} r="17" fill="none" stroke={GOLD} strokeWidth="2.5" opacity="0.8" />}
        {/* hair behind the head */}
        {(look.hairStyle === 'long' || (female && !look.hairStyle && !look.hat)) && (
          <path d={`M${32 - rx - 3} ${cy - 4} Q${32 - rx - 5} ${cy + 18} ${32 - rx + 1} ${cy + 20} L${32 + rx - 1} ${cy + 20} Q${32 + rx + 5} ${cy + 18} ${32 + rx + 3} ${cy - 4} Z`} fill={hair} />
        )}
        {look.hat === 'veil' && <path d={`M${32 - rx - 6} 64 L${32 - rx - 4} ${cy - 8} Q32 ${cy - 22} ${32 + rx + 4} ${cy - 8} L${32 + rx + 6} 64 Z`} fill="#1a1a1a" />}
        {look.hat === 'french' && <path d={`M${32 - rx - 3} ${cy + 10} Q${32 - rx - 6} ${cy - 16} 32 ${cy - 17} Q${32 + rx + 6} ${cy - 16} ${32 + rx + 3} ${cy + 10} L${32 + rx + 3} 48 L${32 - rx - 3} 48 Z`} fill="#111" />}
        {look.hat === 'hennin' && (
          <>
            <path d={`M${32 + 2} ${cy - 10} L${32 + 22} ${cy - 30} L${32 + 10} ${cy - 6} Z`} fill="#ececec" opacity="0.9" />
            <path d={`M${32 - 8} ${cy - 9} L${32 + 16} ${cy - 30} L${32 + 10} ${cy - 6} Z`} fill={coat} />
          </>
        )}
        {/* body */}
        <path
          d={has(look, 'hunch') ? 'M4 64 C6 48 18 43 30 45 C42 46 54 50 58 64 Z' : 'M6 64 C8 50 20 46 32 46 C44 46 56 50 58 64 Z'}
          fill={coat}
        />
        <rect x="28.5" y={cy + 9} width="7" height="9" fill={skin} />
        {look.collar === 'square' && <path d="M22 50 L42 50 L40 58 L24 58 Z" fill={skin} stroke="#f3e6c8" strokeWidth="1.5" />}
        {look.collar === 'fur' && <path d="M8 58 C14 48 22 46 26 47 L26 64 L8 64 Z M56 58 C50 48 42 46 38 47 L38 64 L56 64 Z" fill="#6b4a2b" opacity="0.9" />}
        {look.collar === 'armor' && <path d="M12 56 Q32 44 52 56 L52 64 L12 64 Z" fill="#9aa3ad" stroke="#6b737c" strokeWidth="1" />}
        {look.collar === 'ruff' && (
          <ellipse cx="32" cy={cy + 15} rx="15" ry="5.5" fill="#fafafa" stroke="#c9c9c9" strokeWidth="1.2" strokeDasharray="2 1.5" />
        )}
        {has(look, 'pearls') && (
          <path d={`M24 ${cy + 21} Q32 ${cy + 26} 40 ${cy + 21}`} fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="0.1 2.4" strokeLinecap="round" />
        )}
        {has(look, 'b-pendant') && (
          <path
            d={`M30.5 ${cy + 21} v6 h2 a1.5 1.5 0 0 0 0 -3 h-2 h1.8 a1.5 1.5 0 0 0 0 -3 Z`}
            fill="none"
            stroke={GOLD}
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        )}
        {/* head */}
        <ellipse cx={32 - rx + 0.5} cy={cy + 1} rx="2" ry="3" fill={skin} />
        <ellipse cx={32 + rx - 0.5} cy={cy + 1} rx="2" ry="3" fill={skin} />
        <ellipse cx="32" cy={cy} rx={rx} ry={ry} fill={skin} />
        {look.hat === 'wimple' && (
          <path d={`M${32 - rx - 2} ${cy - 6} Q${32 - rx - 3} ${cy + 16} 32 ${cy + 16} Q${32 + rx + 3} ${cy + 16} ${32 + rx + 2} ${cy - 6} Q32 ${cy - 22} ${32 - rx - 2} ${cy - 6} Z M${32 - rx + 3} ${cy - 3} Q32 ${cy - 13} ${32 + rx - 3} ${cy - 3} L${32 + rx - 3} ${cy + 6} Q32 ${cy + 12} ${32 - rx + 3} ${cy + 6} Z`} fill="#f6f6f2" fillRule="evenodd" stroke="#ccc" strokeWidth="0.6" />
        )}
        {/* hair in front */}
        <FrontHair look={look} hair={hair} rx={rx} cy={cy} ry={ry} female={female} />
        {/* face */}
        <Face look={look} eyeY={eyeY} cy={cy} ry={ry} jaw={jaw} kid={kid} />
        <Beard look={look} hair={hair} rx={rx} cy={cy} ry={ry} jaw={jaw} />
        {jaw > 0 && <Jaw jaw={jaw} cy={cy} ry={ry} skin={skin} />}
        <Hat look={look} rx={rx} cy={cy} ry={ry} coat={coat} />
      </g>
    </svg>
  );
}

interface PartProps {
  look: Look;
  rx: number;
  cy: number;
  ry: number;
}

function FrontHair({ look, hair, rx, cy, female }: PartProps & { hair: string; female: boolean }) {
  const top = cy - 13;
  const style = look.hairStyle ?? (female ? 'long' : 'short');
  if (style === 'bald') return null;
  if (look.hat === 'wimple' || look.hat === 'veil') return null;
  if (style === 'curly') {
    const dots = [-10, -6, -2, 2, 6, 10].map((x, i) => (
      <circle key={i} cx={32 + x} cy={top + 3 - (Math.abs(x) < 7 ? 2 : 0)} r="4.2" fill={hair} />
    ));
    return (
      <g>
        {dots}
        <circle cx={32 - rx} cy={cy - 2} r="4" fill={hair} />
        <circle cx={32 + rx} cy={cy - 2} r="4" fill={hair} />
      </g>
    );
  }
  if (style === 'page' || style === 'bob') {
    const len = style === 'page' ? 9 : 4;
    return (
      <path
        d={`M${32 - rx - 1.5} ${cy + len} L${32 - rx - 1.5} ${cy - 4} Q32 ${top - 6} ${32 + rx + 1.5} ${cy - 4} L${32 + rx + 1.5} ${cy + len} L${32 + rx - 2} ${cy + len} L${32 + rx - 2} ${cy - 5} Q32 ${cy - 8} ${32 - rx + 2} ${cy - 5} L${32 - rx + 2} ${cy + len} Z`}
        fill={hair}
      />
    );
  }
  if (style === 'long') {
    return <path d={`M${32 - rx - 1} ${cy - 1} Q${32 - rx} ${top - 4} 32 ${top - 2} Q${32 + rx} ${top - 4} ${32 + rx + 1} ${cy - 1} Q${32 + rx - 3} ${cy - 9} 32 ${cy - 10} Q${32 - rx + 3} ${cy - 9} ${32 - rx - 1} ${cy - 1} Z`} fill={hair} />;
  }
  // short
  return <path d={`M${32 - rx - 0.5} ${cy - 1} Q${32 - rx - 1} ${top - 4} 32 ${top - 3} Q${32 + rx + 1} ${top - 4} ${32 + rx + 0.5} ${cy - 1} Q${32 + rx - 2} ${cy - 8} 32 ${cy - 8.5} Q${32 - rx + 2} ${cy - 8} ${32 - rx - 0.5} ${cy - 1} Z`} fill={hair} />;
}

function Face({ look, eyeY, cy, ry, jaw, kid }: { look: Look; eyeY: number; cy: number; ry: number; jaw: number; kid: boolean }) {
  const dazed = has(look, 'dazed');
  const stern = has(look, 'stern');
  const smirk = has(look, 'smirk');
  const old = has(look, 'old');
  const eyeR = kid ? 1.7 : 1.4;
  const mouthY = cy + ry - 5 + (jaw ? jaw * 1.5 : 0);
  return (
    <g>
      {dazed ? (
        <g stroke={INK} strokeWidth="1.1" fill="none">
          <path d={`M25 ${eyeY} q2 -1.6 4 0`} />
          <path d={`M35 ${eyeY} q2 -1.6 4 0`} />
        </g>
      ) : (
        <g fill={INK}>
          <circle cx="27" cy={eyeY} r={eyeR} />
          <circle cx="37" cy={eyeY} r={eyeR} />
        </g>
      )}
      <g stroke={INK} strokeWidth="1" fill="none" strokeLinecap="round">
        {stern ? (
          <>
            <path d={`M24.5 ${eyeY - 4} L29.5 ${eyeY - 2.6}`} />
            <path d={`M39.5 ${eyeY - 4} L34.5 ${eyeY - 2.6}`} />
          </>
        ) : (
          <>
            <path d={`M24.5 ${eyeY - 3.5} q2.5 -1.4 5 0`} />
            <path d={`M34.5 ${eyeY - 3.5} q2.5 -1.4 5 0`} />
          </>
        )}
        <path d={`M32 ${eyeY + 2} l-1.2 4.2 l2 0.4`} strokeWidth="0.9" />
        {old && (
          <>
            <path d={`M23 ${eyeY + 1} l-1.5 1`} strokeWidth="0.7" />
            <path d={`M41 ${eyeY + 1} l1.5 1`} strokeWidth="0.7" />
            <path d={`M28 ${eyeY - 7} q4 -1 8 0`} strokeWidth="0.6" />
          </>
        )}
      </g>
      {jaw ? null : smirk ? (
        <path d={`M28.5 ${mouthY} q3 1.6 6.5 -1.2`} stroke="#9b3b33" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      ) : stern ? (
        <path d={`M29 ${mouthY + 0.5} h6`} stroke="#9b3b33" strokeWidth="1.2" strokeLinecap="round" />
      ) : (
        <path d={`M29 ${mouthY} q3 2 6 0`} stroke="#9b3b33" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      )}
      {has(look, 'scar') && <path d={`M37.5 ${eyeY + 3} l3 4`} stroke="#a0524a" strokeWidth="1" />}
      {has(look, 'tear') && <path d={`M37 ${eyeY + 2.5} q-1 2 0 3 q1 -1 0 -3 Z`} fill="#6aa3d8" />}
      {(kid || has(look, 'young')) && (
        <g fill="#f08c8c" opacity="0.35">
          <circle cx="24.5" cy={eyeY + 4} r="2" />
          <circle cx="39.5" cy={eyeY + 4} r="2" />
        </g>
      )}
    </g>
  );
}

/** The Habsburg jaw: a jutting chin and a heavy, hanging lower lip, drawn over any beard. */
function Jaw({ jaw, cy, ry, skin }: { jaw: number; cy: number; ry: number; skin: string }) {
  const y = cy + ry - 3;
  return (
    <g>
      <path d={`M${25 - jaw} ${y - 3} Q${24 - jaw} ${y + 6 + jaw * 2} 32 ${y + 7 + jaw * 2.5} Q${40 + jaw} ${y + 6 + jaw * 2} ${39 + jaw} ${y - 3} Z`} fill={skin} />
      <path d={`M28.5 ${y - 2.5} q3.5 1 7 0`} stroke="#9b3b33" strokeWidth="1" fill="none" />
      <ellipse cx="32" cy={y + 0.2} rx={3.8 + jaw * 0.7} ry={1.6 + jaw * 0.6} fill="#c0564b" />
    </g>
  );
}

function Beard({ look, hair, rx, cy, ry, jaw }: PartProps & { hair: string; jaw: number }) {
  const chin = cy + ry + (jaw ? jaw * 2 : 0);
  switch (look.beard) {
    case 'full':
      return (
        <path
          d={`M${32 - rx} ${cy + 2} Q${32 - rx} ${chin + 6} 32 ${chin + 6} Q${32 + rx} ${chin + 6} ${32 + rx} ${cy + 2} Q${32 + rx - 2} ${cy + 9} 36 ${cy + 7} Q32 ${cy + 5.5} 28 ${cy + 7} Q${32 - rx + 2} ${cy + 9} ${32 - rx} ${cy + 2} Z M28.5 ${chin - 4} Q32 ${chin - 2} 35.5 ${chin - 4} Q32 ${chin - 6} 28.5 ${chin - 4} Z`}
          fill={hair}
          fillRule="evenodd"
        />
      );
    case 'short':
      return (
        <path
          d={`M${32 - rx + 1} ${cy + 5} Q${32 - rx + 2} ${chin + 2} 32 ${chin + 2.5} Q${32 + rx - 2} ${chin + 2} ${32 + rx - 1} ${cy + 5} Q${32 + rx - 3} ${chin - 3} 32 ${chin - 2} Q${32 - rx + 3} ${chin - 3} ${32 - rx + 1} ${cy + 5} Z M28 ${cy + 7.5} Q32 ${cy + 5.5} 36 ${cy + 7.5} Q32 ${cy + 6.8} 28 ${cy + 7.5} Z`}
          fill={hair}
        />
      );
    case 'goatee':
      return (
        <g fill={hair}>
          <path d={`M27.5 ${cy + 7.5} Q32 ${cy + 5} 36.5 ${cy + 7.5} Q32 ${cy + 6.6} 27.5 ${cy + 7.5} Z`} />
          <path d={`M30 ${chin - 1.5} L34 ${chin - 1.5} L32 ${chin + 4} Z`} />
        </g>
      );
    case 'stubble':
      return <path d={`M${32 - rx + 2} ${cy + 5} Q32 ${chin + 2} ${32 + rx - 2} ${cy + 5}`} stroke={hair} strokeWidth="3" fill="none" opacity="0.35" />;
    default:
      return null;
  }
}

function Hat({ look, rx, cy, coat }: PartProps & { coat: string }) {
  const top = cy - 13;
  switch (look.hat) {
    case 'crown':
      return (
        <g>
          <path d={`M${32 - rx + 1} ${top + 1} L${32 - rx + 1} ${top - 8} L${32 - rx / 2} ${top - 3} L32 ${top - 10} L${32 + rx / 2} ${top - 3} L${32 + rx - 1} ${top - 8} L${32 + rx - 1} ${top + 1} Z`} fill={GOLD} stroke="#a07a10" strokeWidth="0.8" />
          <circle cx="32" cy={top - 2} r="1.4" fill="#c0392b" />
        </g>
      );
    case 'cap':
      return (
        <g>
          <ellipse cx="31" cy={top + 0.5} rx={rx + 4} ry="4" fill="#111" transform={`rotate(-8 31 ${top})`} />
          <path d={`M${32 + 3} ${top - 2} q8 -6 12 -2`} stroke="#fafafa" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'tall':
      return (
        <g fill="#111">
          <path d={`M${32 - rx + 2} ${top + 1} L${32 - rx + 4} ${top - 13} Q32 ${top - 15} ${32 + rx - 4} ${top - 13} L${32 + rx - 2} ${top + 1} Z`} />
          <ellipse cx="32" cy={top + 1} rx={rx + 5} ry="2.4" />
        </g>
      );
    case 'gable':
      return (
        <path
          d={`M${32 - rx - 3} ${cy + 12} L${32 - rx - 2} ${cy - 6} L32 ${top - 8} L${32 + rx + 2} ${cy - 6} L${32 + rx + 3} ${cy + 12} L${32 + rx - 1} ${cy + 12} L${32 + rx - 1} ${cy - 5} L32 ${top - 3} L${32 - rx + 1} ${cy - 5} L${32 - rx + 1} ${cy + 12} Z`}
          fill="#1a1a1a"
          stroke={GOLD}
          strokeWidth="1"
        />
      );
    case 'french':
      return <path d={`M${32 - rx - 1} ${cy - 2} Q32 ${top - 9} ${32 + rx + 1} ${cy - 2}`} stroke={GOLD} strokeWidth="2" fill="none" strokeDasharray="0.1 2.2" strokeLinecap="round" />;
    case 'coif':
      return <path d={`M${32 - rx - 2} ${cy} Q${32 - rx - 2} ${top - 6} 32 ${top - 6} Q${32 + rx + 2} ${top - 6} ${32 + rx + 2} ${cy} Q32 ${cy - 7} ${32 - rx - 2} ${cy} Z`} fill="#f4f0e4" stroke="#c9b98f" strokeWidth="1" />;
    case 'mourning':
      return <path d={`M${32 - rx - 2} ${cy + 2} Q${32 - rx - 3} ${top - 4} ${32 - 4} ${top - 2} L32 ${top + 3} L${32 + 4} ${top - 2} Q${32 + rx + 3} ${top - 4} ${32 + rx + 2} ${cy + 2} Q${32 + rx - 1} ${cy - 6} 32 ${cy - 7} Q${32 - rx + 1} ${cy - 6} ${32 - rx - 2} ${cy + 2} Z`} fill="#fbfbfb" stroke="#bdbdbd" strokeWidth="0.8" />;
    case 'helmet':
      return <path d={`M${32 - rx - 1} ${cy - 1} Q32 ${top - 10} ${32 + rx + 1} ${cy - 1} Z`} fill="#8c959e" />;
    case 'bicorne':
      return (
        <g>
          <path d={`M${32 - rx - 9} ${cy - 3} Q32 ${top - 15} ${32 + rx + 9} ${cy - 3} Q32 ${top + 1} ${32 - rx - 9} ${cy - 3} Z`} fill="#161616" />
          <circle cx={32 + 3} cy={top - 4} r="2.2" fill="#c0392b" stroke="#f4f4f4" strokeWidth="0.8" />
        </g>
      );
    case 'hennin':
      return <path d={`M${32 - rx} ${cy - 5} Q32 ${top - 5} ${32 + rx} ${cy - 5}`} stroke={coat} strokeWidth="3" fill="none" />;
    default:
      return null;
  }
}
