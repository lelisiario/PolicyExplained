"""Policy Explained's question assistant, a Python Worker.

The main site's Worker forwards questions here over a service binding
(POST /ask), after its own per-visitor rate limit. This Worker is not on
the public internet (workers_dev is off and it has no route).
"""

import json

from workers import Response, WorkerEntrypoint

from policy_assistant.agent import ask

JSON_HEADERS = {"content-type": "application/json; charset=utf-8"}


def _json(data: dict, status: int = 200) -> Response:
    return Response(json.dumps(data, ensure_ascii=False), status=status, headers=JSON_HEADERS)


class Default(WorkerEntrypoint):
    async def fetch(self, request):
        path = "/" + request.url.split("://", 1)[-1].split("/", 1)[-1].split("?", 1)[0]
        if request.method == "GET" and path == "/health":
            return _json({"ok": True})
        if request.method != "POST" or path != "/ask":
            return _json({"kind": "error"}, 404)
        try:
            payload = json.loads(await request.text())
        except ValueError:
            return _json({"kind": "error"}, 400)
        if not isinstance(payload, dict):
            return _json({"kind": "error"}, 400)
        try:
            return _json(await ask(self.env, payload))
        except Exception as error:  # never show a stack trace to readers
            print(f"assistant error: {error!r}")
            return _json({"kind": "error"}, 500)
