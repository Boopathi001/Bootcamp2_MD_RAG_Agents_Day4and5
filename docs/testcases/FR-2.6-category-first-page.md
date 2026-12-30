# Test cases: FR-2.6 Start a category at its first page

Story file: [docs/stories/FR-2.6-category-first-page.md](../stories/FR-2.6-category-first-page.md)
Analysis: [docs/analysis/FR-2.6-category-first-page.md](../analysis/FR-2.6-category-first-page.md)
Written: 24 December 2026

> This story is inferred from the PRD and not yet confirmed by the product owner (analysis finding 1). Run these cases only once it is confirmed.

**Coverage:** AC1 -> TC-1, TC-2, TC-3, TC-5 | AC2 -> TC-1 | AC3 -> TC-4

**Test cases:**

| ID | Title | Technique | Priority | Preconditions | Steps | Test data | Expected result |
|---|---|---|---|---|---|---|---|
| TC-1 | Selecting Phones from page 2 shows all 7 phones | Positive | High | Store is open with the launch catalogue, on page 1 of all products. Select Next to show page 2. | 1. Select Phones.<br>2. Count the products in the grid.<br>3. Check each product against the Phones list under Test data. | Phones (7): Samsung galaxy s6, Nokia lumia 1520, Nexus 6, Samsung galaxy s7, Iphone 6 32gb, Sony xperia z5, HTC One M9 | The grid shows all 7 phones. |
| TC-2 | Selecting Laptops from page 2 shows its first page | Equivalence partitioning | Low | Store is open with the launch catalogue, on page 1 of all products. | 1. Select Laptops.<br>2. Note the products shown (reference set).<br>3. Select Home.<br>4. Select Next to show page 2 of all products.<br>5. Select Laptops.<br>6. Compare the grid with the reference set. | Laptops (6 products, 1 page) | The grid shows the first page of Laptops: the same products as the reference set. |
| TC-3 | Selecting Monitors from page 2 shows its first page | Equivalence partitioning | Low | Store is open with the launch catalogue, on page 1 of all products. | 1. Select Monitors.<br>2. Note the products shown (reference set).<br>3. Select Home.<br>4. Select Next to show page 2 of all products.<br>5. Select Monitors.<br>6. Compare the grid with the reference set. | Monitors (2 products, 1 page) | The grid shows the first page of Monitors: the same products as the reference set. |
| TC-4 | No paging controls after selecting Phones from page 2 | Positive | High | Store is open with the launch catalogue, on page 1 of all products. Select Next to show page 2. | 1. Select Phones.<br>2. Look for Next and Previous. | Phones (7 products, 1 page) | Neither Next nor Previous is shown. |
| TC-5 | Selecting a category from page 2 of another category shows its first page | Positive | High | Test environment loaded with a test catalogue that has two categories of 12 products each (2 pages each). Home page is open. | 1. Select TEST-CAT-B.<br>2. Note the products shown (reference set).<br>3. Select TEST-CAT-A.<br>4. Select Next to show page 2 of TEST-CAT-A.<br>5. Select TEST-CAT-B.<br>6. Compare the grid with the reference set. | Test catalogue: TEST-CAT-A and TEST-CAT-B, 12 placeholder products each | The grid shows the first page of TEST-CAT-B: the same products as the reference set. |

**Summary:** "5 test cases: 5 positive, 0 negative, 0 boundary."

Notes:
- TC-5 needs a test catalogue with categories spanning 2 or more pages, which the launch catalogue can't provide (analysis finding 2). Category and product names are placeholders.

---

## Review (24 December 2026)

Reviewed against: [docs/stories/FR-2.6-category-first-page.md](../stories/FR-2.6-category-first-page.md)

**Verdict:** Approved with changes: all three criteria are covered, but three cases hid test steps in their preconditions and one step held two actions.

**Findings:**

| # | Test case | Area | Severity | Issue | Suggested fix |
|---|---|---|---|---|---|
| 1 | TC-2 | Quality | Major | Preconditions "Note which products Laptops shows when selected from page 1 (reference set). Return to page 1, then select Next to show page 2.": the actions and the observation the result depends on are hidden in the preconditions. | Move them into numbered steps, one action each. (Fixed) |
| 2 | TC-3 | Quality | Major | Preconditions "Note which products Monitors shows when selected from page 1 (reference set). Return to page 1, then select Next to show page 2.": same problem as finding 1. | Move them into numbered steps, one action each. (Fixed) |
| 3 | TC-5 | Quality | Major | Preconditions "Note which products TEST-CAT-B shows when selected from the home page (reference set). Then select TEST-CAT-A and select Next to show its page 2.": same problem as finding 1. | Move them into numbered steps, one action each. (Fixed) |
| 4 | TC-1 | Quality | Minor | "2. Count the products and check each is a phone.": two actions in one step. | Split into counting and checking against the Phones list. (Fixed) |
| 5 | All | Story gap | Story gap | PRD section "derived from US-03 and US-05; to be confirmed by the product owner": the rule under test is not confirmed. | Product owner to confirm the story before these cases are run. |
| 6 | All | Story gap | Story gap | The story gives only positive rules, so the set has no negative cases. | Product owner to state any negative behaviour. |

**Coverage check:** AC1 -> TC-1, TC-2, TC-3, TC-5 | AC2 -> TC-1 | AC3 -> TC-4

**What is good:**
- AC1's "whichever page I was on" is tested beyond the launch catalogue (TC-5), with the data need stated openly.
- Reference-set comparisons avoid assuming which products appear first.
- The unconfirmed status of the story is flagged at the top of the file.

**Summary:** "Critical 0, Major 3, Minor 1."

**Changes applied:**
- TC-1: steps "1. Select Phones. 2. Count the products and check each is a phone." -> "1. Select Phones. 2. Count the products in the grid. 3. Check each product against the Phones list under Test data."
- TC-2: preconditions reduced to "Store is open with the launch catalogue, on page 1 of all products."; steps -> "1. Select Laptops. 2. Note the products shown (reference set). 3. Select Home. 4. Select Next to show page 2 of all products. 5. Select Laptops. 6. Compare the grid with the reference set."
- TC-3: as TC-2, with Monitors.
- TC-5: preconditions reduced to "Test environment loaded with a test catalogue that has two categories of 12 products each (2 pages each). Home page is open."; steps -> "1. Select TEST-CAT-B. 2. Note the products shown (reference set). 3. Select TEST-CAT-A. 4. Select Next to show page 2 of TEST-CAT-A. 5. Select TEST-CAT-B. 6. Compare the grid with the reference set."
