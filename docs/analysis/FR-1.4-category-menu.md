# QA readiness analysis: FR-1.4

Story file: [docs/stories/FR-1.4-category-menu.md](../stories/FR-1.4-category-menu.md)
PRD section: 7.1 Storefront and browsing (US-03)
Analysed: 24 December 2026

FR-1.4 | Show the category menu | 3 acceptance criteria

**Story:** FR-1.4 Show the category menu

**Verdict:** Needs clarification

**Findings:**

| # | Criterion | Check | Issue | Suggested fix |
|---|---|---|---|---|
| 1 | AC1 | Complete | "The home page shows a menu headed "CATEGORIES".": the story covers only the home page. It doesn't say whether the menu should, or should not, appear on other pages, such as the product page or the cart. | State the pages where the category menu appears. |
| 2 | AC2 | Complete | "The menu lists Phones, Laptops and Monitors, in that order.": the story doesn't say whether these are the only entries. | State whether the menu contains only these three entries. |
| 3 | AC3 | All | No issues. "Each category can be reached with the Tab key and selected with Enter." | None |
| 4 | Story (all) | Missing | The story never says how the menu appears on narrow screens. PRD section 9 requires the site to be usable from 360 px. | State the expected menu layout at 360 px, or confirm FR-1.1 covers it. |

**Missing test data:**
- None

**Open questions:**
1. Does the category menu appear only on the home page, or on other pages too?
2. Are Phones, Laptops and Monitors the only entries in the menu?
3. How should the category menu appear at 360 px?

**Summary:** "3 criteria checked, 2 unclear."
