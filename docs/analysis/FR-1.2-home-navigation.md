# QA readiness analysis: FR-1.2

Story file: [docs/stories/FR-1.2-home-navigation.md](../stories/FR-1.2-home-navigation.md)
PRD section: 7.1 Storefront and browsing (US-01, US-03)
Analysed: 24 December 2026

FR-1.2 | Return to the home page with the logo or Home | 4 acceptance criteria

**Story:** FR-1.2 Return to the home page with the logo or Home

**Verdict:** Needs clarification

**Findings:**

| # | Criterion | Check | Issue | Suggested fix |
|---|---|---|---|---|
| 1 | AC1 | Complete | "from any page": the story doesn't list the pages of the store. Test data names four starting pages, but nothing says they are the agreed set. | List the pages in scope, or confirm that the four starting pages under Test data are the agreed sample. |
| 2 | AC1 | Missing | "Selecting the PRODUCT STORE logo from any page opens the home page.": nothing says what happens when a pop-up form is open (for example, Contact, Log in or Sign up). Can the logo be selected then, and does the form close? | State the expected behaviour when a pop-up form is open. |
| 3 | AC1 | Missing | "opens the home page": the story doesn't say whether a logged-in shopper stays logged in after returning home. | State that the login state is kept, or confirm it's out of scope. |
| 4 | AC2 | Complete | "Selecting Home from any page": same gap as finding 1. The pages in scope aren't listed. | As finding 1. |
| 5 | AC3 | Clear | "the grid shows all products with no category selected, starting at page 1": "all products" could mean every product on one screen, but the grid shows up to 9 per page (FR-2.4). | Reword to say the grid shows the unfiltered catalogue, page 1. |
| 6 | AC3 | Missing | "After AC1 or AC2": the story doesn't say whether returning home reloads the page, or whether the view scrolls back to the top. | State whether a reload and a scroll to the top are expected. |
| 7 | AC4 | All | No issues. "The logo and Home can each be reached with the Tab key and selected with Enter." | None |

**Missing test data:**
- The full list of store pages that "from any page" covers
- The expected products on page 1 of the unfiltered catalogue (depends on product order, which is not yet defined)
- A test account, if the login state after returning home is to be checked

**Open questions:**
1. Which pages does "from any page" cover? Are the four starting pages under Test data the agreed sample?
2. What happens if the logo or Home is selected while a pop-up form is open?
3. Does a logged-in shopper stay logged in after returning home?
4. Does returning home reload the page and scroll to the top?

**Summary:** "4 criteria checked, 3 unclear."
