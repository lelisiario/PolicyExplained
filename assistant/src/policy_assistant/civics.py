"""Facts about how the U.S. government works, each with an official source.

Every fact here was checked against the page it links to. The assistant may
only state civics facts that are in this list (or in a bill it looked up), so
a question about something not covered gets "I couldn't find that in my
sources" rather than a guess.

To add a fact: write it in plain English, link the official page it comes
from, and list a few English words a question about it would use.
"""

from dataclasses import dataclass

CONSTITUTION = ("The Constitution of the United States (National Archives)",
                "https://www.archives.gov/founding-docs/constitution-transcript")
AMENDMENTS = ("The Constitution: Amendments 11-27 (National Archives)",
              "https://www.archives.gov/founding-docs/amendments-11-27")
BILL_OF_RIGHTS = ("The Bill of Rights (National Archives)",
                  "https://www.archives.gov/founding-docs/bill-of-rights-transcript")
HOUSE = ("The House Explained (house.gov)", "https://www.house.gov/the-house-explained")
SENATE_CLOTURE = ("Filibuster and Cloture (senate.gov)",
                  "https://www.senate.gov/about/powers-procedures/filibusters-cloture.htm")
LEGISLATIVE_PROCESS = ("The Legislative Process (Congress.gov)",
                       "https://www.congress.gov/help/learn-about-the-legislative-process")
SUPREME_COURT = ("About the Supreme Court (supremecourt.gov)",
                 "https://www.supremecourt.gov/about/about.aspx")


@dataclass(frozen=True)
class Fact:
    text: str
    source: tuple[str, str]  # (title, url)
    keywords: frozenset[str]


def _fact(text: str, source: tuple[str, str], keywords: str) -> Fact:
    return Fact(text, source, frozenset(keywords.split()))


