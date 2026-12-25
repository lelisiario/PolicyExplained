"""Keeps the assistant inside its daily limits.

Workers AI's free allowance is 10,000 units ("neurons") a day for the whole
Cloudflare account, and it resets at 00:00 UTC (4 PM Pacific). Translations
may use up to 6,000 of them and the assistant up to 4,000, so neither can
use up the other's share. The counts live in the same sync_state table the
main site uses, one row per counter per day, so the owner's /usage page can
show them.

The assistant also counts the database rows its searches read, so a burst of
questions can't use up the free 5 million reads a day, and, when Claude is
switched on, the dollars spent, so it never passes the daily cap set in
ASSISTANT_DAILY_USD.
"""

import math
from dataclasses import dataclass
from datetime import datetime, timezone

from . import cf

DAILY_ASSISTANT_NEURONS = 4000
DAILY_ASSISTANT_READS = 1_000_000

# What one question usually costs, checked before starting so a question
# isn't cut off halfway. Measured from the prompt sizes in prompts.py.
NEURONS_PER_QUESTION_ESTIMATE = 55  # longer now that official summaries are included
READS_PER_QUESTION_ESTIMATE = 20_000
USD_PER_QUESTION_ESTIMATE = 0.05

# Workers AI prices for the model in models.py, in neurons per million tokens
# (the same numbers the main site uses for translations).
NEURONS_PER_M_INPUT = 9091
NEURONS_PER_M_OUTPUT = 27273


def neurons_for(input_tokens: int, output_tokens: int) -> int:
    return math.ceil((input_tokens * NEURONS_PER_M_INPUT + output_tokens * NEURONS_PER_M_OUTPUT) / 1_000_000)


def day_key(now: datetime | None = None) -> str:
    return (now or datetime.now(timezone.utc)).strftime("%Y-%m-%d")


@dataclass
class Usage:
    neurons: int = 0
    micro_usd: int = 0  # millionths of a dollar, so it can be stored as a whole number
    reads: int = 0
    questions: int = 0


def keys(day: str) -> dict[str, str]:
    return {
        "neurons": f"assistant_neurons_{day}",
        "micro_usd": f"assistant_usd_{day}",
        "reads": f"assistant_reads_{day}",
        "questions": f"assistant_questions_{day}",
    }


async def today(db, day: str) -> Usage:
    k = keys(day)
    names = list(k.values())
    rows, _ = await cf.query(
        db, f"SELECT key, value FROM sync_state WHERE key IN ({','.join('?' * len(names))})", *names
    )
    values = {r["key"]: int(r["value"] or 0) for r in rows}
    return Usage(**{field: values.get(key, 0) for field, key in k.items()})


async def add(db, day: str, used: Usage) -> None:
    """Adds this question's use to today's counters in one write."""
    k = keys(day)
    pairs = [(k[field], getattr(used, field)) for field in k if getattr(used, field)]
    if not pairs:
        return
    # The main site counts every database write in writes_<day>; count these too.
    pairs.append((f"writes_{day}", len(pairs) + 1))
    placeholders = ", ".join("(?, ?)" for _ in pairs)
    params = [p for key, n in pairs for p in (key, str(n))]
    await cf.run(
        db,
        f"INSERT INTO sync_state (key, value) VALUES {placeholders} "
        "ON CONFLICT(key) DO UPDATE SET value = CAST(CAST(value AS INTEGER) + CAST(excluded.value AS INTEGER) AS TEXT)",
        *params,
    )


def workers_ai_has_room(usage: Usage) -> bool:
    return usage.neurons + NEURONS_PER_QUESTION_ESTIMATE <= DAILY_ASSISTANT_NEURONS


def reads_have_room(usage: Usage) -> bool:
    return usage.reads + READS_PER_QUESTION_ESTIMATE <= DAILY_ASSISTANT_READS


def claude_has_room(usage: Usage, daily_usd: float) -> bool:
    if daily_usd <= 0:
        return False
    return usage.micro_usd + USD_PER_QUESTION_ESTIMATE * 1_000_000 <= daily_usd * 1_000_000
