# QA readiness analysis: FR-2.6

Story file: [docs/stories/FR-2.6-category-first-page.md](../stories/FR-2.6-category-first-page.md)
PRD section: 7.1 Storefront and browsing (derived from US-03 and US-05; to be confirmed by the product owner)
Analysed: 24 December 2026

FR-2.6 | Start a category at its first page | 3 acceptance criteria

**Story:** FR-2.6 Start a category at its first page

**Verdict:** Needs clarification

**Findings:**

| # | Criterion | Check | Issue | Suggested fix |
|---|---|---|---|---|
| 1 | AC1 | Complete | "Selecting a category always shows that category's first page": the story's PRD section line says "derived from US-03 and US-05; to be confirmed by the product owner". The PRD doesn't state this rule. | Get the product owner to confirm the rule before test design. |
| 2 | AC1 | Test focus | "whichever page I was on": with the launch catalogue, the only page that isn't a first page is page 2 of all products. No category spans more than one page, so moving between categories from a later page can't be tested. | State whether a test data set with a category spanning 2 or more pages is needed. |
| 3 | AC2 | All | No issues. "From page 2 of all products, selecting Phones shows all 7 phones." | None |
| 4 | AC3 | All | No issues. "After AC2, neither Next nor Previous is shown." | None |

**Missing test data:**
- A test data set in which a category spans 2 or more pages

**Open questions:**
1. Does the product owner confirm that selecting a category always opens its first page?
2. Is a test data set with a multi-page category available for testing AC1 beyond the launch catalogue?

**Summary:** "3 criteria checked, 1 unclear."
