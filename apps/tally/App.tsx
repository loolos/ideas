import { useState } from 'react';
import { makeT, useLang } from '../../shared/i18n';
import { createStorage, usePersistentState } from '../../shared/storage';
import { AppShell, Button, Card, Stack } from '../../shared/ui';
import './tally.css';

interface Counter {
  id: string;
  name: string;
  count: number;
}

const storage = createStorage('tally');

const strings = {
  title: { en: 'Tally', zh: '计数器' },
  add: { en: 'Add counter', zh: '添加计数器' },
  placeholder: { en: 'Name, e.g. Push-ups', zh: '名称，例如：俯卧撑' },
  reset: { en: 'Reset', zh: '清零' },
  delete: { en: 'Delete', zh: '删除' },
  empty: { en: 'Add a counter to start.', zh: '先添加一个计数器。' },
  total: { en: 'Total', zh: '合计' },
};

export function App() {
  const [lang, setLang] = useLang();
  const t = makeT(strings, lang);
  const [counters, setCounters] = usePersistentState<Counter[]>(storage, 'counters', []);
  const [name, setName] = useState('');

  const update = (id: string, change: (c: Counter) => Counter | null) =>
    setCounters((list) => list.flatMap((c) => (c.id === id ? (change(c) ?? []) : [c])));

  const add = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setCounters((list) => [...list, { id: crypto.randomUUID(), name: trimmed, count: 0 }]);
    setName('');
  };

  const total = counters.reduce((sum, c) => sum + c.count, 0);

  return (
    <AppShell
      title={t('title')}
      actions={
        <Button variant="ghost" onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}>
          {lang === 'zh' ? 'EN' : '中文'}
        </Button>
      }
    >
      <Stack gap={16}>
        <form
          className="tally-add"
          onSubmit={(e) => {
            e.preventDefault();
            add();
          }}
        >
          <input
            className="tally-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('placeholder')}
            aria-label={t('placeholder')}
            maxLength={40}
          />
          <Button type="submit" variant="primary" disabled={!name.trim()}>
            {t('add')}
          </Button>
        </form>

        {counters.length === 0 && <p className="tally-empty">{t('empty')}</p>}

        {counters.map((c) => (
          <Card key={c.id} className="tally-counter">
            <div className="tally-counter__name">{c.name}</div>
            <div className="tally-counter__row">
              <button
                className="tally-step"
                aria-label={`−1 ${c.name}`}
                onClick={() => update(c.id, (x) => ({ ...x, count: x.count - 1 }))}
              >
                −
              </button>
              <output className="tally-counter__count" aria-live="polite">
                {c.count}
              </output>
              <button
                className="tally-step tally-step--plus"
                aria-label={`+1 ${c.name}`}
                onClick={() => update(c.id, (x) => ({ ...x, count: x.count + 1 }))}
              >
                +
              </button>
            </div>
            <Stack row gap={8}>
              <Button variant="ghost" onClick={() => update(c.id, (x) => ({ ...x, count: 0 }))}>
                {t('reset')}
              </Button>
              <Button variant="danger" onClick={() => update(c.id, () => null)}>
                {t('delete')}
              </Button>
            </Stack>
          </Card>
        ))}

        {counters.length > 1 && (
          <p className="tally-total">
            {t('total')}: <strong>{total}</strong>
          </p>
        )}
      </Stack>
    </AppShell>
  );
}