FACTS: list[Fact] = [
    _fact("Article I of the Constitution gives the lawmaking powers of the federal government to Congress, "
          "which has two parts: the Senate and the House of Representatives.",
          CONSTITUTION, "congress senate house chambers branch legislative legislature two"),
    _fact("Members of the House of Representatives are elected every two years. A Representative must be at "
          "least 25 years old, a U.S. citizen for at least 7 years, and live in the state they represent "
          "(Article I, Section 2).",
          CONSTITUTION, "house representative representatives term terms years age requirements qualifications election elected"),
    _fact("The House has 435 voting members. There are also five delegates (for D.C., the U.S. Virgin Islands, "
          "Guam, American Samoa and the Northern Mariana Islands) and a resident commissioner for Puerto Rico, "
          "who cannot vote when the House meets as the full House.",
          HOUSE, "house representatives how many number members 435 seats delegates delegate puerto rico dc"),
    _fact("Each state has two Senators, so the Senate has 100 members. Senators serve six-year terms, and about "
          "one third of the Senate is up for election every two years. A Senator must be at least 30 years old, "
          "a U.S. citizen for at least 9 years, and live in the state they represent (Article I, Section 3).",
          CONSTITUTION, "senate senator senators how many number term terms years age requirements qualifications 100 election"),
    _fact("Since the Seventeenth Amendment, Senators are elected directly by the people of each state.",
          AMENDMENTS, "senators senator elected election direct seventeenth 17th amendment"),
    _fact("The Vice President is the President of the Senate but can vote only to break a tie (Article I, Section 3).",
          CONSTITUTION, "vice president senate tie vote tiebreaker"),
    _fact("The House has the sole power to impeach. The Senate holds the trial, and convicting someone takes "
          "two thirds of the Senators present (Article I, Sections 2 and 3).",
          CONSTITUTION, "impeach impeachment impeached trial convict conviction remove removal"),
    _fact("Bills for raising revenue (taxes) must start in the House; the Senate may propose amendments "
          "(Article I, Section 7).",
          CONSTITUTION, "revenue tax taxes originate start house bill"),
    _fact("A bill becomes law after both the House and the Senate pass it and the President signs it. If the "
          "President vetoes it, Congress can still make it law with a two-thirds vote in each chamber. If the "
          "President neither signs nor returns it within ten days (Sundays excepted), it becomes law, unless "
          "Congress has adjourned and prevented its return (Article I, Section 7).",
          CONSTITUTION, "law becomes become bill sign signs veto vetoes override president pass passes passed how ten days pocket"),
    _fact("Most bills are sent to a committee after they are introduced. Committees study bills, can hold "
          "hearings and make changes, and decide whether to send a bill to the full chamber.",
          LEGISLATIVE_PROCESS, "committee committees introduced introduce hearing hearings markup referred process stuck"),
    _fact("House standing committees each cover certain subjects. They consider bills, recommend measures to "
          "the House, and oversee agencies and programs in their areas.",
          HOUSE, "committee committees standing jurisdiction oversight house"),
    _fact("In the Senate, ending debate on most questions (cloture) takes three fifths of all Senators, which is "
          "60 of 100. The Senate set that number in 1975; before that it took two thirds of Senators voting.",
          SENATE_CLOTURE, "filibuster cloture debate 60 votes senate supermajority three fifths"),
    _fact("Congress has the power to declare war, to lay and collect taxes, and to borrow money on the credit "
          "of the United States (Article I, Section 8).",
          CONSTITUTION, "war declare powers power taxes borrow money spending congress"),
    _fact("A census is taken every ten years, and seats in the House are divided among the states by population "
          "(Article I, Section 2).",
          CONSTITUTION, "census population apportionment seats districts ten years"),
    _fact("The President serves a four-year term and must be a natural-born citizen, at least 35 years old, and "
          "a resident of the United States for 14 years (Article II, Section 1).",
          CONSTITUTION, "president term terms years age requirements qualifications four"),
    _fact("Under the Twenty-second Amendment, no person can be elected President more than twice.",
          AMENDMENTS, "president terms limit twice two 22nd twenty-second amendment third"),
    _fact("The President makes treaties with the advice and consent of the Senate, which takes two thirds of "
          "the Senators present, and appoints judges and other officers with the Senate's advice and consent "
          "(Article II, Section 2).",
          CONSTITUTION, "treaty treaties appoint appointment appointments nominate nomination confirm confirmation senate judges cabinet"),
    _fact("Federal judicial power belongs to the Supreme Court and the lower courts Congress creates. Federal "
          "judges hold their offices during good behavior (Article III, Section 1).",
          CONSTITUTION, "court courts judge judges judicial supreme lifetime term branch"),
    _fact("The Supreme Court has nine Justices: the Chief Justice and eight Associate Justices. Congress sets "
          "the number by law.",
          SUPREME_COURT, "supreme court justices how many number nine chief"),
    _fact("An amendment to the Constitution can be proposed by two thirds of both the House and the Senate (or "
          "by a convention called by two thirds of the states) and takes effect when three fourths of the states "
          "ratify it (Article V).",
          CONSTITUTION, "amendment amendments amend change constitution ratify ratified ratification"),
    _fact("The first ten amendments are the Bill of Rights. The First Amendment protects freedom of religion, "
          "speech, the press, peaceful assembly, and petitioning the government.",
          BILL_OF_RIGHTS, "bill rights first amendment speech religion press assembly petition freedom freedoms"),
    _fact("Under the Twentieth Amendment, Congress meets at least once a year, starting at noon on January 3 "
          "unless a law sets another day.",
          AMENDMENTS, "congress meet meets session january new start begin sworn twentieth 20th"),
    _fact("Under the Twenty-sixth Amendment, citizens 18 or older cannot be denied the right to vote because "
          "of age.",
          AMENDMENTS, "vote voting age 18 eighteen twenty-sixth 26th amendment"),
]


def find_facts(words: set[str], limit: int = 4) -> list[Fact]:
    """The facts that share the most words with the question, best first."""
    scored = [(len(words & f.keywords), i, f) for i, f in enumerate(FACTS)]
    scored = [s for s in scored if s[0] > 0]
    scored.sort(key=lambda s: (-s[0], s[1]))
    return [f for _, _, f in scored[:limit]]
