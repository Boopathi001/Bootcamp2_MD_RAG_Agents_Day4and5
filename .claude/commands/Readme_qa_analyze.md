# /qa_analyze: story readiness check

Command file: `.claude/commands/qa_analyze.md`

## What it does
Checks whether **one** user story is ready for test design. It acts as a QA
analyst: it reviews each acceptance criterion and reports what is vague,
untestable, incomplete or missing, so the product owner can fix the story
before anyone writes test cases.

It does **not** create stories, epics or test cases, and it does not change the
PRD or the story.

## How to run
```
/qa_analyze docs/stories/FR-2.4-paging.md
```
If you leave out the path, it asks: "Which story file should I check?"

## Before you start
- The story is a `.md` file under `docs/stories/`, with an "Acceptance
  criteria" section and a "PRD section" line.
- The PRD is at `docs/demoblaze-prd.md`. The command reads the matching
  section only to understand the story, never to add rules to it.

## What it checks
For every acceptance criterion:

| Check | Question |
|---|---|
| Clear | Does it have one meaning, with no vague words (fast, easy, appropriate)? |
| Testable | Can a tester say pass or fail? |
| Complete | Are limits, exact message text and the user stated? |
| Missing | Does a tester need anything the story never mentions? |
| Test focus | Positive, negative or boundary? |

It also lists test data the story needs but doesn't give.

## What you get
- **Verdict:** Ready, Needs clarification or Blocked
- **Findings:** a table, with a quote from the story for every finding
- **Missing test data**
- **Open questions** for the product owner
- **Summary:** "X criteria checked, Y unclear."

## What it may change
- Reads only files under `docs/`.
- Writes only `docs/analysis/<story-name>.md`, and only after you answer yes
  to "Save this analysis to docs/analysis/<story-name>.md?"
- Never overwrites an existing analysis and never runs commands.

## Where it fits
1. Write or update the story from the PRD (`docs/stories/`).
2. **`/qa_analyze`**: check the story is ready (`docs/analysis/`).
3. Product owner answers the open questions and the story is updated.
4. `/qa_generate_test`: write test cases (`docs/testcases/`).
5. `/qa_test_case_review`: review the test cases.
