"""Finds the sources an answer may use: bills from the site's own database,
and civics facts from civics.py. Nothing else counts as evidence."""

import html
import re
from dataclasses import dataclass
from datetime import datetime, timezone

from . import cf
from .civics import find_facts

FIRST_KEPT_CONGRESS = 117  # must match FIRST_KEPT_CONGRESS in worker/index.ts
CONGRESSES_TO_KEEP = 4  # must match CONGRESSES_TO_KEEP in worker/index.ts


def current_congress(now: datetime | None = None) -> int:
    """The Congress in session. A new one begins at noon Eastern on January 3
    of an odd year (17:00 UTC), like currentCongress() in worker/index.ts."""
    now = now or datetime.now(timezone.utc)
    congress = (now.year - 1789) // 2 + 1
    if now.year % 2 == 1 and now < datetime(now.year, 1, 3, 17, tzinfo=timezone.utc):
        return congress - 1
    return congress


def kept_congresses(now: datetime | None = None) -> tuple[int, ...]:
    """The Congresses the site loads, newest first."""
    current = current_congress(now)
    oldest = max(FIRST_KEPT_CONGRESS, current - CONGRESSES_TO_KEEP + 1)
    return tuple(range(current, oldest - 1, -1))

MAX_BILLS = 5
SUMMARY_CHARS = 700

BILL_TYPES = {
    "hr": ("H.R.", "house-bill"),
    "s": ("S.", "senate-bill"),
    "hres": ("H.Res.", "house-resolution"),
    "sres": ("S.Res.", "senate-resolution"),
    "hjres": ("H.J.Res.", "house-joint-resolution"),
    "sjres": ("S.J.Res.", "senate-joint-resolution"),
    "hconres": ("H.Con.Res.", "house-concurrent-resolution"),
    "sconres": ("S.Con.Res.", "senate-concurrent-resolution"),
}
BILL_ID_RE = re.compile(r"^(\d{2,3})-(hr|s|hres|sres|hjres|sjres|hconres|sconres)-(\d{1,5})$")

# "H.R. 1234", "HR1234", "S. 56", "H.J.Res. 7", "S Con Res 3", "House Bill 12"
_NUMBER_RE = re.compile(
    r"\b(h\.?\s*con\.?\s*res|s\.?\s*con\.?\s*res|h\.?\s*j\.?\s*res|s\.?\s*j\.?\s*res|h\.?\s*res|s\.?\s*res|h\.?\s*r|s)"
    r"\.?\s*(\d{1,5})\b",
    re.IGNORECASE,
)
_WORDS_RE = re.compile(r"\b(house|senate)\s+(bill|resolution)\s+(?:no\.?\s*)?(\d{1,5})\b", re.IGNORECASE)
_CONGRESS_RE = re.compile(r"\b(11[0-9])(?:st|nd|rd|th)?\s+congress\b", re.IGNORECASE)

# Common abbreviations and the full names bill titles use (the same list the
# site's search uses), so "EPA" finds "Environmental Protection" bills.
ABBREVIATIONS = {
    "aca": ["affordable care act"], "ai": ["artificial intelligence"],
    "cdc": ["centers for disease control"], "cfpb": ["consumer financial protection bureau"],
    "dhs": ["homeland security"], "dod": ["department of defense"], "doe": ["department of energy"],
    "doj": ["department of justice"], "epa": ["environmental protection"],
    "faa": ["federal aviation administration"], "fbi": ["federal bureau of investigation"],
    "fcc": ["federal communications commission"], "fda": ["food and drug administration"],
    "fema": ["federal emergency management agency"], "ftc": ["federal trade commission"],
    "hhs": ["health and human services"], "hud": ["housing and urban development"],
    "ice": ["immigration and customs enforcement"], "irs": ["internal revenue service"],
    "nasa": ["national aeronautics and space administration"], "ndaa": ["national defense authorization act"],
    "nih": ["national institutes of health"], "noaa": ["national oceanic and atmospheric administration"],
    "osha": ["occupational safety and health administration"], "sba": ["small business administration"],
    "snap": ["supplemental nutrition assistance program"], "ssa": ["social security administration"],
    "tsa": ["transportation security administration"], "usda": ["department of agriculture"],
    "usps": ["postal service"], "va": ["veterans affairs"],
}


@dataclass
class Source:
    title: str
    url: str
    text: str
    path: str | None = None  # page on this site, for bills


def ordinal(n: int) -> str:
    if 11 <= n % 100 <= 13:
        return f"{n}th"
    return f"{n}{ {1: 'st', 2: 'nd', 3: 'rd'}.get(n % 10, 'th') }"


def search_words(text: str) -> list[str]:
    return re.sub(r"[^a-z0-9]+", " ", text.lower()).split()


_WORD_TYPES = {("house", "bill"): "hr", ("senate", "bill"): "s",
               ("house", "resolution"): "hres", ("senate", "resolution"): "sres"}


def find_bill_numbers(text: str) -> list[tuple[str, int]]:
    """Bill numbers written in a question, as (type, number)."""
    found: list[tuple[str, int]] = []
    for match in _NUMBER_RE.finditer(text):
        prefix, number = match.group(1), match.group(2)
        kind = re.sub(r"[^a-z]", "", prefix.lower())
        # A lone lowercase "s" is too easy to match by accident ("it's 2025").
        if kind == "s" and prefix == "s" and "." not in match.group(0):
            continue
        if kind in BILL_TYPES:
            found.append((kind, int(number)))
    for chamber, kind, number in _WORDS_RE.findall(text):
        found.append((_WORD_TYPES[(chamber.lower(), kind.lower())], int(number)))
    unique: list[tuple[str, int]] = []
    for item in found:
        if item not in unique:
            unique.append(item)
    return unique[:3]


