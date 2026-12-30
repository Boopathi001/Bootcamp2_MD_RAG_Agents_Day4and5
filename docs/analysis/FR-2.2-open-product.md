# QA readiness analysis: FR-2.2

Story file: [docs/stories/FR-2.2-open-product.md](../stories/FR-2.2-open-product.md)
PRD section: 7.1 Storefront and browsing (US-04)
Analysed: 24 December 2026

FR-2.2 | Open a product from its card | 4 acceptance criteria

**Story:** FR-2.2 Open a product from its card

**Verdict:** Needs clarification

**Findings:**

| # | Criterion | Check | Issue | Suggested fix |
|---|---|---|---|---|
| 1 | AC1 | Complete | "Selecting a product's image opens that product's page.": the story doesn't say whether the page opens in the same tab or a new one. | State where the product page opens. |
| 2 | AC1 | Missing | "opens that product's page": the story doesn't say what browser Back does afterwards. Does it return to the same category and page of the grid? | State the expected result of browser Back. |
| 3 | AC2 | Complete | "Selecting a product's name opens that product's page.": same gap as finding 1. The story doesn't say same tab or new tab. | As finding 1. |
| 4 | AC3 | Clear | "shows the same name and price as the card": PRD US-06 says the product page shows the price with "*includes tax", so the text won't be identical to the card. The story doesn't say whether only the amount is compared. | State whether the comparison is of the amount only. |
| 5 | AC4 | Missing | "A product's name can be reached with the Tab key and opened with Enter.": the story doesn't say whether the image must also be reachable by keyboard. | State whether the image is a separate keyboard stop. |
| 6 | Story (all) | Test focus | Only positive rules are given. The story doesn't say whether selecting other parts of the card (price, description) opens the product page. | State whether the price and description are selectable. |

**Missing test data:**
- The expected web address of each test product's page (Nokia lumia 1520, Sony vaio i7, Apple monitor 24)

**Open questions:**
1. Does the product page open in the same tab or a new tab?
2. After opening a product, does browser Back return to the same category and page of the grid?
3. On the product page, is only the price amount compared with the card, given the "*includes tax" note?
4. Must the product image also be reachable with the keyboard, or only the name?
5. Do the price and description on a card open the product page?

**Summary:** "4 criteria checked, 4 unclear."
