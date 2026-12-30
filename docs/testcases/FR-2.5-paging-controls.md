# Test cases: FR-2.5 Show paging controls only when they're useful

Story file: [docs/stories/FR-2.5-paging-controls.md](../stories/FR-2.5-paging-controls.md)
Analysis: [docs/analysis/FR-2.5-paging-controls.md](../analysis/FR-2.5-paging-controls.md)
Written: 24 December 2026

**Coverage:** AC1 -> TC-1, TC-4, TC-5, TC-6, TC-7, TC-8 | AC2 -> TC-2, TC-3, TC-5, TC-6, TC-7, TC-8 | AC3 -> TC-1, TC-2, TC-10 | AC4 -> TC-3, TC-4, TC-9 | AC5 -> TC-5, TC-6, TC-7 | AC6 -> TC-8 | AC7 -> TC-9, TC-10

**Test cases:**

| ID | Title | Technique | Priority | Preconditions | Steps | Test data | Expected result |
|---|---|---|---|---|---|---|---|
| TC-1 | Next is shown on page 1 of all products | Positive | High | Store is open with the launch catalogue. | 1. Open the home page with no category selected.<br>2. Look for Next. | Launch catalogue (15 products, 2 pages) | Next is shown. |
| TC-2 | Previous is not shown on page 1 of all products | Negative | Medium | Store is open with the launch catalogue. | 1. Open the home page with no category selected.<br>2. Look for Previous. | Launch catalogue (15 products, 2 pages) | Previous is not shown. |
| TC-3 | Previous is shown on page 2 of all products | Positive | High | Store is open with the launch catalogue, on page 1 of all products. | 1. Select Next.<br>2. Look for Previous. | Launch catalogue (15 products, 2 pages) | Previous is shown. |
| TC-4 | Next is not shown on page 2 of all products | Negative | Medium | Store is open with the launch catalogue, on page 1 of all products. | 1. Select Next.<br>2. Look for Next. | Launch catalogue (15 products, 2 pages) | Next is not shown. |
| TC-5 | No paging controls when Phones is selected | Equivalence partitioning | Medium | Store is open on the home page with the launch catalogue. | 1. Select Phones.<br>2. Look for Next and Previous. | Phones: 7 products, 1 page | Neither Next nor Previous is shown. |
| TC-6 | No paging controls when Laptops is selected | Equivalence partitioning | Low | Store is open on the home page with the launch catalogue. | 1. Select Laptops.<br>2. Look for Next and Previous. | Laptops: 6 products, 1 page | Neither Next nor Previous is shown. |
| TC-7 | No paging controls when Monitors is selected | Equivalence partitioning | Low | Store is open on the home page with the launch catalogue. | 1. Select Monitors.<br>2. Look for Next and Previous. | Monitors: 2 products, 1 page | Neither Next nor Previous is shown. |
| TC-8 | Both controls are shown on a middle page | Positive | High | Test environment loaded with a test catalogue that has 19 products in one view (3 pages). Home page open on page 1 of that view. | 1. Select Next to go to page 2.<br>2. Look for Next and Previous. | Test catalogue: TEST-PRODUCT-01 to TEST-PRODUCT-19 (placeholders) | Both Previous and Next are shown. |
| TC-9 | Next can be reached with Tab and selected with Enter | Positive | High | Store is open with the launch catalogue, on page 1 of all products. Keyboard only, no mouse. | 1. Press Tab until Next has focus.<br>2. Press Enter. | Launch catalogue (15 products, 2 pages) | Next receives focus, and pressing Enter shows page 2 of all products: Previous is shown and Next is not shown. |
| TC-10 | Previous can be reached with Tab and selected with Enter | Positive | High | Store is open with the launch catalogue, on page 2 of all products. Keyboard only, no mouse. | 1. Press Tab until Previous has focus.<br>2. Press Enter. | Launch catalogue (15 products, 2 pages) | Previous receives focus, and pressing Enter shows page 1 of all products: Next is shown and Previous is not shown. |

**Summary:** "10 test cases: 6 positive, 4 negative, 0 boundary."

