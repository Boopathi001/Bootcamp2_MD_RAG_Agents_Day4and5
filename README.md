# Demoblaze UI tests

UI automation for the Demoblaze store (PRODUCT STORE) using Playwright,
TypeScript and Cucumber (BDD). The project rules are in [CLAUDE.md](CLAUDE.md).

## Prerequisites
- Node.js 22, 24 or 26+ (required by Cucumber 13)
- npm

## Install
```bash
npm install
npx playwright install chromium
```
For another browser, also run `npx playwright install firefox` or `webkit`.

## Set up .env
Copy `.env.example` to `.env`. `.env` is never committed.

| Variable | Meaning | Example |
|---|---|---|
| `BASE_URL` | Store address (required) | `https://www.demoblaze.com` |
| `BROWSER` | `chromium`, `firefox` or `webkit` | `chromium` |
| `HEADLESS` | `false` shows the browser | `true` |
| `TIMEOUT` | Wait limit in milliseconds | `30000` |
| `VIEWPORT_WIDTH`, `VIEWPORT_HEIGHT` | Window size | `1280`, `900` |
| `RETRY_COUNT` | Retries for a failed scenario | `0` |

## Run
| Command | Runs |
|---|---|
| `npm test` | Everything except `@wip` |
| `npm run test:smoke` | `@smoke` scenarios |
| `npm run test:regression` | `@regression` scenarios |
| `npm run test:negative` | `@negative` scenarios (all are `@wip` for now, so none run) |
| `npx cucumber-js --tags "@TC-007"` | One test case |
| `npx cucumber-js --tags "@wip"` | Known defects; these are expected to fail |
| `npm run typecheck` | TypeScript check |

Reports are written to `reports/`: `cucumber-report.html`,
`cucumber-report.json` and `screenshots/` for failures.

## Known defects
These scenarios expect what the PRD and reviewed test cases say. The live site
behaves differently, so they are tagged `@wip`.

| Test | Expected | Source |
|---|---|---|
| `@TC-010` | No Previous button on page 1 | FR-2.5 TC-2 |
| `@TC-011` | Previous returns to the same 9 products as page 1 | FR-2.4 TC-7 |
| `@TC-012` | No paging buttons for a one-page category | FR-2.5 TC-5 |

Each scenario in the feature files names the test case it came from
(`docs/testcases/`).

## Document search (RAG)
`rag/ingest.py` loads the PRD, user stories and test cases from `docs/` into a
local ChromaDB collection (`demoblaze_docs` in `rag/chroma_db/`, not
committed). It needs Python 3.12. The first run downloads the embedding model
(about 80 MB). Re-run it after `docs/` changes; it does not create duplicates.

```powershell
python -m venv rag\.venv                                   # once
rag\.venv\Scripts\python -m pip install -r rag\requirements.txt
rag\.venv\Scripts\python rag\ingest.py
```
On macOS or Linux use `rag/.venv/bin/python`.

To ingest one story or test case file, add its path:
`rag\.venv\Scripts\python rag\ingest.py docs/stories/FR-2.4-paging.md`
(`all`, or no argument, ingests everything). In Claude Code, `/qa_ingest` asks
which document to ingest and runs this for you (Windows venv path).

To search what was ingested:
`rag\.venv\Scripts\python rag\ask.py "What alert is shown for a wrong password?"`
It prints the 5 closest chunks with their source, ids and distance (smaller is
closer). It only searches: no LLM and no API key.
In Claude Code, `/qa_ask <question>` runs the same search and answers from those
chunks only, with the source of each answer, or replies "Not in RAG".

## Folder structure
```
features/        .feature files, one per module
src/steps/       step definitions
src/pages/       page objects (BasePage and one per page)
src/locators/    selectors only
src/support/     world, scenario context, hooks, config, assertions
src/utils/       test data reader, locator reader
testdata/        test data, one JSON file per module, keyed by scenario title
rag/             loads docs/ into ChromaDB and searches it (Python)
reports/         generated, not committed
```

## Add a new feature
1. `features/<module>.feature`: scenarios in business language, each with a
   unique `@TC-xxx` tag plus `@smoke` or `@regression`.
2. `src/locators/<page>.locators.ts`: the selectors, then register them in
   `src/utils/locatorReader.ts`.
3. `src/pages/<Page>Page.ts`: actions and getters; create it in the Before hook
   and add it to `CustomWorld`.
4. `src/steps/<module>.steps.ts`: reuse existing steps first.
5. `testdata/<module>.json`: data keyed by the exact scenario title.