def find_congress(text: str) -> int | None:
    match = _CONGRESS_RE.search(text)
    return int(match.group(1)) if match else None


def _clean(text: str | None) -> str:
    text = html.unescape(re.sub(r"<[^>]+>", " ", text or ""))
    text = " ".join(text.split())
    if len(text) > SUMMARY_CHARS:
        text = text[:SUMMARY_CHARS].rsplit(" ", 1)[0] + " ..."
    return text


def bill_source(row: dict) -> Source | None:
    match = BILL_ID_RE.match(row.get("id") or "")
    if not match:
        return None
    congress, kind, number = int(match.group(1)), match.group(2), match.group(3)
    label, path = BILL_TYPES[kind]
    lines = [f"Title: {row.get('title') or ''}"]
    if row.get("introduced_date"):
        lines.append(f"Introduced: {row['introduced_date']}")
    if row.get("policy_area"):
        lines.append(f"Policy area: {row['policy_area']}")
    if row.get("status"):
        lines.append(f"Status: {row['status']}")
    if row.get("latest_action"):
        date = f" ({row['latest_action_date']})" if row.get("latest_action_date") else ""
        lines.append(f"Latest action{date}: {row['latest_action']}")
    summary = _clean(row.get("plain_english_summary") or row.get("summary"))
    lines.append(f"Summary: {summary}" if summary else "Summary: none published yet")
    return Source(
        title=f"{label} {number} ({ordinal(congress)} Congress)",
        url=f"https://www.congress.gov/bill/{ordinal(congress)}-congress/{path}/{number}",
        text="\n".join(lines),
        path=f"/legislation/{row['id']}",
    )


_COLUMNS = (
    "id, title, summary, plain_english_summary, status, latest_action, latest_action_date, "
    "policy_area, introduced_date"
)
_SEARCHABLE = "(search_text || COALESCE(policy_search, ''))"


def keyword_condition(term: str) -> tuple[str, list[str]]:
    """Every word must start a word in the title or policy area, like the site's search."""
    parts, params = [], []
    for word in [w[:40] for w in search_words(term)][:6]:
        full = ABBREVIATIONS.get(word)
        if full:
            options = [word, *full]
            parts.append("(" + " OR ".join(f"{_SEARCHABLE} LIKE ?" for _ in options) + ")")
            params.append(f"% {word} %")
            params.extend(f"% {' '.join(search_words(n))}%" for n in full)
        else:
            parts.append(f"{_SEARCHABLE} LIKE ?")
            params.append(f"% {word}%")
    return (" AND ".join(parts) if parts else "1=0"), params


@dataclass
class Found:
    sources: list[Source]
    rows_read: int


async def find_sources(
    db,
    question: str,
    search_terms: list[str],
    bill_numbers: list[tuple[str, int]],
    congress: int | None,
    page_bill_id: str | None,
    allow_keyword_search: bool = True,
) -> Found:
    bills: list[dict] = []
    reads = 0
    seen: set[str] = set()

    def keep(rows: list[dict]) -> None:
        for row in rows:
            if row["id"] not in seen and len(bills) < MAX_BILLS:
                seen.add(row["id"])
                bills.append(row)

    # 1. The bill the reader is looking at, and any bill named by number.
    #    A number like "H.R. 1" exists in every Congress, so the newest one
    #    is used unless the question names a Congress.
    congresses = (congress,) if congress else kept_congresses()
    ids: list[str] = []
    if page_bill_id and BILL_ID_RE.match(page_bill_id):
        ids.append(page_bill_id)
    for kind, number in bill_numbers:
        ids.extend(f"{c}-{kind}-{number}" for c in congresses)
    if ids:
        rows, n = await cf.query(
            db, f"SELECT {_COLUMNS} FROM bills WHERE id IN ({','.join('?' * len(ids))})", *ids
        )
        reads += n
        by_id = {row["id"]: row for row in rows}
        if page_bill_id in by_id:
            keep([by_id[page_bill_id]])
        for kind, number in bill_numbers:
            for c in congresses:
                row = by_id.get(f"{c}-{kind}-{number}")
                if row:
                    keep([row])
                    break

    # 2. A word search, newest Congress first, when nothing was named.
    if allow_keyword_search and not bill_numbers:
        for term in search_terms[:2]:
            condition, params = keyword_condition(term)
            if condition == "1=0":
                continue
            for c in congresses:
                if len(bills) >= MAX_BILLS:
                    break
                rows, n = await cf.query(
                    db,
                    f"SELECT {_COLUMNS} FROM bills WHERE congress = ? AND {condition} LIMIT ?",
                    c, *params, MAX_BILLS - len(bills),
                )
                reads += n
                keep(rows)

    sources = [s for s in (bill_source(r) for r in bills) if s]

    # 3. Civics facts that match the question's words.
    words = set(search_words(question))
    for term in search_terms:
        words.update(search_words(term))
    for fact in find_facts(words):
        sources.append(Source(title=fact.source[0], url=fact.source[1], text=fact.text))

    return Found(sources=sources, rows_read=reads)
