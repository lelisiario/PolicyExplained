import json
from pathlib import Path

import pytest

from policy_assistant import budget, issues, prompts, retrieval
from test_assistant import FakeResponse, ask_with, run

DATA = json.loads((Path(__file__).resolve().parents[2] / "public/data/issues.json").read_text())


class IssueSite:
    """Serves the real issues file; bills have no official summary."""

    def __init__(self):
        self.urls = []

    async def fetch(self, url):
        self.urls.append(url)
        return FakeResponse(DATA if url == issues.ISSUES_URL else {"bill": {}})


@pytest.fixture(autouse=True)
def fresh_cache():
    issues._kept.update(data=None, at=0.0)


@pytest.fixture
def bills(db):
    db.add_bill("119-hr-3069", "Medicare for All Act", "Health")
    db.add_bill("119-s-1506", "Medicare for All Act", "Health")
    db.add_bill("119-hr-2743", "Raise the Wage Act of 2025", "Labor and Employment")
    db.add_bill("119-s-1332", "Raise the Wage Act of 2025", "Labor and Employment")
    db.add_bill("119-hr-77", "Farm Act", "Agriculture and Food")
    return db


# ---------- the file itself ----------

def cited(value):
    if isinstance(value, dict):
        for key, inner in value.items():
            if key == "cites":
                yield from inner
            elif key == "study":
                yield inner
            else:
                yield from cited(inner)
    elif isinstance(value, list):
        for inner in value:
            yield from cited(inner)


def test_every_source_named_in_the_file_exists():
    for issue in DATA["issues"]:
        for source_id in [*cited(issue), *issue["studies"]]:
            assert source_id in DATA["sources"], source_id


def test_every_study_says_who_paid_and_what_it_found():
    for source_id, s in DATA["sources"].items():
        assert s["url"].startswith("https://"), source_id
        if s["kind"] == "study":
            assert s["funding"] and s["review"] and s["finding"] and s["authors"] and s["year"], source_id


def test_no_source_is_left_that_nothing_uses():
    used = {i for issue in DATA["issues"] for i in [*cited(issue), *issue["studies"]]}
    assert used == set(DATA["sources"])


def test_every_statement_has_a_source_and_sides_are_equal():
    for issue in DATA["issues"]:
        for item in [*issue["short"], *issue.get("today", []), *issue["how"], *issue["faq"], issue["differ"],
                     *issue["sides"]["supporters"], *issue["sides"]["opponents"]]:
            assert item["cites"], item
        assert len(issue["sides"]["supporters"]) == len(issue["sides"]["opponents"])
        for group in issue["findings"]:
            for item in group["items"]:
                assert item["study"] in issue["studies"]


# ---------- matching ----------

@pytest.mark.parametrize("texts,expected", [
    (["Is Medicare for All a waste of taxpayer money?"], "medicare-for-all"),
    (["¿Cuánto costaría?", "single payer"], "medicare-for-all"),
    (["Should they raise the $7.25 minimum wage?"], "minimum-wage"),
    (["What is Medicare Part B?"], None),
    (["how does a bill become law"], None),
])
def test_matching(texts, expected):
    found = issues.find(DATA, texts)
    assert (found["id"] if found else None) == expected


# ---------- whole answers ----------

def plan(topic="bill", terms=()):
    return {"topic": topic, "search_terms": list(terms), "bill_numbers": [], "congress": None}


def answered(text):
    return {"status": "answered", "answer": text, "used_sources": []}


def test_answer_gets_studies_bills_and_guide(monkeypatch, bills):
    result, model = ask_with(monkeypatch, bills, [
        plan(terms=["medicare for all"]),
        answered("H.R. 3069 would cover everyone [1]. The budget office estimated more federal spending [3]."),
    ], {"question": "Is Medicare for All a waste of taxpayer money?"}, SITE=IssueSite())
    assert [s["title"] for s in result["sources"]][0] == "H.R. 3069 (119th Congress)"
    assert "Congressional Budget Office" in result["sources"][1]["title"]
    assert result["sources"][1]["path"] == "/issues/medicare-for-all#cbo2020"
    assert result["guide"] == {"title": "Medicare for All", "path": "/issues/medicare-for-all"}
    prompt = model.calls[1][1]
    assert "Paid for by: Taxpayers" in prompt and "Senator Bernie Sanders" in prompt and "Tom Cole" in prompt


