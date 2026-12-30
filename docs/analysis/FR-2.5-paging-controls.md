# QA readiness analysis: FR-2.5

Story file: [docs/stories/FR-2.5-paging-controls.md](../stories/FR-2.5-paging-controls.md)
PRD section: 7.1 Storefront and browsing (US-05)
Analysed: 24 December 2026

FR-2.5 | Show paging controls only when they're useful | 7 acceptance criteria

**Story:** FR-2.5 Show paging controls only when they're useful

**Verdict:** Needs clarification

**Findings:**

| # | Criterion | Check | Issue | Suggested fix |
|---|---|---|---|---|
| 1 | AC1 | Clear | "Next is shown only when there is a later page.": the story doesn't say whether "not shown" means removed from the page, hidden, or shown but disabled. | State that the control is absent, hidden or disabled when it doesn't apply. |
| 2 | AC2 | Clear | "Previous is shown only when there is an earlier page.": same gap as finding 1. | As finding 1. |
| 3 | AC3 | All | No issues. "On page 1 of all products, Next is shown and Previous is not." | None |
| 4 | AC4 | All | No issues. "On page 2 of all products, Previous is shown and Next is not." | None |
| 5 | AC5 | All | No issues. "When Phones, Laptops or Monitors is selected, neither Next nor Previous is shown." | None |
| 6 | AC6 | Missing | "On a middle page of a view with 3 or more pages": Test data says this needs "19 or more products in one view (not possible with the launch catalogue)", but the story doesn't say how that data set will be provided in the test environment. | State who provides the larger test data set and how it is loaded. |
| 7 | AC7 | All | No issues. "Next and Previous can be reached with the Tab key and selected with Enter." | None |

**Missing test data:**
- A test catalogue with 19 or more products in one view, and how to load it into the test environment

**Open questions:**
1. When Next or Previous doesn't apply, is it removed from the page, hidden, or shown but disabled?
2. Who provides the 19-or-more-product test catalogue for AC6, and how is it loaded?

**Summary:** "7 criteria checked, 3 unclear."
