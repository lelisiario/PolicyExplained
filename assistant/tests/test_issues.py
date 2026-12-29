import json
import re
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
    assert result["guide"] == {"title": "Medicare for All", "path": "/issues/medicare-for-all", "bills": [
        {"title": "S. 1506, Medicare for All Act (Senate)", "path": "/legislation/119-s-1506",
         "url": "https://www.congress.gov/bill/119th-congress/senate-bill/1506"}]}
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


# ---------- today's figures beside new ones ----------

COST = "Federal spending would be $1.5 trillion to $3.0 trillion higher in 2030 [3]."


def ask_mfa(monkeypatch, bills, text, question="Would Medicare for All save money?", lang="en", about=()):
    result, model = ask_with(monkeypatch, bills, [{**plan(terms=["medicare for all"]), "about": list(about)}, answered(text)],
                             {"question": question, "lang": lang}, SITE=IssueSite())
    return result, model


def number_of(model, title):
    prompt = model.calls[1][1]
    return next(line.split("]")[0][1:] for line in prompt.splitlines() if line.startswith("[") and title in line)


def test_model_is_reminded_with_the_right_source_number(monkeypatch, bills):
    _, model = ask_mfa(monkeypatch, bills, COST)
    end = model.calls[1][1].split("Question: ")[1]
    assert f"from source [{number_of(model, 'What we pay now')}]" in end
    assert f"from source [{number_of(model, 'Waits and a doctor shortage')}]" in end
    assert "{n}" not in end


def test_a_new_cost_without_todays_gets_it(monkeypatch, bills):
    result, _ = ask_mfa(monkeypatch, bills, COST)
    assert [t["text"][:35] for t in result["today"]] == ["The country spent $5.7 trillion on "]
    assert result["today"][0]["sources"][0]["url"].startswith("https://www.cms.gov/")


@pytest.mark.parametrize("text", ["Costaría entre 1,5 y 3 billones de dólares más [3].", "هزینه ۱٫۵ تا ۳ تریلیون دلار بیشتر می‌شود [3]."])
def test_new_costs_are_noticed_in_other_languages(monkeypatch, bills, text):
    result, _ = ask_mfa(monkeypatch, bills, text, lang="es")
    assert "$5.7 trillion" in result["today"][0]["text"]


def test_nothing_is_added_when_the_answer_has_todays_cost(monkeypatch, bills):
    _, model = ask_mfa(monkeypatch, bills, COST)
    n = number_of(model, "What we pay now")
    result, _ = ask_mfa(monkeypatch, bills, COST + f" The country spent $5.7 trillion in 2025 [{n}].", about=["cost"])
    assert "today" not in result


def test_waits_get_todays_waits(monkeypatch, bills):
    result, _ = ask_mfa(monkeypatch, bills, "Patients might face longer waits [3].", "Would I wait longer?")
    assert len(result["today"]) == 2 and "10.6 percent" in result["today"][0]["text"]
    result, _ = ask_mfa(monkeypatch, bills, "Los pacientes podrían esperar más [3].", "¿Esperaría más?", "es", about=["waits"])
    assert len(result["today"]) == 2 and "10.6 percent" in result["today"][0]["text"]


def test_other_answers_get_nothing_extra(monkeypatch, bills):
    result, _ = ask_mfa(monkeypatch, bills, "H.R. 3069 would cover every resident [1].", "Who would be covered?")
    assert "today" not in result
    result, _ = ask_with(monkeypatch, bills, [{**plan(terms=["minimum wage"]), "about": ["cost"]}, answered("About 0.7 million fewer jobs [3].")],
                         {"question": "Would raising the minimum wage cost jobs?"}, SITE=IssueSite())
    assert "today" not in result


def test_a_broken_plan_field_is_ignored(monkeypatch, bills):
    result, _ = ask_with(monkeypatch, bills, [{**plan(terms=["medicare for all"]), "about": "cost"}, answered("It covers everyone [1].")],
                         {"question": "What is Medicare for All?"}, SITE=IssueSite())
    assert result["kind"] == "answer" and "today" not in result


