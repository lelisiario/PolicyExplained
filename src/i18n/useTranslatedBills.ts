import { useEffect, useMemo, useState } from 'react';
import { Bill } from '../types/Legislation';
import { applySavedTranslations, fetchSavedTranslations } from '../services/translations';
import { useI18n } from './I18nContext';
import { DEFAULT_LANGUAGE } from './languages';

type Saved = Awaited<ReturnType<typeof fetchSavedTranslations>>;

// Returns the bills with any saved translations of their titles and latest
// actions swapped in for the reader's language. English shows right away.
export function useTranslatedBills<T extends Bill>(bills: T[]): T[] {
  const { lang } = useI18n();
  const [saved, setSaved] = useState<Saved>({});
  const ids = bills.map((b) => b.id).join(',');

  useEffect(() => {
    setSaved({});
    if (lang === DEFAULT_LANGUAGE || !ids) return;
    let cancelled = false;
    fetchSavedTranslations(ids.split(','), lang)
      .then((result) => {
        if (!cancelled) setSaved(result);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [ids, lang]);

  return useMemo(() => applySavedTranslations(bills, saved), [bills, saved]);
}
