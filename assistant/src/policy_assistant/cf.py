"""Small helpers for Cloudflare bindings, so the rest of the code can use
plain Python dicts and lists whether it runs on Cloudflare or in tests."""

from typing import Any


def to_py(value: Any) -> Any:
    """Turns a JavaScript object (or the SDK's dict-like wrapper) into plain Python."""
    if value is None or isinstance(value, (str, int, float, bool, bytes)):
        return value
    if hasattr(value, "to_py"):
        return to_py(value.to_py())
    if isinstance(value, dict) or hasattr(value, "items"):
        return {str(k): to_py(v) for k, v in value.items()}
    if isinstance(value, (list, tuple)) or hasattr(value, "__iter__"):
        return [to_py(v) for v in value]
    return value


async def query(db: Any, sql: str, *params: Any) -> tuple[list[dict], int]:
    """Runs a read and returns (rows, rows_read)."""
    stmt = db.prepare(sql)
    if params:
        stmt = stmt.bind(*params)
    result = to_py(await stmt.all()) or {}
    rows = result.get("results") or []
    meta = result.get("meta") or {}
    return rows, int(meta.get("rows_read") or 0)


async def run(db: Any, sql: str, *params: Any) -> int:
    """Runs a write and returns rows_written."""
    stmt = db.prepare(sql)
    if params:
        stmt = stmt.bind(*params)
    result = to_py(await stmt.run()) or {}
    meta = result.get("meta") or {}
    return int(meta.get("rows_written") or 0)
