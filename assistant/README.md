# Policy Explained question assistant

A Python Cloudflare Worker that answers readers' questions about bills and
how the U.S. government works. It gives facts with sources only: every
sentence of an answer must cite a numbered source, and code checks that
before anything is shown. It never gives opinions, predictions or voting
advice.

## How a question is answered

1. **Guard** (`guard.py`): obvious requests for opinions or voting advice are
   declined right away, with no AI call.
2. **Plan** (`prompts.py`): a short model call reads the question, in any of
   the site's 19 languages, and returns English search words and any bill
   numbers, or says the question asks for an opinion.
3. **Find sources** (`retrieval.py`): bills from the site's own database (the
   bill being viewed, bills named by number, or a word search), plus checked
   civics facts from `civics.py`, each linked to an official page. When the
   question is about a topic with an Issues page (`issues.py`), it uses that
   guide's bills, its studies with who paid for and checked each, and each side's
   credited arguments, all read from the site's `public/data/issues.json`.
4. **Answer** (`prompts.py`): the model writes 3 to 6 sentences in the
   reader's language, using only those sources, with [1], [2] markers.
5. **Check** (`answer.py`): citations that don't match a source are removed,
   and an answer with no valid citation is never shown.
   `parse_answer` in `prompts.py` also reads a reply whose answer has bare
   quotation marks in it, which the Workers AI model writes around translated
   names in some languages. A reply that was cut off is never shown.
   A new cost or wait is never shown alone: the model is asked to give today's
   figure beside it, and when it doesn't, `missing_today` in `issues.py` adds
   the figure under the answer, word for word from the guide ("beside" in
   `issues.json` says which figure goes with which claims).
6. **Link the guide**: an answer on an Issues topic links its page, plus one
   study when the answer didn't cite any. A declined opinion question gets the
   link too.

The website shows its own translated message for anything that isn't a
sourced answer (declined, not found, resting, slow down).

## Models and limits

- **Workers AI** (default, free): the assistant may use 4,000 of the
  account's 10,000 free daily units; translations use up to 6,000. A question
  on an Issues topic uses about 40 to 50 units, so that's roughly 80 to 100 of
  them a day, and a very long answer can use up to about 80. When the share is
  used up, the box says it's resting until the reset at midnight UTC (4 PM
  Pacific in winter).
- **Claude** (optional): add two secrets to this Worker in Cloudflare and it
  switches over with no code change:
  - `ANTHROPIC_API_KEY`: a Claude API key
  - `ASSISTANT_DAILY_USD`: the most to spend a day, like `1`

  It uses Claude Opus 5.5 at low effort (`ASSISTANT_CLAUDE_MODEL` and
  `ASSISTANT_CLAUDE_EFFORT` can change that), with the API's server-side
  fallbacks on, so a safety refusal is retried on another model. It stops
  for the day before passing the cap and goes back to Workers AI. If Claude
  has an outage, the question is answered with Workers AI instead.
- **Spam**: the main site's Worker allows 6 questions a minute per visitor,
  using Cloudflare's free Rate Limiting. After that, a short pause; there is
  no daily cap per person.
- **Database reads**: word searches stop for the day after 1 million rows
  read, so the free 5 million a day stays safe.

Today's numbers are on the owner page at `/usage`.

## Setting it up in Cloudflare (once)

1. Workers & Pages → Create → Import a repository → `PolicyExplained`.
2. Project name: `policyexplained-assistant`.
3. Root directory: `assistant`. Build command: leave empty. Deploy command:
   `uv run pywrangler deploy --config wrangler.jsonc`. The `--config` part
   matters: without it, wrangler finds the main site's `wrangler.json` one
   folder up and tries to deploy that instead.
4. Save and deploy. It has no public address; only the main site can call it.
5. The main site's `wrangler.json` has a service binding named `ASSISTANT`
   pointing at `policyexplained-assistant`, so once this Worker exists the chat
   button appears on every page. This Worker has one back, named `SITE`, to
   fetch the official summary of a bill nobody has opened yet (the main site
   saves it in `bill_explainers` for next time).

To try the chat box design before that, open any page with
`?assistant=preview`.

## Known gaps

- Official summaries: the assistant uses each bill's Congressional Research
  Service summary, saved when someone opens the bill or fetched for the
  first few bills a question finds. New bills often have none for weeks, and
  the assistant says so.
- Outside the Issues topics, both sides come only from committee reports with
  minority or dissenting views, so most bills have none, and the assistant
  says the official sources here don't lay out arguments.
- Planned: a short, hand-picked list of trusted, nonpartisan sources the
  assistant could quote for questions bill data alone can't answer.

## Developing

```
uv sync
uv run pytest            # tests run on regular Python with a stand-in database
uv run pywrangler dev --config wrangler.jsonc   # runs the Worker locally (needs Cloudflare login)
```
