# Test cases: FR-1.5 Show store details in the footer

Story file: [docs/stories/FR-1.5-footer-store-details.md](../stories/FR-1.5-footer-store-details.md)
Analysis: [docs/analysis/FR-1.5-footer-store-details.md](../analysis/FR-1.5-footer-store-details.md)
Written: 24 December 2026

**Coverage:** AC1 -> TC-1, TC-2, TC-3 | AC2 -> TC-4 | AC3 -> TC-5 | AC4 -> TC-6 | AC5 -> TC-7 | AC6 -> TC-8

**Test cases:**

| ID | Title | Technique | Priority | Preconditions | Steps | Test data | Expected result |
|---|---|---|---|---|---|---|---|
| TC-1 | Footer is shown on the home page | Positive | High | Store is open in a supported browser. | 1. Open the home page.<br>2. Scroll to the bottom of the page. | Page: home page | The footer is shown. |
| TC-2 | Footer is shown on a product page | Equivalence partitioning | Low | Store is open in a supported browser. | 1. Open the product page for "MacBook Pro".<br>2. Scroll to the bottom of the page. | Page: product page, MacBook Pro | The footer is shown. |
| TC-3 | Footer is shown on the cart page | Equivalence partitioning | Low | Store is open in a supported browser. | 1. Open the cart page.<br>2. Scroll to the bottom of the page. | Page: cart page | The footer is shown. |
| TC-4 | Footer shows an "About Us" statement | Positive | High | Store is open on the home page. | 1. Scroll to the footer.<br>2. Find the "About Us" section. | Heading: About Us | The footer shows a section headed "About Us" that contains a statement (text). The wording of the statement is not checked. |
| TC-5 | Footer shows the store address | Positive | High | Store is open on the home page. | 1. Scroll to the footer.<br>2. Find the "Get in Touch" section. | Address: 2390 El Camino Real | The "Get in Touch" section shows "Address: 2390 El Camino Real". |
| TC-6 | Footer shows the store phone number | Positive | High | Store is open on the home page. | 1. Scroll to the footer.<br>2. Find the "Get in Touch" section. | Phone: +440 123456 | The "Get in Touch" section shows "Phone: +440 123456". |
| TC-7 | Footer shows the store email address | Positive | High | Store is open on the home page. | 1. Scroll to the footer.<br>2. Find the "Get in Touch" section. | Email: demo@blazemeter.com | The "Get in Touch" section shows "Email: demo@blazemeter.com". |
| TC-8 | Footer ends with the copyright line | Positive | High | Store is open on the home page. | 1. Scroll to the footer.<br>2. Read the last line of the footer. | Text: Copyright © Product Store | The last line of the footer is "Copyright © Product Store". |

**Summary:** "8 test cases: 8 positive, 0 negative, 0 boundary."

Notes:
- TC-4 checks only that an "About Us" statement is present. The story gives no statement text, so its wording can't be checked (analysis finding 3).
- "Every page" is tested with the three pages in the story's Test data. Other pages are not covered until the story lists them (analysis findings 1 and 2).
- TC-5 to TC-8 check the footer content on the home page only.

---

## Review (24 December 2026)

Reviewed against: [docs/stories/FR-1.5-footer-store-details.md](../stories/FR-1.5-footer-store-details.md)

**Verdict:** Approved with changes: every criterion is covered with exact values from the story, but TC-4's expected result was vague.

**Findings:**

| # | Test case | Area | Severity | Issue | Suggested fix |
|---|---|---|---|---|---|
| 1 | TC-4 | Expected results | Major | "The footer shows an "About Us" statement.": "statement" isn't observable as written, so a tester can't tell what passes. | Check for a section headed "About Us" that contains text, and say the wording isn't checked. (Fixed) |
| 2 | TC-1, TC-2, TC-3 | Expected results | Suggestion | "The footer is shown.": doesn't say what identifies the footer. | Consider naming a part of the footer that identifies it. |
| 3 | TC-5 to TC-8 | Coverage | Suggestion | "Store is open on the home page.": the footer content is checked only on the home page, while AC1 says the footer is on every page. | Consider adding content checks on the product and cart pages with /qa_generate_test. |
| 4 | TC-4 | Story gap | Story gap | AC2 "an "About Us" statement": the story gives no statement text, so the wording can't be checked. | Product owner to supply the text. |
| 5 | TC-1 to TC-3 | Story gap | Story gap | AC1 "every page of the store": the story doesn't list the pages, so the set covers only the three pages in its Test data. | Product owner to list the pages in scope. |
| 6 | All | Story gap | Story gap | The story gives only positive rules, so the set has no negative cases. | Product owner to state any negative behaviour. |

**Coverage check:** AC1 -> TC-1, TC-2, TC-3 | AC2 -> TC-4 | AC3 -> TC-5 | AC4 -> TC-6 | AC5 -> TC-7 | AC6 -> TC-8

**What is good:**
- Address, phone, email and copyright are each checked in their own case, with the exact text from the story.
- Footer presence is checked on all three pages in the story's Test data.
- Priorities separate the main checks (High) from extra pages (Low).

**Summary:** "Critical 0, Major 1, Minor 0."

**Changes applied:**
- TC-4: "The footer shows an "About Us" statement." -> "The footer shows a section headed "About Us" that contains a statement (text). The wording of the statement is not checked."
