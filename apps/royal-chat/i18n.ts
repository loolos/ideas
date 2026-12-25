/**
 * The UI language. App takes it from the shared language preference and calls setLang() on every render,
 * so plain helpers (kinship, titles, names) can read it without a hook.
 */
export type Lang = 'zh' | 'en';

let current: Lang = 'zh';

export function setLang(lang: Lang) {
  current = lang;
}

export function getLang(): Lang {
  return current;
}

/** The Chinese or English version of a UI string. */
export function t(zh: string, en: string): string {
  return current === 'en' ? en : zh;
}

/** A field of a data object, from its `en` block in English when present. */
export function loc<K extends string>(obj: { en?: Partial<Record<K, string>> } & Partial<Record<K, string>>, key: K): string {
  if (current === 'en') {
    const v = obj.en?.[key];
    if (v) return v;
  }
  return obj[key] ?? '';
}

export const TAG_EN: Record<string, string> = { 史实: 'Fact', 原话: 'Quote', 传说: 'Legend', 争议: 'Disputed' };
