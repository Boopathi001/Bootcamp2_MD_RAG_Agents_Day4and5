# QA readiness analysis: FR-2.4

Story file: [docs/stories/FR-2.4-paging.md](../stories/FR-2.4-paging.md)
PRD section: 7.1 Storefront and browsing (US-05)
Analysed: 24 December 2026

FR-2.4 | Show the catalogue in pages of up to 9 products | 5 acceptance criteria

**Story:** FR-2.4 Show the catalogue in pages of up to 9 products

**Verdict:** Needs clarification

**Findings:**

| # | Criterion | Check | Issue | Suggested fix |
|---|---|---|---|---|
| 1 | AC1 | Test focus | "No page of the grid shows more than 9 products.": this is a boundary rule, but the launch catalogue has no view with exactly 9 or exactly 10 products, so the edges of the boundary can't be tested with launch data. | State whether boundary tests need a separate test data set, and what it should contain. |
| 2 | AC2 | All | No issues. "With no category selected, page 1 shows 9 products." | None |
| 3 | AC3 | Missing | "Selecting Next on page 1 shows page 2": the story doesn't say whether changing page reloads the page, changes the web address, or scrolls back to the top of the grid. | State the expected reload, web address and scroll behaviour when changing page. |
| 4 | AC4 | All | No issues. "Selecting Previous on page 2 shows the same 9 products as page 1." | None |
| 5 | AC5 | All | No issues. "Paging through every page shows each of the 15 launch products exactly once." | None |
| 6 | Story (all) | Missing | "Product order on each page: to be confirmed by the product owner": without a defined order, a tester can check the counts but not which products appear on each page. | Define the product order. |
| 7 | Story (all) | Missing | The story doesn't say what happens if the browser page is refreshed while on page 2. Does it stay on page 2 or go back to page 1? | State the expected result of a refresh on page 2. |

**Missing test data:**
- The product order, so the expected products on page 1 and page 2 are known
- A test data set with exactly 9 products and one with exactly 10 products in one view, for the boundary

**Open questions:**
1. In what order are products listed across pages?
2. Is a separate test catalogue available for the 9- and 10-product boundary?
3. Does changing page reload the page, change the web address or scroll back to the top?
4. What happens on a browser refresh while on page 2?

**Summary:** "5 criteria checked, 2 unclear."
