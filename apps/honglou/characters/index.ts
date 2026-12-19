import type { CharacterDef } from '../types';
import { baochai } from './baochai';
import { baoyu } from './baoyu';
import { daiyu } from './daiyu';
import { fengjie } from './fengjie';
import { jiahuan } from './jiahuan';
import { keqing } from './keqing';
import { liwan } from './liwan';
import { miaoyu } from './miaoyu';
import { pinger } from './pinger';
import { qingwen } from './qingwen';
import { tanchun } from './tanchun';
import { xiangling } from './xiangling';
import { xiangyun } from './xiangyun';
import { xiren } from './xiren';
import { xuepan } from './xuepan';
import { yuanyang } from './yuanyang';

export const PLAYABLE: CharacterDef[] = [fengjie, daiyu, baoyu, tanchun, qingwen, xiangling, baochai, xuepan, jiahuan, xiangyun, miaoyu, liwan, xiren, pinger, yuanyang, keqing];

export function getCharacter(id: string): CharacterDef | undefined {
  return PLAYABLE.find((c) => c.id === id);
}
