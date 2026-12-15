"""Lets the Anthropic Python SDK send its requests with Cloudflare's fetch().

Python Workers have no raw network sockets, so the SDK's usual HTTP
transport can't run there. The SDK accepts any httpx2 client, so this
transport hands each request to the Workers fetch() function instead.
"""

from typing import Any, Awaitable, Callable

import httpx2

Fetch = Callable[..., Awaitable[Any]]


class FetchTransport(httpx2.AsyncBaseTransport):
    def __init__(self, fetch: Fetch | None = None):
        self._fetch = fetch

    async def handle_async_request(self, request: httpx2.Request) -> httpx2.Response:
        fetch = self._fetch
        if fetch is None:
            from workers import fetch  # only exists on Cloudflare

        body = await request.aread()
        headers = {k: v for k, v in request.headers.items() if k.lower() not in ("host", "content-length")}
        options: dict[str, Any] = {"method": request.method, "headers": headers}
        if body:
            # Claude API requests are JSON, so the body is always text.
            options["body"] = body.decode("utf-8")
        response = await fetch(str(request.url), **options)
        content = await response.bytes()
        return httpx2.Response(
            response.status,
            headers=list(response.headers.items()),
            content=content,
            request=request,
        )
