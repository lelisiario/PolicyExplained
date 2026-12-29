"""The two models the assistant can use, behind one small interface.

- Workers AI (the default): free up to Cloudflare's daily allowance.
- Claude: used only when the owner adds an ANTHROPIC_API_KEY secret and a
  daily dollar cap in ASSISTANT_DAILY_USD. No code change is needed to
  switch; removing either one switches back.

Each call returns the reply text and what it cost, so budget.py can keep
count.
"""

import math
from dataclasses import dataclass
from typing import Any

from .budget import neurons_for
from .cf import to_py

try:  # imported up front so Cloudflare's startup snapshot includes it
    import anthropic
    import httpx2

    from .fetch_transport import FetchTransport
except ImportError:  # pragma: no cover - lets the rest run if the package is missing
    anthropic = None

WORKERS_AI_MODEL = "@cf/google/gemma-4-26b-a4b-it"

DEFAULT_CLAUDE_MODEL = "claude-opus-5-5"
DEFAULT_CLAUDE_EFFORT = "low"
FALLBACK_BETA = "server-side-fallback-2026-07-01"

# Dollars per million tokens (input, output). An unknown model is priced
# high, so the daily cap is never underestimated.
CLAUDE_PRICES = {
    "claude-opus-5-5": (4.0, 20.0),
    "claude-sonnet-5-5": (2.0, 10.0),
    "claude-haiku-5-5": (0.10, 0.50),
}
UNKNOWN_MODEL_PRICE = (10.0, 50.0)


class ModelUnavailable(Exception):
    """The model can't answer right now (allowance used up, outage, bad key)."""


@dataclass
class Reply:
    text: str
    neurons: int = 0
    micro_usd: int = 0
    refused: bool = False
    cut_off: bool = False  # stopped at the length limit


class WorkersAIModel:
    name = "workers-ai"

    def __init__(self, ai: Any):
        self.ai = ai

    async def complete(self, system: str, user: str, max_tokens: int, schema: dict | None = None) -> Reply:
        try:
            result = to_py(
                await self.ai.run(
                    WORKERS_AI_MODEL,
                    {
                        "messages": [
                            {"role": "system", "content": system},
                            {"role": "user", "content": user},
                        ],
                        "temperature": 0.1,
                        "max_completion_tokens": max_tokens,
                        "chat_template_kwargs": {"enable_thinking": False},
                    },
                )
            )
        except Exception as error:  # 3036 means today's free allowance is used up
            raise ModelUnavailable(str(error)) from error
        result = result or {}
        text = ""
        cut_off = False
        choices = result.get("choices") or []
        if choices:
            choice = choices[0] or {}
            text = (choice.get("message") or {}).get("content") or ""
            cut_off = choice.get("finish_reason") == "length"
        text = text or result.get("response") or ""
        if not isinstance(text, str):
            text = str(text)
        usage = result.get("usage") or {}
        input_tokens = int(usage.get("prompt_tokens") or 0) or math.ceil(len(system + user) / 3)
        output_tokens = int(usage.get("completion_tokens") or 0) or math.ceil(len(text) / 3)
        return Reply(text=text, neurons=neurons_for(input_tokens, output_tokens), cut_off=cut_off)


class ClaudeModel:
    name = "claude"

    def __init__(self, api_key: str, model: str = DEFAULT_CLAUDE_MODEL, effort: str = DEFAULT_CLAUDE_EFFORT, fetch=None):
        if anthropic is None:
            raise ModelUnavailable("anthropic package is not installed")
        self.model = model
        self.effort = effort
        self.client = anthropic.AsyncAnthropic(
            api_key=api_key,
            http_client=httpx2.AsyncClient(transport=FetchTransport(fetch)),
            max_retries=1,
            timeout=25.0,
        )

    async def complete(self, system: str, user: str, max_tokens: int, schema: dict | None = None) -> Reply:
        output_config: dict[str, Any] = {"effort": self.effort}
        if schema:
            output_config["format"] = {"type": "json_schema", "schema": schema}
        try:
            # fallbacks="default": if Claude declines for a safety reason,
            # the API retries on a fallback model instead of failing.
            message = await self.client.beta.messages.create(
                model=self.model,
                max_tokens=max_tokens,
                system=system,
                messages=[{"role": "user", "content": user}],
                output_config=output_config,
                betas=[FALLBACK_BETA],
                fallbacks="default",
            )
        except anthropic.APIError as error:
            raise ModelUnavailable(str(error)) from error
        price_in, price_out = CLAUDE_PRICES.get(self.model, UNKNOWN_MODEL_PRICE)
        usage = message.usage
        input_tokens = (usage.input_tokens or 0) + (getattr(usage, "cache_creation_input_tokens", 0) or 0) + (
            getattr(usage, "cache_read_input_tokens", 0) or 0
        )
        micro_usd = math.ceil(input_tokens * price_in + (usage.output_tokens or 0) * price_out)
        if message.stop_reason == "refusal":
            return Reply(text="", micro_usd=micro_usd, refused=True)
        text = "".join(block.text for block in message.content if getattr(block, "type", "") == "text")
        return Reply(text=text, micro_usd=micro_usd)
