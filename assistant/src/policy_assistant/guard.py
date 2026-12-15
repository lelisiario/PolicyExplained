"""Quick checks before any model is called.

These catch the most common requests for opinions or voting advice in
English, so they are declined without spending any of the daily budget.
Questions in other languages, and less obvious ones, are caught by the
model itself, which is told to decline them (see prompts.py).
"""

import re

MAX_QUESTION_CHARS = 500
MAX_HISTORY_TURNS = 6
MAX_HISTORY_CHARS = 600

_OPINION_PATTERNS = [
    r"\bwho should i vote\b",
    r"\bshould i vote\b",
    r"\bwho (?:do|would) you vote\b",
    r"\bhow should i vote\b",
    r"\bwhich (?:party|candidate) (?:is|should)\b",
    r"\bwhat(?:'s| is) your (?:opinion|view|stance|position)\b",
    r"\bdo you (?:support|oppose|agree|like|think)\b",
    r"\b(?:democrats|republicans) (?:or|vs\.?|versus) (?:democrats|republicans)\b",
    r"\bis (?:this|that|the) (?:bill|law) (?:good|bad)\b",
    r"\bwhich (?:side|party) is right\b",
]
_OPINION_RE = re.compile("|".join(_OPINION_PATTERNS), re.IGNORECASE)


def clean_question(text: object) -> str:
    if not isinstance(text, str):
        return ""
    return " ".join(text.split())[:MAX_QUESTION_CHARS]


def asks_for_opinion(question: str) -> bool:
    return bool(_OPINION_RE.search(question))


def clean_history(history: object) -> list[dict]:
    """Keeps the last few turns, as plain text, so a follow-up like
    "when was it introduced?" can be understood."""
    if not isinstance(history, list):
        return []
    turns = []
    for turn in history[-MAX_HISTORY_TURNS:]:
        if not isinstance(turn, dict):
            continue
        role = turn.get("role")
        text = turn.get("text")
        if role in ("user", "assistant") and isinstance(text, str) and text.strip():
            turns.append({"role": role, "text": " ".join(text.split())[:MAX_HISTORY_CHARS]})
    return turns
