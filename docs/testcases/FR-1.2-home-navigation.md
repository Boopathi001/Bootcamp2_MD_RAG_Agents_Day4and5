# Test cases: FR-1.2 Return to the home page with the logo or Home

Story file: [docs/stories/FR-1.2-home-navigation.md](../stories/FR-1.2-home-navigation.md)
Analysis: [docs/analysis/FR-1.2-home-navigation.md](../analysis/FR-1.2-home-navigation.md)
Written: 24 December 2026

**Coverage:** AC1 -> TC-1, TC-2, TC-3, TC-4 | AC2 -> TC-5, TC-6, TC-7, TC-8 | AC3 -> TC-9, TC-10 | AC4 -> TC-11, TC-12

**Test cases:**

| ID | Title | Technique | Priority | Preconditions | Steps | Test data | Expected result |
|---|---|---|---|---|---|---|---|
| TC-1 | Logo opens the home page from a product page | Positive | High | Store is open in a supported browser. The product page for "Samsung galaxy s6" is open. | 1. Select the PRODUCT STORE logo. | Product: Samsung galaxy s6 | The home page opens. |
| TC-2 | Logo opens the home page from the cart page | Equivalence partitioning | Low | Store is open. The cart page is open. | 1. Select the PRODUCT STORE logo. | Starting page: cart page | The home page opens. |
| TC-3 | Logo opens the home page from the home page filtered to Laptops | Equivalence partitioning | Low | Store is open on the home page. Laptops is selected in the category menu. | 1. Select the PRODUCT STORE logo. | Starting page: home page, Laptops | The home page opens. |
| TC-4 | Logo opens the home page from page 2 of all products | Equivalence partitioning | Low | Store is open on the home page with no category selected. Next has been selected to show page 2. | 1. Select the PRODUCT STORE logo. | Starting page: page 2 of all products | The home page opens. |
| TC-5 | Home opens the home page from a product page | Positive | High | Store is open. The product page for "Samsung galaxy s6" is open. | 1. Select Home in the top menu. | Product: Samsung galaxy s6 | The home page opens. |
| TC-6 | Home opens the home page from the cart page | Equivalence partitioning | Low | Store is open. The cart page is open. | 1. Select Home in the top menu. | Starting page: cart page | The home page opens. |
| TC-7 | Home opens the home page from the home page filtered to Laptops | Equivalence partitioning | Low | Store is open on the home page. Laptops is selected in the category menu. | 1. Select Home in the top menu. | Starting page: home page, Laptops | The home page opens. |
| TC-8 | Home opens the home page from page 2 of all products | Equivalence partitioning | Low | Store is open on the home page with no category selected. Next has been selected to show page 2. | 1. Select Home in the top menu. | Starting page: page 2 of all products | The home page opens. |
| TC-9 | Logo clears the category filter and shows page 1 | Positive | High | Store is open on the home page with no category selected. | 1. Note the products the grid shows (reference set).<br>2. Select Laptops in the category menu.<br>3. Select the PRODUCT STORE logo.<br>4. Compare the grid with the reference set. | Starting page: home page, Laptops | The grid shows all products with no category selected, starting at page 1: the same products as the reference set. |
| TC-10 | Home returns from page 2 to page 1 of all products | Positive | High | Store is open on the home page with no category selected. | 1. Note the products page 1 shows (reference set).<br>2. Select Next.<br>3. Select Home in the top menu.<br>4. Compare the grid with the reference set. | Starting page: page 2 of all products | The grid shows all products with no category selected, starting at page 1: the same products as the reference set. |
| TC-11 | Logo can be reached with Tab and selected with Enter | Positive | High | Store is open. The product page for "Samsung galaxy s6" is open. Keyboard only, no mouse. | 1. Press Tab until the PRODUCT STORE logo has focus.<br>2. Press Enter. | Product: Samsung galaxy s6 | The logo receives focus, and pressing Enter opens the home page. |
| TC-12 | Home can be reached with Tab and selected with Enter | Positive | High | Store is open. The cart page is open. Keyboard only, no mouse. | 1. Press Tab until Home has focus.<br>2. Press Enter. | Starting page: cart page | Home receives focus, and pressing Enter opens the home page. |

**Summary:** "12 test cases: 12 positive, 0 negative, 0 boundary."

Notes:
- The story states no negative or boundary rules, so there are no negative or boundary cases.
- "From any page" is tested with the four starting pages in the story's Test data. Other pages are not covered until the story lists them (analysis finding 1).
- Open gaps from the analysis that these cases do not test: pop-up forms that are open, login state after returning home, page reload and scroll position.

---

## Review (24 December 2026)

Reviewed against: [docs/stories/FR-1.2-home-navigation.md](../stories/FR-1.2-home-navigation.md)

**Verdict:** Approved with changes: all four criteria are covered and the expected results match the story, but two cases hid test steps in their preconditions.

**Findings:**

| # | Test case | Area | Severity | Issue | Suggested fix |
|---|---|---|---|---|---|
| 1 | TC-9 | Quality | Major | Preconditions "Note which products the grid shows with no category selected (reference set). Then select Laptops.": an action and the observation the result depends on are hidden in the preconditions, so they aren't numbered steps that can be followed and reported. | Move the noting and the Laptops selection into numbered steps. (Fixed) |
| 2 | TC-10 | Quality | Major | Preconditions "Note which products page 1 shows (reference set). Then select Next to show page 2.": same problem as finding 1. | Move the noting and Next into numbered steps. (Fixed) |
| 3 | TC-1 to TC-8 | Expected results | Suggestion | "The home page opens.": observable, but the case doesn't say what identifies the home page. | Add the home page web address as a check once the test environment address is known. |
| 4 | TC-1 to TC-8 | Story gap | Story gap | AC1 and AC2 "from any page": the story doesn't list the pages, so the set covers only the four starting pages in its Test data. | Product owner to list the pages in scope. |
| 5 | All | Story gap | Story gap | The story gives only positive rules, so the set has no negative cases. | Product owner to state any negative behaviour (for example, with a pop-up form open). |

**Coverage check:** AC1 -> TC-1, TC-2, TC-3, TC-4 | AC2 -> TC-5, TC-6, TC-7, TC-8 | AC3 -> TC-9, TC-10 | AC4 -> TC-11, TC-12

**What is good:**
- Both the logo and Home are tested from every starting page in the story's Test data.
- TC-9 and TC-10 compare against a reference set rather than assuming which products appear on page 1, so they don't invent results.
- Keyboard access is tested separately for the logo and for Home.

**Summary:** "Critical 0, Major 2, Minor 0."

**Changes applied:**
- TC-9: preconditions "Store is open on the home page. Note which products the grid shows with no category selected (reference set). Then select Laptops." -> "Store is open on the home page with no category selected."; steps "1. Select the PRODUCT STORE logo. 2. Compare the grid with the reference set." -> "1. Note the products the grid shows (reference set). 2. Select Laptops in the category menu. 3. Select the PRODUCT STORE logo. 4. Compare the grid with the reference set."
- TC-10: preconditions "Store is open on the home page with no category selected. Note which products page 1 shows (reference set). Then select Next to show page 2." -> "Store is open on the home page with no category selected."; steps "1. Select Home in the top menu. 2. Compare the grid with the reference set." -> "1. Note the products page 1 shows (reference set). 2. Select Next. 3. Select Home in the top menu. 4. Compare the grid with the reference set."
