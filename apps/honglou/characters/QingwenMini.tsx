import { useState } from 'react';
import type { MiniProps } from '../types';

/** White slips always in the rumour bag; red slips are the rumour stat. */
const WHITE = 6;

export function QingwenMini(props: MiniProps) {
  return props.event.special === 'draw' ? <RumourDraw {...props} /> : <Embroidery {...props} />;
}

/** Push-your-luck: each stitch adds craft, but the thread may snap and lose this round. */
function Embroidery({ onDone }: MiniProps) {
  const [stitches, setStitches] = useState(0);
  const [snapped, setSnapped] = useState(false);
  const risk = Math.min(0.9, 0.1 + stitches * 0.08);

  const stitch = () => {
    if (Math.random() < risk) setSnapped(true);
    else setStitches((n) => n + 1);
  };

  const finish = () => {
    if (snapped) onDone({ qi: -3 }, '线断了，这一回的针线都白费了，心里好不气闷。');
    else onDone({ yi: stitches * 3 }, stitches ? `绣了 ${stitches} 针，手艺 +${stitches * 3}。` : '今日没动针线。');
  };

  return (
    <div className="hl-mini">
      <h3 className="hl-mini__title">灯下针黹</h3>
      <p className="hl-mini__hint">
        每绣一针手艺 +3，可针越多越容易断线，断了这一回全白费。见好就收。
      </p>
      <p className="hl-stitches" aria-live="polite">
        {snapped ? '线断了' : `已绣 ${stitches} 针`}
        {!snapped && <span className="hl-stitches__risk">下一针断线的机会约 {Math.round(risk * 100)}%</span>}
      </p>
      <div className="hl-actions">
        {!snapped && (
          <button type="button" className="hl-btn" onClick={stitch}>
            再绣一针
          </button>
        )}
        <button type="button" className="hl-btn hl-btn--primary" onClick={finish}>
          {snapped ? '罢了' : '收针'}
        </button>
      </div>
    </div>
  );
}

/** At key moments a slip is drawn from the rumour bag; a red slip means expulsion. */
function RumourDraw({ run, onDone }: MiniProps) {
  const red = run.stats.chan;
  const [drawn, setDrawn] = useState<'white' | 'red' | null>(null);
  const canMend = run.stats.yi >= 60 && run.stats.bao === 0;

  const draw = () => setDrawn(Math.random() * (WHITE + red) < red ? 'red' : 'white');

  const finish = () => {
    if (drawn === 'white') onDone({ chan: -1 }, '抽着一支白签，这一回躲过去了。袋中红签少了一支。');
    else if (canMend) onDone({ bao: 1, yi: -30 }, '抽着红签。幸而补雀金裘的功劳还在，宝玉替你挡了这一回。');
    else onDone({ zhu: 1 }, '抽着红签。');
  };

  return (
    <div className="hl-mini">
      <h3 className="hl-mini__title">谗言签袋</h3>
      <p className="hl-mini__hint">
        袋中白签 {WHITE} 支，红签 {red} 支。抽着红签便要被撵出去
        {canMend ? '，不过手艺够好，补裘之功能抵一回' : ''}。
      </p>
      <div className="hl-bag" aria-hidden="true">
        {Array.from({ length: WHITE }, (_, i) => (
          <span key={`w${i}`} className="hl-slip" />
        ))}
        {Array.from({ length: red }, (_, i) => (
          <span key={`r${i}`} className="hl-slip is-red" />
        ))}
      </div>
      {drawn && (
        <p className={`hl-draw ${drawn === 'red' ? 'is-red' : ''}`} aria-live="polite">
          {drawn === 'red' ? '红签' : '白签'}
        </p>
      )}
      {drawn ? (
        <button type="button" className="hl-btn hl-btn--primary" onClick={finish}>
          往下看
        </button>
      ) : (
        <button type="button" className="hl-btn hl-btn--primary" onClick={draw}>
          抽一支签
        </button>
      )}
    </div>
  );
}
