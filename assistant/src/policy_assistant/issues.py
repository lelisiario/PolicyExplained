"""The Issues guides: studies and each side's arguments on big topics.

The site keeps them in one plain file, public/data/issues.json, which its
Issues pages also show. The assistant reads that same file, so an answer and
the page never disagree. Reading it uses no database and no AI.

Every study in the file is treated the same way, whatever its politics: no
industry, big personal donor or advocacy group paid for it, and it shows its
data and method. Each says who paid for it and what is known about who checked
it, and the guide says when other good studies reached a different result.
"""

import re
import time
from typing import Any

from . import cf

ISSUES_URL = "https://site/data/issues.json"
SITE_URL = "https://policyexplained.org"  # where each argument links to who made it
KEEP_SECONDS = 600
ISSUE_ID_RE = re.compile(r"^[a-z0-9-]{1,60}$")

_kept: dict[str, Any] = {"data": None, "at": 0.0}


async def load(site: Any) -> dict:
    """The issues file, or an empty one when it can't be read right now."""
    empty = {"issues": [], "sources": {}}
    if site is None:
        return empty
    if _kept["data"] and time.time() - _kept["at"] < KEEP_SECONDS:
        return _kept["data"]
    try:
        response = await site.fetch(ISSUES_URL)
        if int(getattr(response, "status", 200)) != 200:
            return empty
        data = cf.to_py(await response.json())
    except Exception:
        return empty  # answers still work from bills and civics facts
    if not isinstance(data, dict) or not isinstance(data.get("issues"), list) or not isinstance(data.get("sources"), dict):
        return empty
    _kept.update(data=data, at=time.time())
    return data


def _words(text: str) -> str:
    return " " + " ".join(re.sub(r"[^a-z0-9]+", " ", text.lower()).split()) + " "


def find(data: dict, texts: list[str], bill_ids: list[str] = [], page_issue: str | None = None) -> dict | None:
    """The issue a question is about: named in the question or the planner's
    English search words, or the one whose bill or page the reader is on."""
    haystacks = [_words(t) for t in texts]
    for issue in data["issues"]:
        if any(_words(phrase) in h for phrase in issue.get("match") or [] for h in haystacks):
            return issue
    for issue in data["issues"]:
        if any(bill["id"] in bill_ids for bill in issue.get("bills") or []):
            return issue
    return next((i for i in data["issues"] if i["id"] == page_issue), None) if page_issue else None


def path(issue: dict) -> str:
    return f"/issues/{issue['id']}"


def study_parts(data: dict, issue: dict) -> list[dict]:
    """The issue's studies, as the title, link and text of a source."""
    parts = []
    # Studies about how things are now reach the assistant through today_parts.
    plan = {item["study"] for group in issue.get("findings") or [] for item in group["items"]}
    for study_id in issue.get("studies") or []:
        if study_id not in plan:
            continue
        s = data["sources"].get(study_id)
        if not s:
            continue
        text = f"A study by {s['authors']} ({s['year']}). Paid for by: {s['funding']} Checked by: {s['review']}"
        if s.get("note"):
            text += f" Note: {s['note']}"
        text += f"\nWhat the study found: {s['finding']}"
        parts.append({"title": f"{s['title']}, {s['authors']}, {s['year']}", "url": s["url"], "text": text,
                      "path": f"{path(issue)}#{study_id}"})
    return parts


def today_parts(data: dict, issue: dict) -> list[dict]:
    """How things are now, so a new cost or wait is never given without today's."""
    parts = []
    for item in issue.get("today") or []:
        cited = [data["sources"][i] for i in item["cites"] if i in data["sources"]]
        if cited:
            parts.append({"title": f"Today: {item['title']} ({'; '.join(s['short'] for s in cited)})", "url": cited[0]["url"],
                          "text": item["text"], "path": f"{path(issue)}#today"})
    return parts


def side_parts(data: dict, issue: dict) -> list[dict]:
    """What supporters and opponents say, one source each, crediting who said it."""
    parts = []
    for key, name in (("supporters", "Supporters"), ("opponents", "Opponents")):
        claims = (issue.get("sides") or {}).get(key) or []
        if not claims:
            continue
        lines = [f"- {c['who']}: {c['title']}. {c['text']}" for c in claims]
        parts.append({"title": f"{name}’ arguments on {issue['title']}", "url": f"{SITE_URL}{path(issue)}#sides",
                      "text": f"{name}’ own arguments (claims, not findings):\n" + "\n".join(lines)})
    return parts


def guide(data: dict, issue: dict | None, cited_kinds: list[str] = []) -> dict | None:
    """The link to the issue's page shown under an answer, with a study when
    the answer didn't already cite one."""
    if not issue:
        return None
    result: dict[str, Any] = {"title": issue["title"], "path": path(issue)}
    studies = study_parts(data, issue)
    if studies and "study" not in cited_kinds:
        result["study"] = {"title": studies[0]["title"], "url": studies[0]["url"]}
    return result
