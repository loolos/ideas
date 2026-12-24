import { H, W } from './kit';
import { SCENES, type SceneId } from './scenes';

/** One illustration. Decorative: the text beside it says the same thing. */
export function Picture({ id }: { id: SceneId }) {
  const Scene = SCENES[id];
  return (
    <svg className="fs-picture" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
      <Scene />
    </svg>
  );
}
