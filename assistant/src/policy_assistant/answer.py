"""Checks the model's answer before anyone sees it.

The model is told to cite a source for every fact, but code makes sure:
citation numbers that don't match a source are removed, and an answer with
no valid citation is not shown at all. The sources are renumbered so the
reader sees [1], [2] ... in the order they appear.
"""

import re
from dataclasses import dataclass, field

_MARKER = re.compile(r"\[(\d{1,2})\]")


@dataclass
class Checked:
    kind: str  # "answer", "not_found" or "decline"
    answer: str = ""
    sources: list = field(default_factory=list)


def check(reply: dict | None, sources: list) -> Checked:
    if not reply:
        return Checked("not_found")
    status = reply.get("status")
    if status == "declined":
        return Checked("decline")
    if status != "answered":
        return Checked("not_found")
    text = reply.get("answer")
    if not isinstance(text, str) or not text.strip():
        return Checked("not_found")

    order: list[int] = []
    for match in _MARKER.finditer(text):
        n = int(match.group(1))
        if 1 <= n <= len(sources) and n not in order:
            order.append(n)
    if not order:
        return Checked("not_found")

    new_number = {old: new for new, old in enumerate(order, start=1)}

    def renumber(match: re.Match) -> str:
        n = int(match.group(1))
        return f"[{new_number[n]}]" if n in new_number else ""

    text = _MARKER.sub(renumber, text)
    text = re.sub(r"\s+([.,;:!?。،])", r"\1", " ".join(text.split()))
    return Checked("answer", text.strip(), [sources[n - 1] for n in order])
