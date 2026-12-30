# QA readiness analysis: FR-1.1

Story file: [docs/stories/FR-1.1-store-layout.md](../stories/FR-1.1-store-layout.md)
PRD section: 7.1 Storefront and browsing (US-01)
Analysed: 24 December 2026

FR-1.1 | Show the store layout on arrival | 6 acceptance criteria

**Story:** FR-1.1 Show the store layout on arrival

**Verdict:** Needs clarification

**Findings:**

| # | Criterion | Check | Issue | Suggested fix |
|---|---|---|---|---|
| 1 | AC1 | All | No issues. "The browser tab title is "STORE"." | None |
| 2 | AC2 | Complete | "from top to bottom: a top menu, a promotional carousel, a category menu, a product grid and a footer": PRD US-01 lists these areas but gives no order. The order in the story has no confirmed source. | Ask the product owner to confirm the order, or remove "from top to bottom". |
| 3 | AC2 | Clear | "The home page shows … a product grid": the story doesn't say what counts as "shows". An empty grid area, or a grid with products in it? | State what must be present for each area to count as shown (for example, whether the grid must contain products). |
| 4 | AC2 | Test focus | "The home page shows, from top to bottom: …": positive only. The story doesn't say what happens if one area fails to load, such as the carousel images or the product grid. | State what is expected when an area cannot load, or mark it as out of scope. |
| 5 | AC3 | Complete | "The top menu shows the PRODUCT STORE logo, Home, Contact, About us, Cart, Log in and Sign up.": the user's state isn't given. PRD US-17 says that after logging in, Log in and Sign up are hidden, so this list holds only for a guest. | State the user: "For a shopper who is not logged in, the top menu shows …". |
| 6 | AC3 | Complete | "shows the PRODUCT STORE logo, Home, Contact, About us, Cart, Log in and Sign up": the story doesn't say whether this is the required left-to-right order. | State whether the order of menu items is required. |
| 7 | AC3 | Missing | "The top menu shows …" together with AC5 "visible and usable at every screen width from 360 px": the story doesn't say whether the menu may collapse (for example, behind a menu button) on narrow screens. | State how the top menu should appear at 360 px. |
| 8 | AC4 | Clear | "a typical home broadband or 4G connection": "typical" has no defined speed or latency. | State the network conditions to test under (download speed, latency). |
| 9 | AC4 | Testable | "The main content is shown within 2 seconds": "main content" and "shown" are not defined, so a tester can't tell when to stop timing. | Define which elements count as main content and which event marks them as shown. |
| 10 | AC4 | Missing | "within 2 seconds": the story doesn't say whether this is a first visit (empty cache) or a repeat visit, or which device class to use. | State the cache state and device for the measurement. |
| 11 | AC5 | Clear | "visible and usable": "usable" has no pass/fail meaning. | Define what usable means (for example, no horizontal scrolling, no overlapping content, every control can be selected). |
| 12 | AC5 | Testable | "at every screen width from 360 px to desktop": "every" width can't be tested exhaustively, and "desktop" has no upper limit. | State the maximum desktop width, and whether the widths listed under Test data are the agreed sample. |
| 13 | AC5 | Test focus | "from 360 px to desktop": the lower boundary is given, but nothing says what happens below 360 px. | State whether widths below 360 px are out of scope. |
| 14 | AC6 | Clear | "The page works": "works" is vague. The story doesn't say whether this means every AC in this story, or something else. | Restate as "AC1 to AC5 pass in …". |
| 15 | AC6 | Complete | "the latest two versions of Chrome, Edge, Firefox and Safari": the versions change over time, and the story doesn't say whether this means desktop, mobile or both (for example, Safari on macOS or iOS). | State the exact versions as of the test date and the platforms (desktop, mobile, OS). |
| 16 | Story (all) | Missing | The story never mentions accessibility. PRD section 9 requires "WCAG 2.2 level AA" and "Everything can be done with the keyboard alone" for the whole site. | Add a criterion for accessibility of the home page layout, or state that it's covered elsewhere. |
| 17 | Story (all) | Missing | The story never mentions stable identifiers. PRD section 9 requires "Key elements have stable, unique identifiers". | State whether the five areas and menu items need stable identifiers for automated tests. |
| 18 | Story (all) | Missing | "Out of scope" lists other stories but not the logo/Home navigation from PRD US-01, which FR-1.2 covers. | Add "Logo and Home navigation (FR-1.2)" to Out of scope. |

**Missing test data:**
- Network conditions for AC4 (speed and latency for "home broadband" and "4G")
- Maximum "desktop" screen width for AC5
- Exact browser version numbers and platforms (desktop or mobile, OS) for AC6
- User state for AC3 (guest, plus a test account if the logged-in menu is to be checked)
- The catalogue and carousel content needed in the test environment, so the grid and carousel have something to show

**Open questions:**
1. Is the top-to-bottom order of the five areas in AC2 a requirement? The PRD doesn't state it.
2. Does AC3 describe a guest only? What should the menu show for a logged-in shopper on this page?
3. Is the order of the top menu items fixed?
4. How should the top menu appear at 360 px: in full, or collapsed behind a menu button?
5. For AC4, what counts as "main content", how is "shown" measured, and under which network, cache and device conditions?
6. What is the maximum desktop width? Are 360, 768 and 1280 px the agreed sample of widths?
7. Do the browsers in AC6 include mobile versions (for example, Safari on iOS)? Which exact versions apply at test time?
8. Should accessibility (WCAG 2.2 AA, keyboard-only use) and stable test identifiers be criteria in this story?
9. What should happen if one area of the page (carousel, grid) fails to load?

**Summary:** "6 criteria checked, 5 unclear."
