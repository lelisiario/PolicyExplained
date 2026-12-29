"""Answers one question: plan, find sources, answer, check.

Returns a plain dict the website shows:
  kind     "answer", "bills_only", "decline", "off_topic", "not_found", "resting" or "error"
  answer   the answer text with [1], [2] ... markers (only for "answer")
  sources  [{title, url, path}] in marker order (only for "answer")
  bills    [{title, url, path}] of matching bills (only for "bills_only")
  guide    {title, path, study?}: the Issues page on this topic, when there is
           one, plus a study when the answer didn't cite one
  today    [{text, sources}]: today's costs or waits, when the answer needed
           them beside it and left them out (only for "answer")
  engine   "workers-ai" or "claude"
For every other kind the website shows its own translated message,
so nothing unsourced is ever shown.
"""

import logging
from typing import Any

from . import budget, guard, issues, prompts, retrieval
from .answer import check
from .languages import LANGUAGES, language_name
from .models import ClaudeModel, ModelUnavailable, WorkersAIModel

log = logging.getLogger("policy_assistant")

PLAN_MAX_TOKENS = 200
CLAUDE_PLAN_MAX_TOKENS = 2000
ANSWER_MAX_TOKENS = 700
CLAUDE_ANSWER_MAX_TOKENS = 4000  # Claude always thinks first, which uses tokens too


def _env_str(env: Any, name: str) -> str:
    value = getattr(env, name, None)
    return value if isinstance(value, str) else ""


def _daily_usd(env: Any) -> float:
    try:
        return float(_env_str(env, "ASSISTANT_DAILY_USD") or 0)
    except ValueError:
        return 0.0


def choose_model(env: Any, usage: budget.Usage, claude_factory=ClaudeModel):
    """Claude when a key and a daily cap are set and today's cap has room;
    otherwise Workers AI when its share has room; otherwise None (resting)."""
    key = _env_str(env, "ANTHROPIC_API_KEY")
    if key and budget.claude_has_room(usage, _daily_usd(env)):
        try:
            return claude_factory(
                key,
                model=_env_str(env, "ASSISTANT_CLAUDE_MODEL") or "claude-opus-5-5",
                effort=_env_str(env, "ASSISTANT_CLAUDE_EFFORT") or "low",
            )
        except ModelUnavailable:
            pass
    ai = getattr(env, "AI", None)
    if ai is not None and budget.workers_ai_has_room(usage):
        return WorkersAIModel(ai)
    return None


def _plan_numbers(plan: dict) -> list[tuple[str, int]]:
    numbers = []
    for text in plan.get("bill_numbers") or []:
        if isinstance(text, str):
            numbers.extend(retrieval.find_bill_numbers(text if text[:1].isupper() else text.upper()))
    return numbers


async def ask(env: Any, payload: dict, day: str | None = None, claude_factory=ClaudeModel) -> dict:
    question = guard.clean_question(payload.get("question"))
    if not question:
        return {"kind": "error"}
    lang = payload.get("lang") if payload.get("lang") in LANGUAGES else "en"
    history = guard.clean_history(payload.get("history"))
    page_bill = payload.get("bill_id")
    page_bill = page_bill if isinstance(page_bill, str) and retrieval.BILL_ID_RE.match(page_bill) else None

    page_issue = payload.get("issue_id")
    page_issue = page_issue if isinstance(page_issue, str) and issues.ISSUE_ID_RE.match(page_issue) else None

    if guard.asks_for_opinion(question):
        data = await issues.load(getattr(env, "SITE", None))
        return _with_guide({"kind": "decline"}, issues.guide(data, issues.find(data, [question], [], page_issue)))

    db = env.DB
    day = day or budget.day_key()
    usage = await budget.today(db, day)
    model = choose_model(env, usage, claude_factory)
    if model is None:
        return {"kind": "resting"}

    used = budget.Usage(questions=1)
    try:
        result = await _answer(env, db, model, question, history, page_bill, page_issue, lang, usage, used)
    except ModelUnavailable as error:
        log.warning("model unavailable: %s", error)
        # If Claude failed, try once more on Workers AI before giving up.
        result = None
        if model.name == "claude" and getattr(env, "AI", None) is not None and budget.workers_ai_has_room(usage):
            try:
                result = await _answer(env, db, WorkersAIModel(env.AI), question, history, page_bill, page_issue, lang, usage, used)
            except ModelUnavailable as second:
                log.warning("workers ai unavailable: %s", second)
        if result is None:
            result = {"kind": "resting"}
    await budget.add(db, day, used)
    return result


def _with_guide(result: dict, guide: dict | None) -> dict:
    return {**result, "guide": guide} if guide else result


