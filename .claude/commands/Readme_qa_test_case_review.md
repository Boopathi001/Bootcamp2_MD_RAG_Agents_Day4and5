# /qa_test_case_review: review a story's test cases

Command file: `.claude/commands/qa_test_case_review.md`

## What it does
Reviews the test cases of **one** story against that story. It acts as a QA
reviewer who is not the author, reports defects by severity and, with your
permission, fixes the ones you agree to.

For an independent review, run it in a new Claude Code session, not the
session that wrote the test cases.

## How to run
```
/qa_test_case_review docs/stories/FR-2.4-paging.md docs/testcases/FR-2.4-paging.md
```
Give the story file first and the test case file second. If either is
missing, it asks for it.

## Before you start
- Test cases exist in `docs/testcases/`, usually written by
  `/qa_generate_test`.

## What it checks

| Area | What it looks for |
|---|---|
| Coverage | Every acceptance criterion has at least one test case; nothing is out of scope. |
| Quality | Each case is atomic, independent and repeatable; steps are numbered, one action each. |
| Expected results | Concrete and observable, with exact message text; flags "works", "displays correctly", "as expected". |
| Test data | Exact values, inside the story's limits, no real passwords. |
| Design | Positive and negative cases, correct boundaries, no duplicates, varied priorities. |

## Severity

| Severity | Meaning |
|---|---|
| Critical | An acceptance criterion with no test case, or a wrong expected result. |
| Major | A case that is not atomic or not independent, a vague result, or a wrong boundary. |
| Minor | Wording or formatting. |
| Suggestion | An optional improvement. |

Something missing from the story itself is reported as a **story gap**, not a
test case defect, and isn't counted.

## What you get
- **Verdict:** Approved, Approved with changes or Rejected, with a reason
- **Findings:** a table naming the test case, area and severity, with a
  quote of the wrong text
- **Coverage check:** every acceptance criterion with its test cases, or
  NOT COVERED
- **What is good:** 2 or 3 points
- **Summary:** "Critical x, Major y, Minor z."

## What it may change
- Reads only files under `docs/`.
- Changes only the test case file being reviewed, and only after you answer
  yes to "Can I update the test cases in <file>?"
- Fixes only the findings you agree to, keeps every id and the order, and
  shows the old and new text for each change.
- Never creates, deletes or renumbers test cases. Missing coverage is sent
  back to `/qa_generate_test`.
- Never edits the story and never runs commands.

## Where it fits
1. Write or update the story (`docs/stories/`).
2. `/qa_analyze`: check the story is ready (`docs/analysis/`).
3. `/qa_generate_test`: write test cases (`docs/testcases/`).
4. **`/qa_test_case_review`**: review and fix the test cases.
