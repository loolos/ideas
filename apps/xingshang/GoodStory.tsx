import { tx } from '../../shared/i18n';
import type { Story } from './stories';

/** A name (good or port) as a switch for its story below. */
export function GoodName({ emoji, name, open, onToggle }: { emoji?: string; name: string; open: boolean; onToggle: () => void }) {
  return (
    <button type="button" className="xs-good__toggle" aria-expanded={open} onClick={onToggle}>
      {emoji && <i aria-hidden>{emoji}</i>}
      {name} <span aria-hidden>{open ? tx('收起 ▴', 'Close ▴') : tx('介绍 ▾', 'About ▾')}</span>
    </button>
  );
}

export function GoodStory({ story, heads = [tx('是什么', 'What it is'), tx('为什么走俏', 'Why it sold')] }: { story: Story; heads?: [string, string] }) {
  return (
    <div className="xs-story">
      <p>
        <b>{heads[0]}</b>
        {story.what}
      </p>
      <p>
        <b>{heads[1]}</b>
        {story.why}
      </p>
    </div>
  );
}
