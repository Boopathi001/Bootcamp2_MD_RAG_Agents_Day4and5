"""Find the ingested chunks that best match a question. Search only: no LLM, no API key.

Usage: ask.py "<question>"
"""

import sys

import chromadb
from chromadb.config import Settings
from chromadb.errors import NotFoundError

from ingest import COLLECTION_NAME, DB_DIR

RESULT_COUNT = 5
NOT_INGESTED = "Nothing has been ingested yet. Run rag/ingest.py first."


def open_collection():
    """Return the ingested collection, without creating anything when it is missing."""
    if not DB_DIR.is_dir():
        sys.exit(NOT_INGESTED)
    client = chromadb.PersistentClient(path=str(DB_DIR), settings=Settings(anonymized_telemetry=False))
    try:
        return client.get_collection(COLLECTION_NAME)
    except NotFoundError:
        sys.exit(NOT_INGESTED)


def describe(metadata):
    """Name the document and, where it has them, the story and test case ids."""
    labels = [("story", "story_id"), ("PRD story", "us_id"), ("test case", "tc_id")]
    parts = [metadata["source"]]
    parts.extend(f"{label} {metadata[key]}" for label, key in labels if key in metadata)
    return " | ".join(parts)


def main():
    question = " ".join(sys.argv[1:]).strip()
    if not question:
        sys.exit('Give a question, for example: ask.py "How many products are on a page?"')

    results = open_collection().query(query_texts=[question], n_results=RESULT_COUNT)
    if not results["ids"][0]:
        sys.exit(NOT_INGESTED)

    # The documents contain characters that a Windows console encoding may lack.
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

    print(f"Question: {question}")
    print("Distance: 0 is the closest match; a larger number is less similar.")
    matches = zip(results["documents"][0], results["metadatas"][0], results["distances"][0])
    for rank, (document, metadata, distance) in enumerate(matches, start=1):
        print(f"\n{rank}. {describe(metadata)}")
        print(f"   distance: {distance:.4f}")
        for line in document.splitlines():
            print(f"   > {line}")


if __name__ == "__main__":
    main()
