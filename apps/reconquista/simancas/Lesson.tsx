import { tx } from '../../../shared/i18n';
import { Face } from '../DieView';
import { Castle, Coin, SiegeMark } from '../parts';
import { Banners, Heart, Return, Swords } from './icons';

function Die({ x, y, face, of }: { x: number; y: number; face: number; of: 'leon' | 'castile' | 'caliph' }) {
  return (
    <svg x={x} y={y} width={22} height={22} viewBox="0 0 22 22" className={`rq-lesson__die ${of}`}>
      <rect x="1" y="1" width="20" height="20" rx="5" />
      <Face face={face} />
    </svg>
  );
}

const ARROW = 'M0,0H18M12,-6L18,0L12,6';

/** The sign on an ally's card that he will send a die. */
function Sends({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x},${y})`} className="rq-lesson__sends">
      <rect width="28" height="28" rx="6" />
      <svg x="5" y="3" width="18" height="12.6">
        <Return />
      </svg>
      <rect x="7" y="18" width="6" height="6" rx="1.5" className="on" />
      <rect x="15" y="18" width="6" height="6" rx="1.5" className="off" />
    </g>
  );
}

/** The signs of the ally's card, without words. Help brings a heart; hearts and a line that goes well light up the arrow, and a die comes. */
export function HelpLesson() {
  return (
    <svg
      className="rq-lesson"
      viewBox="0 0 280 66"
      role="img"
      aria-label={tx('援助盟友，他多一颗心。红心多，自己又打得过，标记就亮起，下周派骰子给你。', 'Help an ally and he gains a heart. With many hearts and a line that goes well, the sign lights up and he sends you a die next week.')}
    >
      <Die x={72} y={4} face={4} of="leon" />
      <path d={ARROW} transform="translate(102,15)" className="rq-lesson__arrow" />
      <svg x={129} y={4} width={29} height={22} className="rq-lesson__icon">
        <Swords />
      </svg>
      <path d={ARROW} transform="translate(167,15)" className="rq-lesson__arrow" />
      <text x={194} y={21}>+</text>
      <svg x={206} y={4} width={22} height={22}>
        <Heart />
      </svg>
      <svg x={2} y={39} width={22} height={22}>
        <Heart />
      </svg>
      <text x={25} y={56}>+</text>
      <Die x={37} y={39} face={6} of="castile" />
      <Die x={60} y={39} face={5} of="castile" />
      <text x={84} y={56}>&gt;</text>
      <Die x={96} y={39} face={3} of="caliph" />
      <Die x={119} y={39} face={1} of="caliph" />
      <Die x={142} y={39} face={2} of="caliph" />
      <path d={ARROW} transform="translate(170,50)" className="rq-lesson__arrow" />
      <Sends x={195} y={36} />
      <path d={ARROW} transform="translate(229,50)" className="rq-lesson__arrow" />
      <Die x={255} y={39} face={5} of="castile" />
    </svg>
  );
}

/** Why to help: an ally who takes the fort at the end of his road joins, and every week the best of his three dice fights for the camp. */
export function JoinLesson() {
  return (
    <svg
      className="rq-lesson"
      viewBox="0 0 250 66"
      role="img"
      aria-label={tx('帮盟友攻下敌堡，他来会师。他每周掷 3 颗，最大的给你，一起打大营。', 'Help an ally take the enemy’s fort: he joins you. Every week he rolls 3 dice and gives you the best, and you take the camp together.')}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <rect key={i} x={26 + i * 13} y={11} width={10} height={9} rx={2} className="rq-lesson__step" />
      ))}
      <svg x={95} y={5} width={26} height={21} className="rq-lesson__siege">
        <SiegeMark />
      </svg>
      <svg x={125} y={5} width={22} height={20} className="rq-lesson__castle">
        <Castle />
      </svg>
      <path d={ARROW} transform="translate(155,15)" className="rq-lesson__arrow" />
      <svg x={181} y={1} width={43} height={28} className="rq-lesson__banners">
        <Banners />
      </svg>
      <g className="rq-lesson__better">
        <Die x={14} y={39} face={6} of="castile" />
      </g>
      <g opacity={0.45}>
        <Die x={39} y={39} face={3} of="castile" />
        <Die x={63} y={39} face={2} of="castile" />
      </g>
      <path d={ARROW} transform="translate(93,50)" className="rq-lesson__arrow" />
      <Die x={120} y={39} face={6} of="castile" />
      <text x={145} y={56}>+</text>
      <Die x={157} y={39} face={6} of="leon" />
      <path d={ARROW} transform="translate(187,50)" className="rq-lesson__arrow" />
      <svg x={211} y={39} width={26} height={24} className="rq-lesson__castle">
        <Castle />
      </svg>
    </svg>
  );
}

/** A die in the economy brings gold, and gold makes a die better: here +2 when it helps an ally. */
export function GoldLesson() {
  return (
    <svg
      className="rq-lesson"
      viewBox="0 0 250 66"
      role="img"
      aria-label={tx('骰子放进经济格，几点得几金。金币用来升级骰子，升级过的去援助时 +2。', 'A die in the economy brings its points in gold. Gold upgrades a die; upgraded, it adds 2 when it helps an ally.')}
    >
      <Die x={62} y={4} face={3} of="leon" />
      <path d={ARROW} transform="translate(92,15)" className="rq-lesson__arrow" />
      <rect x={119} y={2} width={26} height={26} rx={6} className="rq-lesson__square" />
      <svg x={124} y={7} width={16} height={16} opacity={0.45}>
        <Coin />
      </svg>
      <path d={ARROW} transform="translate(153,15)" className="rq-lesson__arrow" />
      <text x={179} y={21}>3</text>
      <svg x={191} y={4} width={22} height={22}>
        <Coin />
      </svg>
      <text x={25} y={56}>6</text>
      <svg x={37} y={39} width={22} height={22}>
        <Coin />
      </svg>
      <path d={ARROW} transform="translate(67,50)" className="rq-lesson__arrow" />
      <g className="rq-lesson__better">
        <Die x={95} y={39} face={4} of="leon" />
      </g>
      <path d={ARROW} transform="translate(126,50)" className="rq-lesson__arrow" />
      <svg x={153} y={39} width={29} height={22} className="rq-lesson__icon">
        <Swords />
      </svg>
      <text x={189} y={56}>4+2</text>
    </svg>
  );
}
