# /qa_generate_test: write test cases for a story

Command file: `.claude/commands/qa_generate_test.md`

## What it does
Writes functional test cases for **one** user story, using only its
acceptance criteria. It acts as a QA test designer and names the technique
used on each case: positive, negative, equivalence partitioning or boundary
values.

## How to run
```
/qa_generate_test docs/stories/FR-2.4-paging.md
```
If you leave out the path, it asks: "Which story file should I write tests
for?"

## Before you start
- The story is a `.md` file under `docs/stories/` with acceptance criteria.
- Run `/qa_analyze` on it first and resolve the open questions. The command
  runs its own readiness check and **stops without writing any test cases** if
  a criterion is vague, a message has no exact text, or a limit has no value.

## How it works
1. Reads the story and shows its id, title and acceptance criteria. Asks "Is
   this the right story?"
2. Runs the readiness check. If there are gaps, lists them and stops.
3. Designs the test cases. Boundary values (min-1 to max+1) are used only where
   the story states a limit.
4. Shows the test cases and asks you to review them.
5. Asks "Save these N test cases to docs/testcases/<story-name>.md?"

## What you get
- **Coverage:** which test cases cover each acceptance criterion
- **Test cases:** a table with ID, Title, Technique, Priority,
  Preconditions, Steps, Test data and Expected result
- **Summary:** "N test cases: x positive, y negative, z boundary."

## Rules it follows
- Only functional test cases, and only for this story.
- Never invents an expected result or message text. Anything the story
  doesn't say is reported as a gap.
- Each test case checks one thing and runs on its own.
- No real passwords or personal data. Placeholders such as `test_user_01` are
  used instead.

## What it may change
- Reads only files under `docs/`.
- Writes only `docs/testcases/<story-name>.md`, and only after you answer
  yes.
- If that file already exists, adds new cases at the end with the next free
  ids. It never overwrites, changes or renumbers existing cases.
- Never edits the story and never runs commands.

## Where it fits
1. Write or update the story (`docs/stories/`).
2. `/qa_analyze`: check the story is ready (`docs/analysis/`).
3. **`/qa_generate_test`**: write test cases (`docs/testcases/`).
4. `/qa_test_case_review`: review the test cases.
