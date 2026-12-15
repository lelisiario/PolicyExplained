"""Policy Explained's question assistant.

It answers questions about bills on the site and about how the U.S. government
works, using only facts from numbered sources it can link to, and it never
gives opinions, party views or voting advice.

How one question is answered (see agent.py):
1. plan      - a short model call works out what the question is about and
               which English words and bill numbers to look up.
2. retrieve  - bills come from the site's own database; civics facts come
               from a small list written from the Constitution and other
               official pages (civics.py).
3. answer    - a second model call writes the answer from those sources only,
               marking each fact with its source number, like [1].
4. check     - code, not the model, removes any source number that doesn't
               exist and refuses to show an answer that cites nothing.

The model is free Cloudflare Workers AI by default, or Claude when an
Anthropic API key and a daily spending cap are set (models.py).
"""
