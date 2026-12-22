import type { Story } from './stories';

/** The good's name as a switch for its story below. */
export function GoodName({ name, open, onToggle }: { name: string; open: boolean; onToggle: () => void }) {
  return (
    <button type="button" className="xs-good__toggle" aria-expanded={open} onClick={onToggle}>
      {name} <span aria-hidden>{open ? '收起 ▴' : '介绍 ▾'}</span>
    </button>
  );
}

export function GoodStory({ story }: { story: Story }) {
  return (
    <div className="xs-story">
      <p>
        <b>是什么</b>
        {story.what}
      </p>
      <p>
        <b>为什么走俏</b>
        {story.why}
      </p>
    </div>
  );
}