def test_each_argument_has_one_speaker():
    issue = issues.find(DATA, ["medicare for all"])
    lines = issues.side_parts(DATA, issue)[0]["text"].splitlines()
    waiting = [line for line in lines if "waiting lines" in line]
    assert len(waiting) == 1 and "Turner" in waiting[0] and "Republican" not in waiting[0]
    for i in DATA["issues"]:
        for claim in [*i["sides"]["supporters"], *i["sides"]["opponents"]]:
            assert len(claim["cites"]) == 1, claim["title"]


# ---------- who pays to train doctors, beside waits ----------

def test_waits_come_with_who_pays_to_train_doctors(monkeypatch, bills):
    waits = "Patients might face longer waits [3]."
    result, model = ask_mfa(monkeypatch, bills, waits, "Would I wait longer?")
    training = result["today"][1]
    assert "government already helps pay" in training["text"] and "$22 billion in 2023" in training["text"]
    assert training["sources"][0]["url"] == "https://www.gao.gov/products/gao-26-107686"
    n = number_of(model, "Who pays to train doctors")
    assert f"what Medicare paid and the year, from source [{n}]" in model.calls[1][1]
    result, _ = ask_mfa(monkeypatch, bills, waits + f" Medicare paid $22 billion in 2023 to train doctors [{n}].", "Would I wait longer?")
    assert len(result["today"]) == 1 and "10.6 percent" in result["today"][0]["text"]


def test_the_shorter_wording_says_nothing_the_guide_does_not():
    for issue in DATA["issues"]:
        for item in issue.get("today", []):
            short = (item.get("beside") or {}).get("text")
            if short:
                assert len(short) < len(item["text"])
                for number in re.findall(r"\d[\d,.]*\d", short):
                    assert number in item["text"], number


# ---------- each argument links the right side ----------

def test_no_argument_can_link_the_wrong_side(monkeypatch, bills):
    for issue in DATA["issues"]:
        parts = issues.side_parts(DATA, issue)
        assert len(parts) == 1 and parts[0]["url"].endswith(f"/issues/{issue['id']}#sides")
        assert parts[0]["title"] == f"What each side says: {issue['title']}"
        lines = parts[0]["text"].splitlines()[1:]
        for key, side in (("supporters", "For it"), ("opponents", "Against it")):
            for claim in issue["sides"][key]:
                assert [line for line in lines if line.startswith(f"- {side}: {claim['who']}: {claim['title']}")], claim["who"]
        assert len(lines) == len(issue["sides"]["supporters"]) + len(issue["sides"]["opponents"])


def test_an_opponent_in_a_spanish_answer_links_both_sides_list(monkeypatch, bills):
    _, model = ask_mfa(monkeypatch, bills, COST, lang="es")
    n = number_of(model, "What each side says")
    result, _ = ask_mfa(monkeypatch, bills, f"Bernie Sanders dice que las familias ahorrarían [{n}]. Tom Cole dice que los impuestos se duplicarían [{n}].", lang="es")
    assert [s["title"] for s in result["sources"]] == ["What each side says: Medicare for All"]


# ---------- the bills, under every answer on an issue ----------

def test_cost_and_waits_answers_link_both_bills(monkeypatch, bills):
    for text, question in ((COST, "How much would Medicare for All cost?"), ("Waits could grow [3].", "Would I wait longer?")):
        result, _ = ask_mfa(monkeypatch, bills, text, question)
        assert [b["path"] for b in result["guide"]["bills"]] == ["/legislation/119-hr-3069", "/legislation/119-s-1506"]
        assert all(b["url"].startswith("https://www.congress.gov/bill/119th-congress/") for b in result["guide"]["bills"])


def test_cited_bills_are_not_listed_twice(monkeypatch, bills):
    result, _ = ask_mfa(monkeypatch, bills, "H.R. 3069 [1] and S. 1506 [2] would cover everyone.")
    assert len(result["sources"]) == 2 and "bills" not in result["guide"]
    result, _ = ask_with(monkeypatch, bills, [plan(terms=["medicare for all"]), {"status": "not_in_sources", "answer": "", "used_sources": []}],
                         {"question": "What color is Medicare for All?"}, SITE=IssueSite())
    assert result["kind"] == "bills_only" and "bills" not in result["guide"]
