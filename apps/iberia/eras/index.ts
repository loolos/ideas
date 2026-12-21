import type { Era } from '../types';
import { ANCIENT } from './ancient';
import { MEDIEVAL } from './medieval';
import { MODERN } from './modern';

/** All eras, oldest first. */
export const ERAS: Era[] = [...ANCIENT, ...MEDIEVAL, ...MODERN];
