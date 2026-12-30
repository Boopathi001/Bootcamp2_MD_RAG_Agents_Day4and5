"""Ingest the PRD, user stories and test cases from docs/ into ChromaDB.

Usage: ingest.py [all | docs/stories/<file>.md | docs/testcases/<file>.md]
With no argument, everything is ingested.

Safe to re-run: chunk ids are built from the file path and position, chunks are
upserted, and ids that no longer exist are deleted. When one file is ingested,
only that file's old chunks can be deleted.
"""

import re
import sys
from collections import Counter
from pathlib import Path

import chromadb
import truststore
from chromadb.config import Settings

# Verify HTTPS with the operating system's certificates, so the one-time model
# download also works behind a proxy or antivirus that inspects HTTPS.
truststore.inject_into_ssl()

RAG_DIR = Path(__file__).resolve().parent
ROOT_DIR = RAG_DIR.parent
DOCS_DIR = ROOT_DIR / "docs"
DB_DIR = RAG_DIR / "chroma_db"
COLLECTION_NAME = "demoblaze_docs"

# The only files that are ever read, as (document type, pattern inside docs/).
SOURCES = (
    ("prd", "demoblaze-prd.md"),
    ("story", "stories/FR-*.md"),
    ("testcase", "testcases/FR-*.md"),
)

# The default embedding model ignores text past 256 tokens, so chunks stay short.
MAX_CHARS = 500


def find_files():
    """Return (document type, path) for every source file, refusing paths outside docs/."""
    files = []
    for doc_type, pattern in SOURCES:
        matches = sorted(DOCS_DIR.glob(pattern))
        if not matches:
            sys.exit(f"No {doc_type} files match docs/{pattern}")
        for path in matches:
            if not path.resolve().is_relative_to(DOCS_DIR):
                sys.exit(f"Refusing to read a file that resolves outside docs/: {path}")
            files.append((doc_type, path))
    return files


def select_files(target):
    """Return every source file for "all", or the one story or test case file named."""
    files = find_files()
    if target == "all":
        return files
    wanted = (ROOT_DIR / target).resolve()
    for doc_type, path in files:
        if doc_type != "prd" and path.resolve() == wanted:
            return [(doc_type, path)]
    sys.exit(f"Cannot ingest '{target}': give 'all' or an existing docs/stories/FR-*.md "
             "or docs/testcases/FR-*.md file.")


def split_long(body):
    """Split text on line breaks into parts of at most MAX_CHARS; repeat table headers."""
    lines = []
    for line in body.strip().splitlines():
        while len(line) > MAX_CHARS:
            cut = line.rfind(" ", 0, MAX_CHARS)
            cut = cut if cut > 0 else MAX_CHARS
            lines.append(line[:cut])
            line = line[cut:].lstrip()
        lines.append(line)

    parts, current, table_header = [], [], []
    for index, line in enumerate(lines):
        is_row = line.lstrip().startswith("|")
        if not is_row:
            table_header = []
        elif index + 1 < len(lines) and re.match(r"\s*\|[-:| ]+\|\s*$", lines[index + 1]):
            table_header = [line, lines[index + 1]]
        if current and len("\n".join([*current, line])) > MAX_CHARS:
            parts.append("\n".join(current).strip())
            current = list(table_header) if is_row and line not in table_header else []
        current.append(line)
    parts.append("\n".join(current).strip())
    return [part for part in parts if part]


def chunk_prd(text):
    """One chunk per section, and one per user story (US-xx) inside a section."""
    title, section, subsection, story, body = "", "", "", "", []
    chunks = []

    def flush():
        content = "\n".join(line for line in body if line.strip() != "---").strip()
        if content:
            heading = " > ".join(p for p in (title, section, subsection, story) if p)
            metadata = {"section": subsection or section or title}
            if story:
                metadata["us_id"] = story.split(":")[0]
            chunks.extend((heading, part, metadata) for part in split_long(content))
        body.clear()

    for line in text.splitlines():
        story_match = re.match(r"\*\*(US-\d+: .+?)\*\*", line)
        if line.startswith("# "):
            flush()
            title = line[2:].strip()
        elif line.startswith("## "):
            flush()
            section, subsection, story = line[3:].strip(), "", ""
        elif line.startswith("### "):
            flush()
            subsection, story = line[4:].strip(), ""
        elif story_match:
            flush()
            story = story_match.group(1)
            body.append(line)
        else:
            body.append(line)
    flush()
    return chunks


