# QA readiness analysis: FR-1.5

Story file: [docs/stories/FR-1.5-footer-store-details.md](../stories/FR-1.5-footer-store-details.md)
PRD section: 7.6 Company information (US-21)
Analysed: 24 December 2026

FR-1.5 | Show store details in the footer | 6 acceptance criteria

**Story:** FR-1.5 Show store details in the footer

**Verdict:** Needs clarification

**Findings:**

| # | Criterion | Check | Issue | Suggested fix |
|---|---|---|---|---|
| 1 | AC1 | Complete | "The footer is shown on every page of the store.": the pages of the store aren't listed. Test data names three pages, but nothing says they are the agreed sample. | List the pages in scope, or confirm that the three pages under Test data are the agreed sample. |
| 2 | AC1 | Missing | "every page of the store": the story doesn't say whether this includes the "product not available" page (PRD US-07) and the order confirmation. | State whether those pages are included. |
| 3 | AC2 | Complete | "The footer shows an "About Us" statement.": the wording isn't given, and Out of scope says it is "to be supplied by the business". A tester can check only that a heading exists, not the statement itself. | Supply the statement text, or reword AC2 to require only the "About Us" heading. |
| 4 | AC3 | All | No issues. "The footer's "Get in Touch" section shows "Address: 2390 El Camino Real"." | None |
| 5 | AC4 | All | No issues. "The footer's "Get in Touch" section shows "Phone: +440 123456"." | None |
| 6 | AC5 | Missing | "shows "Email: demo@blazemeter.com"": the story doesn't say whether the email address should be a link that opens an email program, or plain text. | State whether the email address is a link. |
| 7 | AC6 | All | No issues. "The last line of the footer is "Copyright © Product Store"." | None |

**Missing test data:**
- The text of the "About Us" statement
- The full list of store pages that "every page" covers

**Open questions:**
1. What is the "About Us" statement, and when will it be supplied?
2. Which pages count as "every page of the store"? Does this include the "product not available" page and the order confirmation?
3. Should the email address be a clickable email link?

**Summary:** "6 criteria checked, 3 unclear."
