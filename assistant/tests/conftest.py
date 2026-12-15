import sqlite3
import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))


class FakeStatement:
    def __init__(self, conn, sql, params=()):
        self.conn, self.sql, self.params = conn, sql, params

    def bind(self, *params):
        return FakeStatement(self.conn, self.sql, params)

    async def all(self):
        cur = self.conn.execute(self.sql, self.params)
        cols = [c[0] for c in cur.description]
        rows = [dict(zip(cols, r)) for r in cur.fetchall()]
        return {"results": rows, "meta": {"rows_read": max(len(rows), 1)}}

    async def run(self):
        cur = self.conn.execute(self.sql, self.params)
        self.conn.commit()
        return {"results": [], "meta": {"rows_written": cur.rowcount}}


class FakeD1:
    """Enough of Cloudflare D1 for tests, backed by SQLite (which D1 is)."""

    def __init__(self):
        self.conn = sqlite3.connect(":memory:")
        self.conn.executescript(
            """
            CREATE TABLE sync_state (key TEXT PRIMARY KEY, value TEXT);
            CREATE TABLE bills (
              id TEXT PRIMARY KEY, bill_number TEXT, congress INTEGER, title TEXT, summary TEXT,
              plain_english_summary TEXT, chamber TEXT, status TEXT, sponsor_id TEXT,
              introduced_date TEXT, update_date TEXT, bill_type TEXT, latest_action TEXT,
              latest_action_date TEXT, search_text TEXT, policy_area TEXT, policy_search TEXT);
            """
        )

    def prepare(self, sql):
        return FakeStatement(self.conn, sql)

    def add_bill(self, bill_id, title, policy_area=None, summary=None, status="Introduced"):
        congress, kind, number = bill_id.split("-")
        words = lambda t: " " + " ".join("".join(c if c.isalnum() else " " for c in t.lower()).split()) + " "
        self.conn.execute(
            "INSERT INTO bills (id, bill_number, congress, title, summary, chamber, status, introduced_date,"
            " latest_action, latest_action_date, search_text, policy_area, policy_search)"
            " VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)",
            (bill_id, f"{kind.upper()} {number}", int(congress), title, summary, "House", status,
             "2025-03-01", "Referred to the Committee on Energy and Commerce.", "2025-03-02",
             words(title), policy_area, words(policy_area) if policy_area else None),
        )
        self.conn.commit()


@pytest.fixture
def db():
    return FakeD1()
