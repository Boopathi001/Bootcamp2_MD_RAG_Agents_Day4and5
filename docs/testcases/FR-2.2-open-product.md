# Test cases: FR-2.2 Open a product from its card

Story file: [docs/stories/FR-2.2-open-product.md](../stories/FR-2.2-open-product.md)
Analysis: [docs/analysis/FR-2.2-open-product.md](../analysis/FR-2.2-open-product.md)
Written: 24 December 2026

**Coverage:** AC1 -> TC-1, TC-2, TC-3 | AC2 -> TC-4, TC-5, TC-6 | AC3 -> TC-7, TC-8 | AC4 -> TC-9

**Test cases:**

| ID | Title | Technique | Priority | Preconditions | Steps | Test data | Expected result |
|---|---|---|---|---|---|---|---|
| TC-1 | Selecting a phone's image opens its product page | Positive | High | Store is open on the home page. Phones is selected so the card is visible. | 1. Select the image on the "Nokia lumia 1520" card. | Product: Nokia lumia 1520 | The product page for "Nokia lumia 1520" opens. |
| TC-2 | Selecting a laptop's image opens its product page | Equivalence partitioning | Low | Store is open on the home page. Laptops is selected so the card is visible. | 1. Select the image on the "Sony vaio i7" card. | Product: Sony vaio i7 | The product page for "Sony vaio i7" opens. |
| TC-3 | Selecting a monitor's image opens its product page | Equivalence partitioning | Low | Store is open on the home page. Monitors is selected so the card is visible. | 1. Select the image on the "Apple monitor 24" card. | Product: Apple monitor 24 | The product page for "Apple monitor 24" opens. |
| TC-4 | Selecting a phone's name opens its product page | Positive | High | Store is open on the home page. Phones is selected so the card is visible. | 1. Select the name on the "Nokia lumia 1520" card. | Product: Nokia lumia 1520 | The product page for "Nokia lumia 1520" opens. |
| TC-5 | Selecting a laptop's name opens its product page | Equivalence partitioning | Low | Store is open on the home page. Laptops is selected so the card is visible. | 1. Select the name on the "Sony vaio i7" card. | Product: Sony vaio i7 | The product page for "Sony vaio i7" opens. |
| TC-6 | Selecting a monitor's name opens its product page | Equivalence partitioning | Low | Store is open on the home page. Monitors is selected so the card is visible. | 1. Select the name on the "Apple monitor 24" card. | Product: Apple monitor 24 | The product page for "Apple monitor 24" opens. |
| TC-7 | Product page shows the same name as the card | Positive | High | Store is open on the home page. Phones is selected. | 1. Note the name on the "Nokia lumia 1520" card.<br>2. Select the card's name.<br>3. Read the name on the product page. | Product: Nokia lumia 1520 | The product page shows the same name as the card: "Nokia lumia 1520". |
| TC-8 | Product page shows the same price as the card | Positive | High | Store is open on the home page. Phones is selected. | 1. Note the price on the "Nokia lumia 1520" card.<br>2. Select the card's name.<br>3. Read the price on the product page. | Product: Nokia lumia 1520, price $820 | The product page shows the same price as the card: $820. |
| TC-9 | Product name can be reached with Tab and opened with Enter | Positive | High | Store is open on the home page. Phones is selected. Keyboard only, no mouse. | 1. Press Tab until the name on the "Nokia lumia 1520" card has focus.<br>2. Press Enter. | Product: Nokia lumia 1520 | The name receives focus, and pressing Enter opens the product page for "Nokia lumia 1520". |

**Summary:** "9 test cases: 9 positive, 0 negative, 0 boundary."

Notes:
- TC-8 compares the price amount only. The product page also shows the note "*includes tax" (PRD US-06), and the story doesn't say whether that note affects the comparison (analysis finding 4).
- Open gaps from the analysis that these cases do not test: same tab or new tab, browser Back, keyboard access to the image, whether the price and description are selectable.

---

## Review (24 December 2026)

Reviewed against: [docs/stories/FR-2.2-open-product.md](../stories/FR-2.2-open-product.md)

**Verdict:** Approved: every criterion is covered, the expected results are concrete and taken from the story, and the steps are numbered with one action each.

**Findings:**

| # | Test case | Area | Severity | Issue | Suggested fix |
|---|---|---|---|---|---|
| 1 | TC-1 to TC-9 | Quality | Suggestion | "Phones is selected so the card is visible." (and the same for Laptops and Monitors): each case depends on category filtering (FR-2.3) working, so a filtering defect would fail these cases for an unrelated reason. | Once the product order is known, consider opening the cards from the unfiltered grid instead. |
| 2 | TC-4, TC-7 | Design | Suggestion | TC-4 "1. Select the name on the "Nokia lumia 1520" card." and TC-7 "2. Select the card's name." use the same product and action. They check different things (which page opens, and whether the name matches), but they overlap heavily. | Consider using another product from the story's Test data in TC-7, such as "Sony vaio i7". |
| 3 | TC-8 | Story gap | Story gap | AC3 "shows the same name and price as the card": PRD US-06 adds "*includes tax" to the product page price, and the story doesn't say whether that affects the comparison. | Product owner to state whether only the amount is compared. |
| 4 | All | Story gap | Story gap | The story gives only positive rules, so the set has no negative cases. | Product owner to state any negative behaviour (for example, selecting the price or description). |

**Coverage check:** AC1 -> TC-1, TC-2, TC-3 | AC2 -> TC-4, TC-5, TC-6 | AC3 -> TC-7, TC-8 | AC4 -> TC-9

**What is good:**
- Image and name are each tested for one product from every category in the story's Test data.
- Name and price matching are split into separate cases, so a failure points to one cause.
- Every step is a single numbered action, and the expected results use exact names and prices.

**Summary:** "Critical 0, Major 0, Minor 0."

**Changes applied:** None.
