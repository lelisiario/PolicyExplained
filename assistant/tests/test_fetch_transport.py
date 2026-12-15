import asyncio
import json
from email.message import Message

import anthropic
import httpx2

from policy_assistant.fetch_transport import FetchTransport


class FakeResponse:
    def __init__(self, status, body):
        self.status = status
        self._body = body
        self.headers = Message()
        self.headers["content-type"] = "application/json"

    async def bytes(self):
        return self._body


def test_anthropic_sdk_runs_over_fetch_transport():
    sent = {}

    async def fake_fetch(url, method, headers, body=None):
        sent.update(url=url, method=method, headers=headers, body=json.loads(body))
        return FakeResponse(200, json.dumps({
            "id": "msg_1", "type": "message", "role": "assistant", "model": "claude-opus-5-5",
            "content": [{"type": "text", "text": "{\"ok\": true}"}],
            "stop_reason": "end_turn", "stop_sequence": None,
            "usage": {"input_tokens": 1000, "output_tokens": 100},
        }).encode())

    async def go():
        client = anthropic.AsyncAnthropic(api_key="sk-test", http_client=httpx2.AsyncClient(transport=FetchTransport(fake_fetch)))
        return await client.beta.messages.create(
            model="claude-opus-5-5", max_tokens=100, system="s",
            messages=[{"role": "user", "content": "hi"}],
            output_config={"effort": "low"}, betas=["server-side-fallback-2026-07-01"], fallbacks="default",
        )

    message = asyncio.run(go())
    assert message.content[0].text == '{"ok": true}'
    assert sent["url"].startswith("https://api.anthropic.com/v1/messages")
    assert sent["body"]["fallbacks"] == "default"
    assert "server-side-fallback-2026-07-01" in sent["headers"]["anthropic-beta"]


def test_claude_model_prices_and_refusals():
    from policy_assistant.models import ClaudeModel

    async def fake_fetch(url, method, headers, body=None):
        return FakeResponse(200, json.dumps({
            "id": "msg_1", "type": "message", "role": "assistant", "model": "claude-opus-5-5",
            "content": [], "stop_reason": "refusal", "stop_sequence": None,
            "usage": {"input_tokens": 1000, "output_tokens": 100},
        }).encode())

    reply = asyncio.run(ClaudeModel("sk-test", fetch=fake_fetch).complete("s", "u", 100, {"type": "object"}))
    assert reply.refused
    assert reply.micro_usd == 1000 * 4 + 100 * 20  # $0.006