def chunk_story(text):
    """A story file is one chunk, or a few when it is long."""
    title, _, body = text.partition("\n")
    heading = title.lstrip("# ").strip()
    return [(heading, part, {"section": "story"}) for part in split_long(body)]


def split_row(line):
    """Split a markdown table row into cells."""
    return [cell.strip() for cell in re.split(r"(?<!\\)\|", line.strip().strip("|"))]


def chunk_testcases(text):
    """One chunk per test case row, plus the coverage, summary and notes."""
    # The review history quotes superseded wording, so it is not ingested.
    cases_text = re.split(r"^## Review", text, flags=re.MULTILINE)[0]
    title, _, body = cases_text.partition("\n")
    heading = title.lstrip("# ").strip()

    columns, chunks, other = [], [], []
    for line in body.splitlines():
        if line.startswith("| ID |"):
            columns = split_row(line)
        elif columns and re.match(r"\|\s*TC-\d+\s*\|", line):
            cells = split_row(line)
            if len(cells) != len(columns):
                sys.exit(f"{heading}: row {cells[0]} has {len(cells)} cells, expected {len(columns)}")
            row = dict(zip(columns, cells))
            content = "\n".join(f"{key}: {value.replace('<br>', ' ')}" for key, value in row.items())
            metadata = {"section": "test case", "tc_id": row["ID"], "priority": row.get("Priority", "")}
            chunks.extend((f"{heading} > {row['ID']}", part, metadata) for part in split_long(content))
        elif not line.startswith("|") and line.strip() != "---":
            other.append(line)

    if not chunks:
        sys.exit(f"{heading}: no test case rows found")
    overview = re.sub(r"\n{3,}", "\n\n", "\n".join(other))
    chunks.extend((heading, part, {"section": "overview"}) for part in split_long(overview))
    return chunks


CHUNKERS = {"prd": chunk_prd, "story": chunk_story, "testcase": chunk_testcases}


def build_chunks(files):
    """Return the ids, documents and metadata of every chunk."""
    ids, documents, metadatas = [], [], []
    for doc_type, path in files:
        source = path.relative_to(ROOT_DIR).as_posix()
        story_id = re.match(r"FR-\d+\.\d+", path.name)
        chunks = CHUNKERS[doc_type](path.read_text(encoding="utf-8"))
        for index, (heading, content, extra) in enumerate(chunks):
            ids.append(f"{source}#{index}")
            documents.append(f"{heading}\n{content}")
            metadata = {"source": source, "doc_type": doc_type, "chunk_index": index, **extra}
            if story_id:
                metadata["story_id"] = story_id.group(0)
            metadatas.append(metadata)
    return ids, documents, metadatas


def main():
    if len(sys.argv) > 2:
        sys.exit("Give one argument only: 'all', a story file or a test case file.")
    target = sys.argv[1] if len(sys.argv) == 2 else "all"
    files = select_files(target)
    ids, documents, metadatas = build_chunks(files)

    client = chromadb.PersistentClient(path=str(DB_DIR), settings=Settings(anonymized_telemetry=False))
    collection = client.get_or_create_collection(COLLECTION_NAME, metadata={"hnsw:space": "cosine"})

    # Limit the clean-up to the ingested file, so other documents are left alone.
    scope = None if target == "all" else {"source": metadatas[0]["source"]}
    existing = set(collection.get(where=scope, include=[])["ids"])
    collection.upsert(ids=ids, documents=documents, metadatas=metadatas)
    stale = sorted(existing - set(ids))
    if stale:
        collection.delete(ids=stale)

    file_types = Counter(doc_type for doc_type, _ in files)
    chunks_per_file = Counter(metadata["source"] for metadata in metadatas)
    chunks_per_type = Counter(metadata["doc_type"] for metadata in metadatas)

    print("Chunks per file:")
    for source, count in chunks_per_file.items():
        print(f"  {count:>3}  {source}")
    print("\nType        Files  Chunks")
    for doc_type, _ in SOURCES:
        print(f"{doc_type:<10}  {file_types[doc_type]:>5}  {chunks_per_type[doc_type]:>6}")
    print(f"{'total':<10}  {len(files):>5}  {len(ids):>6}")
    print(f"\nNew: {len(set(ids) - existing)}, updated: {len(set(ids) & existing)}, removed: {len(stale)}")
    print(f"Collection '{COLLECTION_NAME}' now holds {collection.count()} chunks.")


if __name__ == "__main__":
    main()