Notes:
- TC-5 to TC-7 are counted as negative: each is a view with no later and no earlier page, where the controls must not be shown.
- "Not shown" is checked as not visible. The story doesn't say whether a disabled control counts as shown (analysis findings 1 and 2), so a disabled but visible control should be raised as a question, not passed or failed.
- TC-8 needs a 19-product test catalogue, which the launch catalogue can't provide (analysis finding 6). The product names are placeholders.

---

## Review (24 December 2026)

Reviewed against: [docs/stories/FR-2.5-paging-controls.md](../stories/FR-2.5-paging-controls.md)

**Verdict:** Approved with changes: every criterion is covered and the set has both positive and negative cases, but the keyboard cases had an expected result a tester couldn't observe.

**Findings:**

| # | Test case | Area | Severity | Issue | Suggested fix |
|---|---|---|---|---|---|
| 1 | TC-9, TC-10 | Expected results | Major | "pressing Enter selects it": doesn't say what the tester sees, so pass or fail depends on judgement. | Use the results the story states for the page reached: AC4 for page 2 (TC-9) and AC3 for page 1 (TC-10). (Fixed) |
| 2 | TC-8 | Coverage | Minor | Coverage line "AC1 -> TC-1, TC-4, TC-5, TC-6, TC-7" and "AC2 -> TC-2, TC-3, TC-5, TC-6, TC-7" leave out TC-8, which also checks that Next and Previous are shown when there is a later and an earlier page. | Add TC-8 to AC1 and AC2. After finding 1, also add TC-10 to AC3 and TC-9 to AC4. (Fixed) |
| 3 | TC-5, TC-6, TC-7 | Design | Suggestion | Technique "Equivalence partitioning", but the Summary counts these as negative. The reason is given only in the Notes. | Consider labelling them "Equivalence partitioning (invalid class)" so the count is clear from the table. |
| 4 | TC-2, TC-4 to TC-7 | Story gap | Story gap | AC1 and AC2 "is shown only when": the story doesn't say whether a control that doesn't apply is removed, hidden or disabled. | Product owner to decide. |
| 5 | TC-8 | Story gap | Story gap | Test data "a test data set with 19 or more products in one view (not possible with the launch catalogue)": the story doesn't say who provides it or how it is loaded. | Product owner or test lead to arrange the test catalogue. |

**Coverage check:** AC1 -> TC-1, TC-4, TC-5, TC-6, TC-7, TC-8 | AC2 -> TC-2, TC-3, TC-5, TC-6, TC-7, TC-8 | AC3 -> TC-1, TC-2, TC-10 | AC4 -> TC-3, TC-4, TC-9 | AC5 -> TC-5, TC-6, TC-7 | AC6 -> TC-8 | AC7 -> TC-9, TC-10

**What is good:**
- Each control is checked separately on each page, so every case checks one thing.
- It's the only set in this batch with negative cases, and they come straight from the story's "only when" rules.
- The middle-page case uses a correctly sized data set (19 products gives 3 pages of up to 9).

**Summary:** "Critical 0, Major 1, Minor 1."

**Changes applied:**
- Coverage line: "AC1 -> TC-1, TC-4, TC-5, TC-6, TC-7 \| AC2 -> TC-2, TC-3, TC-5, TC-6, TC-7 \| AC3 -> TC-1, TC-2 \| AC4 -> TC-3, TC-4" -> "AC1 -> TC-1, TC-4, TC-5, TC-6, TC-7, TC-8 \| AC2 -> TC-2, TC-3, TC-5, TC-6, TC-7, TC-8 \| AC3 -> TC-1, TC-2, TC-10 \| AC4 -> TC-3, TC-4, TC-9"
- TC-9: "Next receives focus, and pressing Enter selects it." -> "Next receives focus, and pressing Enter shows page 2 of all products: Previous is shown and Next is not shown."
- TC-10: "Previous receives focus, and pressing Enter selects it." -> "Previous receives focus, and pressing Enter shows page 1 of all products: Next is shown and Previous is not shown."
