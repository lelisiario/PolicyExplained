"""Finds the sources an answer may use: bills from the site's own database,
and civics facts from civics.py. Nothing else counts as evidence."""

import asyncio
import html
import json
import re
from dataclasses import dataclass
from datetime import datetime, timezone

from . import cf, issues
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
MAX_ISSUE_BILLS = 2  # studies need room too
SUMMARY_CHARS = 1200
MAX_SUMMARY_LOOKUPS = 3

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
    path: str | None = None  # page on this site, for bills and studies
    kind: str = "other"  # "bill", "study", "today", "sides" or "other"
    reminder: str = ""  # when the answer must use this source; {n} is its number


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


def _clean(text: str | None, limit: int = SUMMARY_CHARS) -> str:
    text = html.unescape(re.sub(r"<[^>]+>", " ", text or ""))
    text = " ".join(text.split())
    if len(text) > limit:
        text = text[:limit].rsplit(" ", 1)[0] + " ..."
    return text


_REPORT_RE = re.compile(r"^\s*([HS])\.\s*Rept\.\s*(\d{2,3})-(\d{1,5})", re.IGNORECASE)


def report_url(citation: str) -> str | None:
    """Congress.gov's page for a committee report, like "H. Rept. 118-45"."""
    match = _REPORT_RE.match(citation or "")
    if not match:
        return None
    chamber = "house" if match.group(1).upper() == "H" else "senate"
    return (
        f"https://www.congress.gov/congressional-report/{ordinal(int(match.group(2)))}-congress/"
        f"{chamber}-report/{match.group(3)}"
    )


def sides_source(row: dict, bill_title: str) -> Source | None:
    """What the committee majority and the minority say about a bill, as the
    site summed it up from the official committee report."""
    citation = row.get("sides_source") or ""
    url = report_url(citation)
    if not row.get("sides_json") or not url:
        return None
    try:
        sides = json.loads(row["sides_json"])
    except ValueError:
        return None
    lines = []
    for name in ("supporters", "critics"):
        side = sides.get(name) or {}
        who = _clean(side.get("who"), 200)
        points = [_clean(p, 300) for p in side.get("points") or [] if isinstance(p, str)]
        if who and points:
            lines.append(f"{who}: " + " ".join(points))
    if len(lines) < 2:
        return None
    return Source(
        title=f"{citation}, committee report on {bill_title}",
        url=url,
        text="What each side says in this official committee report:\n" + "\n".join(lines),
    )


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
    # The official summary by the Congressional Research Service. (The bills
    # table's "summary" column only repeats the latest action, so it isn't used.)
    summary = _clean(row.get("crs_text"))
    lines.append(
        f"Official summary (Congressional Research Service): {summary}"
        if summary
        else "Official summary: none published yet. The bill's full text is on Congress.gov."
    )
    return Source(
        title=f"{label} {number} ({ordinal(congress)} Congress)",
        url=f"https://www.congress.gov/bill/{ordinal(congress)}-congress/{path}/{number}",
        text="\n".join(lines),
        path=f"/legislation/{row['id']}",
        kind="bill",
    )


_COLUMNS = (
    "id, title, summary, plain_english_summary, status, latest_action, latest_action_date, "
    "policy_area, introduced_date"
)
# The same, with the saved official summary and both sides (worker/explainers.ts).
_COLUMNS_WITH_EXPLAINER = (
    "id, title, status, latest_action, latest_action_date, policy_area, introduced_date, "
    "e.crs_text, e.checked_at, e.sides_json, e.sides_source"
)
_JOIN = "bills LEFT JOIN bill_explainers e ON e.bill_id = bills.id"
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


async def _select(db, where: str, *params) -> tuple[list[dict], int]:
    """Bills with their saved official summaries. Before anyone has opened a
    bill page, the explainers table may not exist yet; then plain bills."""
    try:
        return await cf.query(db, f"SELECT {_COLUMNS_WITH_EXPLAINER} FROM {_JOIN} WHERE {where}", *params)
    except Exception:
        return await cf.query(db, f"SELECT {_COLUMNS} FROM bills WHERE {where}", *params)


async def fill_summaries(site, rows: list[dict]) -> None:
    """Fetches the official summary of bills nobody has opened yet, through
    the main site (which saves it for next time). At most a few, at once."""
    if site is None:
        return
    todo = [r for r in rows if not r.get("crs_text") and not r.get("checked_at")][:MAX_SUMMARY_LOOKUPS]

    async def one(row: dict) -> None:
        try:
            response = await site.fetch(f"https://site/api/bills/{row['id']}")
            if int(getattr(response, "status", 200)) != 200:
                return
            data = cf.to_py(await response.json()) or {}
            summary = ((data.get("bill") or {}).get("official_summary") or {}).get("text")
            if isinstance(summary, str) and summary.strip():
                row["crs_text"] = summary
        except Exception:
            pass  # the bill is still used, without its summary

    await asyncio.gather(*(one(r) for r in todo))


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
    site=None,
    issue: dict | None = None,
    issue_data: dict | None = None,
) -> Found:
    bills: list[dict] = []
    planned_terms = search_terms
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
        rows, n = await _select(db, f"id IN ({','.join('?' * len(ids))})", *ids)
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

    # 2. The bills an Issues guide is about, looked up by id (a few rows read
    #    instead of a search through thousands). The guide's bills are from one
    #    Congress, so a newer Congress is still searched for new ones.
    if issue and not bill_numbers and not congress:
        issue_ids = [b["id"] for b in issue.get("bills") or [] if BILL_ID_RE.match(b.get("id") or "")]
        if issue_ids:
            rows, n = await _select(db, f"id IN ({','.join('?' * len(issue_ids))})", *issue_ids)
            reads += n
            by_id = {row["id"]: row for row in rows}
            keep([by_id[i] for i in issue_ids if i in by_id][:MAX_ISSUE_BILLS])
        newest = max((int(i.split("-")[0]) for i in issue_ids), default=0)
        congresses = tuple(c for c in congresses if c > newest)
        search_terms = [issue.get("bill_search") or issue["title"]]

    # 3. A word search, newest Congress first, when nothing was named.
    if allow_keyword_search and not bill_numbers:
        for term in search_terms[:2]:
            condition, params = keyword_condition(term)
            if condition == "1=0":
                continue
            for c in congresses:
                if len(bills) >= MAX_BILLS:
                    break
                rows, n = await _select(
                    db, f"congress = ? AND {condition} LIMIT ?", c, *params, MAX_BILLS - len(bills)
                )
                reads += n
                keep(rows)

    await fill_summaries(site, bills)
    sources: list[Source] = []
    sides: list[Source] = []
    for row in bills:
        bill = bill_source(row)
        if bill:
            sources.append(bill)
            side = sides_source(row, bill.title)
            if side:
                sides.append(side)
    # What each side says, from committee reports, after the bills.
    sources.extend(sides)

    # 4. The issue's studies, how things are today, then each side's credited arguments.
    if issue and issue_data:
        sources.extend(Source(**part, kind="study") for part in issues.study_parts(issue_data, issue))
        sources.extend(Source(**part, kind="today") for part in issues.today_parts(issue_data, issue))
        sources.extend(Source(**part, kind="sides") for part in issues.side_parts(issue_data, issue))

    # 5. Civics facts that match the question's words.
    words = set(search_words(question))
    for term in planned_terms:
        words.update(search_words(term))
    for fact in find_facts(words, 1 if issue else 4):
        sources.append(Source(title=fact.source[0], url=fact.source[1], text=fact.text))

    return Found(sources=sources, rows_read=reads)
