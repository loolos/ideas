import { tx } from '../../../shared/i18n';
import { CREW, KIND_NAME, KIN_PAY, KIN_PORTS, PORTS, POSTS, REST_AFTER, SKILL_AT, STATS, STAT_NAME, TRIPS, type CrewId } from './data';
import { PAIRS, PERSONALS, RESTS, type PairId } from './cards';
import { TALES } from './tales';
import { Home } from './parts';
import { mustRest, skill, type Game } from './engine';

/** Everything about one of the crew: background, how they have grown, practice at each post, and their stories. */
export function CrewAbout({ game, id }: { game: Game; id: CrewId }) {
  const p = CREW[id];
  const now = game.stats[id];
  const streak = game.streak?.[id] ?? 0;
  const mine = PERSONALS.filter((e) => e.who === id);
  const lived = [...mine, ...RESTS.filter((e) => e.who === id)].filter((e) => game.donePersonal.includes(e.id));
  const told = TALES.filter((t) => t.who.includes(id) && game.doneTales?.includes(t.id));
  const ahead = [
    ...new Set(
      [...mine.filter((e) => !game.donePersonal.includes(e.id)), ...TALES.filter((t) => t.port && t.who.includes(id) && t.who.every((c) => game.team.includes(c)) && !told.includes(t))]
        .filter((e) => game.trip <= (e.until ?? TRIPS))
        .map((e) => PORTS[e.port!].name),
    ),
  ];
  const pairs = (Object.keys(PAIRS) as PairId[]).filter((k) => PAIRS[k].who.includes(id));
  const other = (k: PairId) => PAIRS[k].who.find((c) => c !== id)!;
  const met = pairs.filter((k) => game.donePairs.includes(k));
  const mates = [...new Set(pairs.filter((k) => !game.donePairs.includes(k) && game.team.includes(other(k))).map((k) => CREW[other(k)].name))];
  return (
    <div className="xs-good xv-person" id="xv-crew-about">
      <div className="xs-story">
        <p>
          <b>
            {p.name} · {p.role}
          </b>
          <Home id={id} />
          {p.bio}
        </p>
        <div>
          <b>{tx('能力', 'Abilities')}</b>
          <div className="xv-person__stats">
            {STATS.map((s) => (
              <span key={s}>
                {STAT_NAME[s]} {now[s] > p.stats[s] ? <>{p.stats[s]} → <strong className="xs-ok">{now[s]}</strong></> : <strong>{now[s]}</strong>}
              </span>
            ))}
          </div>
          {id === 'joao' && <div>{tx('船上有他，货舱多装 1 份。', 'With him aboard, the hold takes 1 more.')}</div>}
          {id === 'sofia' && (
            <div>{tx(<>
              船上有她，{KIN_PORTS.map((k) => PORTS[k].name).join('和')}的卖价 +{Math.round(KIN_PAY * 100)}%，那里有她父亲的熟人。
            </>, <>With her aboard, sale prices in {KIN_PORTS.map((k) => PORTS[k].name).join(' and ')} are +{Math.round(KIN_PAY * 100)}%: her father had friends there.</>)}</div>
          )}
          {game.weak.includes(id) && <div className="xs-bad">{tx('还没养好，这趟不能上岗，能力各 −1。', 'Not recovered yet: no post this trip, all abilities −1.')}</div>}
        </div>
        <div>
          <b>{tx('岗位熟练', 'Practice at posts')}</b>
          {POSTS.map((x) => {
            const n = game.exp[id]?.[x.id] ?? 0;
            const { bonus, next } = skill(n);
            return (
              <div key={x.id} className="xv-person__post">
                <span>
                  {x.name} <span className="xs-muted">{tx(<>防{KIND_NAME[x.id]}</>, <>vs {KIND_NAME[x.id]}</>)}</span>
                </span>
                <span className="xv-pips" aria-hidden>
                  {Array.from({ length: SKILL_AT[SKILL_AT.length - 1] }, (_, i) => i + 1).map((i) => (
                    <i key={i} className={i <= n ? 'xv-pip xv-pip--on' : 'xv-pip'} />
                  ))}
                </span>
                <span className={bonus ? 'xs-ok' : 'xs-muted'}>
                  {bonus > 0 && tx(`${STAT_NAME[x.stat]} +${bonus}`, `${STAT_NAME[x.stat]} +${bonus}`)}
                  {bonus > 0 && next && tx('，', ', ')}
                  {next ? tx(`再干 ${next - n} 趟${bonus ? '再' : STAT_NAME[x.stat]} +1`, `${next - n} more trips: ${bonus ? '' : `${STAT_NAME[x.stat]} `}+1`) : tx('，练到头了', ', fully trained')}
                </span>
              </div>
            );
          })}
          {streak > 0 && game.trip <= TRIPS && (
            <div className="xs-muted">{mustRest(game, id) ? tx(`连着上岗 ${REST_AFTER} 趟，这趟要歇。`, `On duty ${REST_AFTER} trips in a row: must rest this trip.`) : tx('上趟在岗，这趟再上岗，下趟就得歇。', 'On duty last trip. If on duty again now, must rest next trip.')}</div>
          )}
        </div>
        <div>
          <b>{tx('经历', 'Story')}</b>
          {lived.map((e) => (
            <div key={e.id}>
              {e.port ? PORTS[e.port].name : tx('休整', 'a rest in port')}{tx('：', ': ')}{e.name}
            </div>
          ))}
          {told.map((t) => (
            <div key={t.id}>
              {[t.port ? PORTS[t.port].name : tx('船上', 'Aboard'), ...t.who.filter((c) => c !== id).map((c) => tx(`和${CREW[c].name}`, `with ${CREW[c].name}`))].join(tx('，', ', '))}
              {tx('：', ': ')}
              {t.name}
            </div>
          ))}
          {met.map((k) => (
            <div key={k}>{tx(<>
              和{CREW[other(k)].name}：{PAIRS[k].name}
            </>, <>With {CREW[other(k)].name}: {PAIRS[k].name}</>)}</div>
          ))}
          {ahead.length > 0 && <div className="xs-muted">{tx(<>到{ahead.join('、')}，可能遇上自己的事。</>, <>A personal event may come at: {ahead.join(', ')}.</>)}</div>}
          {mates.length > 0 && <div className="xs-muted">{tx(<>和{mates.join('、')}一起出海，可能有故事。</>, <>A story may come when sailing with {mates.join(', ')}.</>)}</div>}
        </div>
      </div>
    </div>
  );
}