def test_answer_without_a_study_still_links_one(monkeypatch, bills):
    result, _ = ask_with(monkeypatch, bills, [plan(terms=["medicare for all"]), answered("H.R. 3069 would cover everyone [1].")],
                         {"question": "What is Medicare for All?"}, SITE=IssueSite())
    assert result["guide"]["study"]["url"] == "https://www.cbo.gov/publication/56811"


def test_minimum_wage_finds_bills_without_those_words_in_the_title(monkeypatch, bills):
    result, _ = ask_with(monkeypatch, bills, [plan(terms=["minimum wage"]), answered("H.R. 2743 would raise it to $17 [1].")],
                         {"question": "Will the minimum wage go up?"}, SITE=IssueSite())
    assert result["sources"][0]["path"] == "/legislation/119-hr-2743"


def test_follow_up_on_the_issue_page(monkeypatch, bills):
    result, model = ask_with(monkeypatch, bills, [plan(), answered("It depends [3].")],
                             {"question": "How much would it cost?", "issue_id": "medicare-for-all"}, SITE=IssueSite())
    assert result["guide"]["path"] == "/issues/medicare-for-all"
    assert "guide to the issue: Medicare for All" in model.calls[0][1]


def test_another_subject_on_the_issue_page_is_searched_normally(monkeypatch, bills):
    result, _ = ask_with(monkeypatch, bills, [plan(terms=["farm"]), answered("H.R. 77 is about farms [1].")],
                         {"question": "What about farm bills?", "issue_id": "medicare-for-all"}, SITE=IssueSite())
    assert result["sources"][0]["path"] == "/legislation/119-hr-77" and "guide" not in result


def test_declined_opinion_links_the_guide(monkeypatch, bills):
    result, model = ask_with(monkeypatch, bills, [], {"question": "Do you support Medicare for All?"}, SITE=IssueSite())
    assert result["kind"] == "decline" and result["guide"]["path"] == "/issues/medicare-for-all" and not model.calls


def test_new_congress_bills_are_found_too(monkeypatch, bills):
    bills.add_bill("120-hr-10", "Medicare for All Act of 2027", "Health")
    monkeypatch.setattr(retrieval, "kept_congresses", lambda now=None: (120, 119, 118, 117))
    issue = issues.find(DATA, ["medicare for all"])
    found = run(retrieval.find_sources(bills, "medicare for all", ["medicare for all"], [], None, None,
                                       issue=issue, issue_data=DATA))
    assert "H.R. 10 (120th Congress)" in [s.title for s in found.sources]


def test_site_without_the_file_still_answers(monkeypatch, bills):
    class OldSite:
        async def fetch(self, url):
            return FakeResponse("<!doctype html>")
    result, _ = ask_with(monkeypatch, bills, [plan(terms=["medicare for all"]), answered("H.R. 3069 [1].")],
                         {"question": "What is Medicare for All?"}, SITE=OldSite())
    assert result["kind"] == "answer" and "guide" not in result


def test_issue_questions_fit_the_budget_estimate():
    for issue in DATA["issues"]:
        bill = retrieval.Source("H.R. 1 (119th Congress)", "https://x", "x" * 1500, kind="bill")
        sources = [bill, bill] + [retrieval.Source(**p) for p in issues.study_parts(DATA, issue) + issues.today_parts(DATA, issue) + issues.side_parts(DATA, issue)]
        history = [{"role": "user", "text": "x" * 200}] * 2
        chars_in = (len(prompts.PLANNER_SYSTEM) + 400 + len(prompts.answer_system("English"))
                    + len(prompts.answer_user("x" * 100, history, sources)))
        neurons = budget.neurons_for(chars_in // 4, 80 + 260)
        print(issue["id"], chars_in, neurons)
        assert neurons <= budget.NEURONS_PER_QUESTION_ESTIMATE


def test_new_costs_come_with_todays_costs():
    issue = issues.find(DATA, ["medicare for all"])
    for item in [*issue["short"], *[f for f in issue["faq"] if "save money" in f["q"]]]:
        text = item.get("text") or item["a"]
        if "$3.0 trillion" in text:
            assert "cms2025" in item["cites"], text
    today = issues.today_parts(DATA, issue)
    assert "$5.7 trillion" in today[0]["text"] and today[0]["path"] == "/issues/medicare-for-all#today"
    assert not issues.today_parts(DATA, issues.find(DATA, ["minimum wage"]))
