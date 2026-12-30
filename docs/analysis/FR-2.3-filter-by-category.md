# QA readiness analysis: FR-2.3

Story file: [docs/stories/FR-2.3-filter-by-category.md](../stories/FR-2.3-filter-by-category.md)
PRD section: 7.1 Storefront and browsing (US-03)
Analysed: 24 December 2026

FR-2.3 | Filter products by category | 6 acceptance criteria

**Story:** FR-2.3 Filter products by category

**Verdict:** Needs clarification

**Findings:**

| # | Criterion | Check | Issue | Suggested fix |
|---|---|---|---|---|
| 1 | AC1 | All | No issues. "Selecting Phones shows exactly 7 products, all of them phones." | None |
| 2 | AC2 | All | No issues. "Selecting Laptops shows exactly 6 products, all of them laptops." | None |
| 3 | AC3 | All | No issues. "Selecting Monitors shows exactly 2 products: Apple monitor 24 and ASUS Full HD." | None |
| 4 | AC4 | Clear | "only the grid changes": the paging controls also change when a category is selected (FR-2.5). The story doesn't say whether they count as part of the grid. | State which parts of the page may change: the grid, the paging controls, the web address. |
| 5 | AC4 | Testable | "Selecting a category does not reload the page": the story doesn't say how a tester tells a reload from a grid update. | State the observable sign that the page was not reloaded. |
| 6 | AC5 | Clear | "shows all 15 products again": with up to 9 products per page (FR-2.4), the 15 products are split across two pages, so they can't all be shown at once. | Reword to say the unfiltered catalogue is shown, starting at page 1. |
| 7 | AC6 | Complete | "Screen readers announce that the grid has changed.": the announcement text and the screen readers to test with aren't stated. | State the announcement wording and the screen readers in scope. |
| 8 | Story (all) | Missing | The story doesn't give the order of products within a category, or what happens when the category already selected is selected again. | State the product order and the result of reselecting the current category. |

**Missing test data:**
- The order of products within each category
- The screen reader announcement text
- The screen readers and browser pairs to test AC6 with

**Open questions:**
1. Besides the grid, which parts of the page may change when a category is selected (paging controls, web address)?
2. How should a tester confirm that the page did not reload?
3. Does AC5 mean "page 1 of all products" rather than all 15 products on one screen?
4. What exactly should screen readers announce, and which screen readers are in scope?
5. In what order are products listed within a category?
6. What happens if the shopper selects the category that is already selected?

**Summary:** "6 criteria checked, 3 unclear."
