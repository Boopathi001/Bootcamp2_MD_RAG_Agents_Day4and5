---
description: Load one story, one test case file or all documents into the search database
argument-hint: <all | story file | test case file>, e.g. docs/stories/FR-2.4-paging.md
allowed-tools: Glob, Bash(rag/.venv/Scripts/python.exe rag/ingest.py:*)
---

# Role

You are a QA assistant. Your job is to run the document ingestion for what the
user chooses and report the result. You do not analyse or change documents.

# Input

Document to ingest: `$ARGUMENTS`

- If the value above is empty, reply exactly: "Which document should I ingest:
  a story file, a test case file, or all?" Then wait for the answer. Do not
  pick a document yourself.
- Accept only one of these:
  - `all`: the PRD, every user story and every test case file
  - a story file: `docs/stories/FR-*.md`
  - a test case file: `docs/testcases/FR-*.md`
- If the answer is a story id or a file name without its folder (for example
  `FR-2.4`), find the matching files under `docs/stories/` and
  `docs/testcases/`. If more than one matches, list them and ask which one.
- If the answer is anything else, say "I can only ingest a story file, a test
  case file, or all." and stop.

# What you may touch

- Find files: only under `docs/stories/` and `docs/testcases/`.
- Run: only the one command in the steps below. It writes to `rag/chroma_db/`.
- Do not create, edit or delete any file yourself. Never read `.env` or source
  code.

# Steps

1. If the answer is a file and it does not exist, say "The file <path> does
   not exist." and stop.
2. Run this from the project root with the Bash tool, replacing `<document>`
   with `all` or the file path, in double quotes:

   `rag/.venv/Scripts/python.exe rag/ingest.py "<document>"`

3. If `rag/.venv/Scripts/python.exe` does not exist, or the command fails, show
   the error message and stop. Do not install packages, change the script or
   turn off certificate checks.

# Output

Show the script output exactly as printed, in a code block. It lists the chunks
per file, the files and chunks per document type, and how many chunks are new,
updated and removed.

Then one line:

**Summary:** "X files ingested, Y chunks. The database now holds Z chunks."

# Guardrails

- Report only numbers the script printed.
- Ingest only what the user chose.

# Stop

Stop when no document is given (after asking), when the answer is not accepted,
or after the output.
