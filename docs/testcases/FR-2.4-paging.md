# Test cases: FR-2.4 Show the catalogue in pages of up to 9 products

Story file: [docs/stories/FR-2.4-paging.md](../stories/FR-2.4-paging.md)
Analysis: [docs/analysis/FR-2.4-paging.md](../analysis/FR-2.4-paging.md)
Written: 24 December 2026

**Coverage:** AC1 -> TC-1, TC-2, TC-3 | AC2 -> TC-4 | AC3 -> TC-5, TC-6 | AC4 -> TC-7 | AC5 -> TC-8

**Test cases:**

| ID | Title | Technique | Priority | Preconditions | Steps | Test data | Expected result |
|---|---|---|---|---|---|---|---|
| TC-1 | View with 8 products (max-1) shows no more than 9 per page | Boundary values | Medium | Test environment loaded with a test catalogue that has exactly 8 products in one view. | 1. Open the home page.<br>2. Count the products on page 1.<br>3. While Next is shown, select Next and count the products on that page. | Test catalogue: TEST-PRODUCT-01 to TEST-PRODUCT-08 (placeholders) | No page of the grid shows more than 9 products. |
| TC-2 | View with 9 products (max) shows no more than 9 per page | Boundary values | Medium | Test environment loaded with a test catalogue that has exactly 9 products in one view. | 1. Open the home page.<br>2. Count the products on page 1.<br>3. While Next is shown, select Next and count the products on that page. | Test catalogue: TEST-PRODUCT-01 to TEST-PRODUCT-09 (placeholders) | No page of the grid shows more than 9 products. |
| TC-3 | View with 10 products (max+1) shows no more than 9 per page | Boundary values | Medium | Test environment loaded with a test catalogue that has exactly 10 products in one view. | 1. Open the home page.<br>2. Count the products on page 1.<br>3. While Next is shown, select Next and count the products on that page. | Test catalogue: TEST-PRODUCT-01 to TEST-PRODUCT-10 (placeholders) | No page of the grid shows more than 9 products. |
| TC-4 | Page 1 of all products shows 9 products | Positive | High | Store is open with the launch catalogue. | 1. Open the home page with no category selected.<br>2. Count the products in the grid. | Launch catalogue (15 products) | Page 1 shows 9 products. |
| TC-5 | Next on page 1 shows 6 products on page 2 | Positive | High | Store is open with the launch catalogue, on page 1 of all products. | 1. Select Next.<br>2. Count the products in the grid. | Launch catalogue (15 products) | Page 2 shows 6 products. |
| TC-6 | Page 2 shows no product from page 1 | Positive | High | Store is open with the launch catalogue, on page 1 of all products. | 1. Note the 9 product names on page 1.<br>2. Select Next.<br>3. Compare the product names on page 2 with those noted in step 1. | Launch catalogue (15 products) | None of the products on page 2 were on page 1. |
| TC-7 | Previous on page 2 shows the same 9 products as page 1 | Positive | High | Store is open with the launch catalogue, on page 1 of all products. | 1. Note the 9 product names on page 1.<br>2. Select Next.<br>3. Select Previous.<br>4. Compare the product names with those noted in step 1. | Launch catalogue (15 products) | The grid shows the same 9 products as page 1. |
| TC-8 | Paging through all pages shows each launch product exactly once | Positive | High | Store is open with the launch catalogue, on page 1 of all products. | 1. Note the product names on page 1.<br>2. Select Next and note the product names on page 2.<br>3. Compare the noted names with the launch catalogue. | Launch catalogue, PRD section 8 (15 product names) | Each of the 15 launch products appears exactly once across the pages. |

**Summary:** "8 test cases: 5 positive, 0 negative, 3 boundary."

Notes:
- The story states only a maximum (9 per page), so boundary cases cover max-1, max and max+1. No minimum is stated, so there are no min-side cases.
- TC-1 to TC-3 need test catalogues of 8, 9 and 10 products, which the launch catalogue can't provide (analysis finding 1). The product names are placeholders.
- The expected products on each page can't be checked until the product order is defined (analysis finding 6). These cases check counts and uniqueness only.
- Open gaps from the analysis that these cases do not test: reload, web address and scroll behaviour on page change, browser refresh on page 2.

---

## Review (24 December 2026)

Reviewed against: [docs/stories/FR-2.4-paging.md](../stories/FR-2.4-paging.md)

**Verdict:** Approved with changes: all five criteria are covered and the boundary values match the stated limit of 9, but two cases hid steps in their preconditions.

**Findings:**

| # | Test case | Area | Severity | Issue | Suggested fix |
|---|---|---|---|---|---|
| 1 | TC-6 | Quality | Major | Preconditions "Note the 9 product names on page 1.": the observation the result depends on is hidden in the preconditions. | Move it into the numbered steps. (Fixed) |
| 2 | TC-7 | Quality | Major | Preconditions "Note the 9 product names on page 1. Then select Next.": an observation and an action are hidden in the preconditions. | Move them into the numbered steps. (Fixed) |
| 3 | TC-1, TC-2, TC-3 | Quality | Minor | "2. Count the products on each page of the view.": one step hides moving between pages. | Count page 1, then select Next while it is shown and count each page. (Fixed) |
| 4 | TC-5 | Expected results | Minor | "Page 2 shows the remaining 6 products.": "remaining" also implies no overlap with page 1, which TC-6 checks, so the case checks two things. | "Page 2 shows 6 products." (Fixed) |
| 5 | TC-1, TC-2 | Story gap | Story gap | AC1 "No page of the grid shows more than 9 products.": for 8 and 9 products this is the only stated result, and it is met trivially. The story doesn't say whether such a view has one page, so only TC-3 (max+1) can really fail. | Product owner to state the expected paging for views of 9 or fewer products. |
| 6 | All | Story gap | Story gap | Test data "Product order on each page: to be confirmed by the product owner", and the story gives only positive rules, so the set has no negative cases. | Product owner to define the product order and any negative behaviour. |

**Coverage check:** AC1 -> TC-1, TC-2, TC-3 | AC2 -> TC-4 | AC3 -> TC-5, TC-6 | AC4 -> TC-7 | AC5 -> TC-8

**What is good:**
- The boundary cases use the correct values (8, 9, 10) for the only limit the story states, and no minimum is invented.
- Count, no-overlap and return-to-page-1 are separate cases, so a failure points to one cause.
- TC-8 checks the whole catalogue against the PRD list, not just counts.

**Summary:** "Critical 0, Major 2, Minor 2."

**Changes applied:**
- TC-1, TC-2, TC-3: steps "1. Open the home page. 2. Count the products on each page of the view." -> "1. Open the home page. 2. Count the products on page 1. 3. While Next is shown, select Next and count the products on that page."
- TC-5: "Page 2 shows the remaining 6 products." -> "Page 2 shows 6 products."
- TC-6: preconditions "Store is open with the launch catalogue, on page 1 of all products. Note the 9 product names on page 1." -> "Store is open with the launch catalogue, on page 1 of all products."; steps -> "1. Note the 9 product names on page 1. 2. Select Next. 3. Compare the product names on page 2 with those noted in step 1."
- TC-7: preconditions "Store is open with the launch catalogue, on page 1 of all products. Note the 9 product names on page 1. Then select Next." -> "Store is open with the launch catalogue, on page 1 of all products."; steps -> "1. Note the 9 product names on page 1. 2. Select Next. 3. Select Previous. 4. Compare the product names with those noted in step 1."
