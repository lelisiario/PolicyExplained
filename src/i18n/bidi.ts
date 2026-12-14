// In right-to-left pages, English names in parentheses inside translated text
// (like "(Stem Cell Therapeutic and Research Reauthorization Act of 2025)")
// can have their parentheses flipped or split across lines. Wrapping each such
// group in Unicode "left-to-right isolate" marks keeps it in one readable piece.
const LRI = '⁦';
const PDI = '⁩';
// A parenthesized group with Latin letters and no right-to-left letters, allowing
// one level of nested parentheses, like "(Health Resources and Services Administration (HRSA))".
const LATIN_IN_PARENS = /\((?:[^()֐-ࣿ]|\([^()֐-ࣿ]*\))*[A-Za-z](?:[^()֐-ࣿ]|\([^()֐-ࣿ]*\))*\)/g;

export function isolateLatin(text: string | null | undefined, dir: 'ltr' | 'rtl'): string | null | undefined {
  if (!text || dir !== 'rtl') return text;
  return text.replace(LATIN_IN_PARENS, (group) => `${LRI}${group}${PDI}`);
}
