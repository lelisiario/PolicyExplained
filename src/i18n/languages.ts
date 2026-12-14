// Languages the site can be read in. To add one:
// 1. Copy src/i18n/pt-BR.tsx to a new file named for the language code and translate it.
// 2. Add the language below, and to the loaders list in I18nContext.tsx.
// 3. Add it to TRANSLATION_LANGUAGES in worker/index.ts so bills can be translated too.
export interface Language {
  code: string; // BCP 47 code, like "pt-BR"
  name: string; // the language's name in that language
  englishName: string;
  dir?: 'ltr' | 'rtl';
  short?: string; // label on the header button, when the code's first part isn't clear (like 简 and 繁 for Chinese)
}

// Shown in A to Z order of the English name (the gray line under each name), so the
// order is the same whatever language the page is in. New languages can go anywhere.
const LANGUAGE_LIST: Language[] = [
  { code: 'en', name: 'English', englishName: 'English' },
  { code: 'es', name: 'Español', englishName: 'Spanish' },
  { code: 'it', name: 'Italiano', englishName: 'Italian' },
  { code: 'pt-BR', name: 'Português (Brasil)', englishName: 'Portuguese (Brazil)' },
  { code: 'zh-Hans', name: '简体中文', englishName: 'Chinese (Simplified)', short: '简' },
  { code: 'zh-Hant', name: '繁體中文', englishName: 'Chinese (Traditional)', short: '繁' },
  { code: 'vi', name: 'Tiếng Việt', englishName: 'Vietnamese' },
  { code: 'tl', name: 'Tagalog', englishName: 'Tagalog' },
  { code: 'ar', name: 'العربية', englishName: 'Arabic', dir: 'rtl', short: 'ع' },
  { code: 'fa', name: 'فارسی', englishName: 'Farsi (Persian)', dir: 'rtl', short: 'فا' },
  { code: 'fr', name: 'Français', englishName: 'French' },
  { code: 'pl', name: 'Polski', englishName: 'Polish' },
  { code: 'ko', name: '한국어', englishName: 'Korean', short: '한' },
  { code: 'pa', name: 'ਪੰਜਾਬੀ', englishName: 'Punjabi', short: 'ਪੰ' },
  { code: 'ru', name: 'Русский', englishName: 'Russian' },
  { code: 'ht', name: 'Kreyòl ayisyen', englishName: 'Haitian Creole' },
  { code: 'de', name: 'Deutsch', englishName: 'German' },
  { code: 'hi', name: 'हिन्दी', englishName: 'Hindi', short: 'हि' },
  { code: 'ja', name: '日本語', englishName: 'Japanese', short: '日' },
];

export const LANGUAGES: Language[] = [...LANGUAGE_LIST].sort((a, b) => a.englishName.localeCompare(b.englishName, 'en'));

export const DEFAULT_LANGUAGE = 'en';

// French puts a non-breaking space before a colon, so "11 déc. 2026 : ...".
export const colonFor = (lang: string) => (lang.toLowerCase().startsWith('fr') ? '\u00a0:' : ':');

export function findLanguage(code: string | null | undefined): Language | undefined {
  if (!code) return undefined;
  let lower = code.toLowerCase();
  // Taiwan, Hong Kong and Macau write Traditional Chinese; mainland China and Singapore write Simplified.
  if (/^zh-(hant|tw|hk|mo)\b/.test(lower)) lower = 'zh-hant';
  if (/^zh-(hans|cn|sg)\b/.test(lower)) lower = 'zh-hans';
  // Browsers in the Philippines often say "fil" (Filipino, the standard form of Tagalog).
  if (/^fil\b/.test(lower)) lower = 'tl';
  return (
    LANGUAGES.find((l) => l.code.toLowerCase() === lower) ||
    // "pt", "pt-PT" or "pt-br" all find Brazilian Portuguese until other varieties are added.
    LANGUAGES.find((l) => l.code.toLowerCase().split('-')[0] === lower.split('-')[0])
  );
}