def _uncited_bills(issue: dict | None, cited: list) -> list[dict]:
    """The issue's bills that the answer didn't cite, so every answer on an
    issue links them, even one that only needed the studies."""
    paths = {s.path for s in cited}
    result = []
    for bill in (issue or {}).get("bills") or []:
        source = retrieval.bill_source(bill)
        if source and source.path not in paths:
            result.append({"title": f"{bill['label']}, {bill['title']}", "url": source.url, "path": source.path})
    return result


async def _answer(env, db, model, question, history, page_bill, page_issue, lang, usage, used) -> dict:
    issue_data = await issues.load(getattr(env, "SITE", None))
    on_page = issues.find(issue_data, [], [], page_issue)
    # 1. Plan: English search words, bill numbers, and whether to answer at all.
    plan_reply = await model.complete(
        prompts.PLANNER_SYSTEM,
        prompts.planner_user(question, history, page_bill, on_page["title"] if on_page else None),
        CLAUDE_PLAN_MAX_TOKENS if model.name == "claude" else PLAN_MAX_TOKENS,
        prompts.PLAN_SCHEMA,
    )
    used.neurons += plan_reply.neurons
    used.micro_usd += plan_reply.micro_usd
    plan = prompts.parse_json(plan_reply.text) or {}
    topic = plan.get("topic")
    terms = [t for t in (plan.get("search_terms") or []) if isinstance(t, str) and t.strip()][:2]
    numbers = retrieval.find_bill_numbers(question) or _plan_numbers(plan)
    named = [f"{c}-{kind}-{n}" for kind, n in numbers for c in retrieval.kept_congresses()]
    issue = issues.find(issue_data, [question, *terms], named)
    if issue is None and not terms and topic != "civics":
        # "How much would it cost?" on an issue's page, or on the page of one of its bills.
        issue = issues.find(issue_data, [], [page_bill or ""], page_issue)
    if plan_reply.refused or topic == "opinion":
        return _with_guide({"kind": "decline", "engine": model.name}, issues.guide(issue_data, issue))
    if topic == "other" and not page_bill and not issue:
        return {"kind": "off_topic", "engine": model.name}
    congress = retrieval.find_congress(question)
    if congress is None and isinstance(plan.get("congress"), int) and plan["congress"] in retrieval.kept_congresses():
        congress = plan["congress"]

    # 2. Find sources (bills from the database, civics facts from civics.py).
    found = await retrieval.find_sources(
        db,
        question + " " + " ".join(t["text"] for t in history if t["role"] == "user"),
        terms,
        numbers,
        congress,
        page_bill,
        allow_keyword_search=budget.reads_have_room(usage),
        site=getattr(env, "SITE", None),
        issue=issue,
        issue_data=issue_data,
    )
    used.reads += found.rows_read
    if not found.sources:
        return {"kind": "not_found", "engine": model.name}

    # 3. Answer from the sources only.
    answer_reply = await model.complete(
        prompts.answer_system(language_name(lang)),
        prompts.answer_user(question, history, found.sources),
        CLAUDE_ANSWER_MAX_TOKENS if model.name == "claude" else ANSWER_MAX_TOKENS,
        prompts.ANSWER_SCHEMA,
    )
    used.neurons += answer_reply.neurons
    used.micro_usd += answer_reply.micro_usd
    if answer_reply.refused:
        return _with_guide({"kind": "decline", "engine": model.name}, issues.guide(issue_data, issue))

    # 4. Check every citation before showing anything.
    checked = check(prompts.parse_json(answer_reply.text), found.sources)
    if checked.kind == "not_found":
        # Matching bills were found but don't answer the question: list them,
        # so the reader can open them, instead of a bare "not found".
        bills = [s for s in found.sources if s.kind == "bill"]
        if bills:
            return _with_guide({
                "kind": "bills_only",
                "bills": [{"title": s.title, "url": s.url, "path": s.path} for s in bills],
                "engine": model.name,
            }, issues.guide(issue_data, issue))
    if checked.kind != "answer":
        return _with_guide({"kind": checked.kind, "engine": model.name}, issues.guide(issue_data, issue))
    result = {
        "kind": "answer",
        "answer": checked.answer,
        "sources": [{"title": s.title, "url": s.url, "path": s.path} for s in checked.sources],
        "engine": model.name,
    }
    # 5. A new cost or wait is never shown without today's.
    about = [a for a in (plan.get("about") or []) if isinstance(a, str)] if isinstance(plan.get("about"), list) else []
    today = issues.missing_today(issue_data, issue, about, checked.answer, [s.text for s in checked.sources])
    if today:
        result["today"] = today
    guide = issues.guide(issue_data, issue, [s.kind for s in checked.sources])
    bills = _uncited_bills(issue, checked.sources)
    if guide and bills:
        guide["bills"] = bills
    return _with_guide(result, guide)
