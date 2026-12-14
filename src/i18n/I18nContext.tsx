import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import { en, Messages } from './en';
import { DEFAULT_LANGUAGE, findLanguage, LANGUAGES } from './languages';

// Each language's words load only when someone picks it, so English readers
// download nothing extra. Add new languages here.
const loaders: Record<string, () => Promise<Messages>> = {
  es: () => import('./es').then((mod) => mod.default),
  it: () => import('./it').then((mod) => mod.default),
  'pt-BR': () => import('./pt-BR').then((mod) => mod.default),
  'zh-Hans': () => import('./zh-Hans').then((mod) => mod.default),
  'zh-Hant': () => import('./zh-Hant').then((mod) => mod.default),
  vi: () => import('./vi').then((mod) => mod.default),
  tl: () => import('./tl').then((mod) => mod.default),
  ar: () => import('./ar').then((mod) => mod.default),
  fa: () => import('./fa').then((mod) => mod.default),
  fr: () => import('./fr').then((mod) => mod.default),
  pl: () => import('./pl').then((mod) => mod.default),
  ko: () => import('./ko').then((mod) => mod.default),
  pa: () => import('./pa').then((mod) => mod.default),
  ru: () => import('./ru').then((mod) => mod.default),
  ht: () => import('./ht').then((mod) => mod.default),
  de: () => import('./de').then((mod) => mod.default),
  hi: () => import('./hi').then((mod) => mod.default),
  ja: () => import('./ja').then((mod) => mod.default),
};

const STORAGE_KEY = 'pe-language';
const RELOAD_KEY = 'pe-language-reloaded';

interface I18nValue {
  lang: string; // the language the reader chose
  m: Messages; // the words to show (English until a chosen language has loaded)
  dir: 'ltr' | 'rtl';
  setLang: (code: string) => void;
}

const I18nContext = createContext<I18nValue>({ lang: DEFAULT_LANGUAGE, m: en, dir: 'ltr', setLang: () => {} });

// Order: a ?lang= link someone shared, then the reader's last choice, then their browser's languages.
function startingLanguage(): string {
  try {
    const fromUrl = findLanguage(new URLSearchParams(window.location.search).get('lang'));
    if (fromUrl) return fromUrl.code;
    const saved = findLanguage(window.localStorage.getItem(STORAGE_KEY));
    if (saved) return saved.code;
  } catch {
    // Private browsing can block storage; fall through.
  }
  for (const code of navigator.languages || [navigator.language]) {
    const match = findLanguage(code);
    if (match) return match.code;
  }
  return DEFAULT_LANGUAGE;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState(startingLanguage);
  const [m, setMessages] = useState<Messages>(en);

  useEffect(() => {
    let cancelled = false;
    const load = loaders[lang];
    if (!load) {
      setMessages(en);
    } else {
      load()
        .then((messages) => {
          if (!cancelled) setMessages(messages);
          try { window.sessionStorage.removeItem(RELOAD_KEY); } catch { /* ignore */ }
        })
        .catch(() => {
          if (cancelled) return;
          // A page left open across a new release still asks for the old
          // language file, which no longer exists. Reload once to get the
          // new files; if that still fails, show English.
          try {
            if (!window.sessionStorage.getItem(RELOAD_KEY)) {
              window.sessionStorage.setItem(RELOAD_KEY, '1');
              window.location.reload();
              return;
            }
          } catch {
            // Storage blocked: don't risk a reload loop.
          }
          setMessages(en);
        });
    }
    const language = findLanguage(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = language?.dir || 'ltr';
    return () => { cancelled = true; };
  }, [lang]);

  const setLang = useCallback((code: string) => {
    const language = findLanguage(code);
    if (!language) return;
    setLangState(language.code);
    try {
      window.localStorage.setItem(STORAGE_KEY, language.code);
    } catch {
      // Ignore storage errors; the choice still applies on this page.
    }
    // Keep a shared ?lang= link in step with the choice.
    const url = new URL(window.location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', language.code);
      window.history.replaceState(window.history.state, '', url.toString());
    }
  }, []);

  const dir = findLanguage(lang)?.dir || 'ltr';
  return <I18nContext.Provider value={{ lang, m, dir, setLang }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}

// A label for a value that comes from Congress.gov, like a status or topic.
export function label(map: Record<string, string>, value: string | null | undefined): string {
  if (!value) return '';
  return map[value] || value;
}

export { LANGUAGES };
