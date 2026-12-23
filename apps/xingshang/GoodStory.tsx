import type { Story } from './stories';

/** A name (good or port) as a switch for its story below. */
export function GoodName({ emoji, name, open, onToggle }: { emoji?: string; name: string; open: boolean; onToggle: () => void }) {
  return (
    <button type="button" className="xs-good__toggle" aria-expanded={open} onClick={onToggle}>
      {emoji && <i aria-hidden>{emoji}</i>}
      {name} <span aria-hidden>{open ? '收起 ▴' : '介绍 ▾'}</span>
    </button>
  );
}

export function GoodStory({ story, heads = ['是什么', '为什么走俏'] }: { story: Story; heads?: [string, string] }) {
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
