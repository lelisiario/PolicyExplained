"""The 19 site languages and what the model is told to write in."""

LANGUAGES: dict[str, str] = {
    "en": "English",
    "es": "Spanish, in a neutral Latin American style used in the United States",
    "it": "standard Italian",
    "pt-BR": "Brazilian Portuguese",
    "zh-Hans": "Simplified Chinese",
    "zh-Hant": "Traditional Chinese, using the vocabulary used in Taiwan",
    "vi": "Vietnamese, with all tone marks",
    "tl": "Tagalog (Filipino)",
    "ar": "Modern Standard Arabic",
    "fa": "standard Persian (Farsi) in Persian script",
    "fr": "standard French",
    "pl": "standard Polish",
    "ko": "standard Korean in the polite 합니다 style",
    "pa": "Punjabi in Gurmukhi script",
    "ru": "standard Russian",
    "ht": "Haitian Creole (Kreyòl ayisyen), never French",
    "de": "standard German, in the formal Sie form",
    "hi": "standard Hindi in Devanagari script",
    "ja": "standard Japanese in the polite です・ます form",
}


def language_name(code: str | None) -> str:
    """The language to answer in. Unknown codes fall back to English."""
    return LANGUAGES.get(code or "en", LANGUAGES["en"])
