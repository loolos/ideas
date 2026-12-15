import { useCallback, useState } from 'react';

export type Lang = 'en' | 'zh';

/** Text in several languages; English is always present as the fallback. */
export type Localized = { en: string } & Partial<Record<Lang, string>>;

/** Shared language preference, set from the hub and readable by any app. */
const LANG_KEY = 'ideas:lang';

export function detectLang(): Lang {
  const saved = localStorage.getItem(LANG_KEY);
  if (saved === 'en' || saved === 'zh') return saved;
  return navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en';
}

export function pick(text: Localized, lang: Lang): string {
  return text[lang] ?? text.en;
}

/** Current language plus a setter that remembers the choice. */
export function useLang(): [Lang, (lang: Lang) => void] {
  const [lang, setLangState] = useState<Lang>(detectLang);
  const setLang = useCallback((next: Lang) => {
    localStorage.setItem(LANG_KEY, next);
    document.documentElement.lang = next === 'zh' ? 'zh-CN' : 'en';
    setLangState(next);
  }, []);
  return [lang, setLang];
}

/** Build a `t(key)` function from a table of strings per language. */
export function makeT<K extends string>(table: Record<K, Localized>, lang: Lang) {
  return (key: K) => pick(table[key], lang);
}
