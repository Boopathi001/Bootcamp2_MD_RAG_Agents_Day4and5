# QA readiness analysis: FR-2.1

Story file: [docs/stories/FR-2.1-product-card.md](../stories/FR-2.1-product-card.md)
PRD section: 7.1 Storefront and browsing (US-04); 8 Launch catalogue
Analysed: 24 December 2026

FR-2.1 | Show the key facts on each product card | 4 acceptance criteria

**Story:** FR-2.1 Show the key facts on each product card

**Verdict:** Needs clarification

**Findings:**

| # | Criterion | Check | Issue | Suggested fix |
|---|---|---|---|---|
| 1 | AC1 | Clear | "a short description": "short" has no limit. PRD section 8 gives a length for descriptions, but the story doesn't state it. | State the length limit for the card description in the story. |
| 2 | AC1 | Test focus | "Every product card in the grid shows the product's image, name, price and a short description.": positive only. Nothing says what a card shows if the image fails to load or a description is missing. | State the expected card when an image or description is missing, or mark it as out of scope. |
| 3 | AC2 | Complete | "as "$" followed by the amount, for example "$360"": the format for four-digit amounts (for example, thousands separators) and for cents isn't stated. | State the price format rule for amounts of 1,000 or more and for decimal amounts. |
| 4 | AC3 | All | No issues. "The name and price on each card match the launch catalogue." | None |
| 5 | AC4 | Complete | "Every product image has alternative text.": the text isn't given, so a tester can check that some text exists but not that it's correct. | State what each image's alternative text should be. |

**Missing test data:**
- Product images for all 15 launch products
- The expected alternative text for each product image
- The expected description text for each product (for checking the length rule)
- A price of 1,000 or more in the expected display format (MacBook Pro is the only one in the launch catalogue)

**Open questions:**
1. What is the length limit for the description on a card?
2. What should a card show if its image fails to load or its description is missing?
3. How are prices of 1,000 or more, and prices with cents, formatted?
4. What should each product image's alternative text say?

**Summary:** "4 criteria checked, 3 unclear."
