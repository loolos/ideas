import { createStorage } from '../../shared/storage';

export const storage = createStorage('reconquista');
/** Sound and animation switches, the same for both levels. */
export const firstSettings = { sound: true, motion: !window.matchMedia('(prefers-reduced-motion: reduce)').matches };
