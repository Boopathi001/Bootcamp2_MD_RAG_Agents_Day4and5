# Test cases: FR-1.4 Show the category menu

Story file: [docs/stories/FR-1.4-category-menu.md](../stories/FR-1.4-category-menu.md)
Analysis: [docs/analysis/FR-1.4-category-menu.md](../analysis/FR-1.4-category-menu.md)
Written: 24 December 2026

**Coverage:** AC1 -> TC-1 | AC2 -> TC-2 | AC3 -> TC-3, TC-4, TC-5

**Test cases:**

| ID | Title | Technique | Priority | Preconditions | Steps | Test data | Expected result |
|---|---|---|---|---|---|---|---|
| TC-1 | Category menu is headed "CATEGORIES" | Positive | High | Store is open in a supported browser. | 1. Open the home page.<br>2. Find the category menu. | Heading: CATEGORIES | The home page shows a menu headed "CATEGORIES". |
| TC-2 | Categories are listed in the stated order | Positive | High | Store is open in a supported browser. | 1. Open the home page.<br>2. Read the entries in the category menu from first to last. | Categories: Phones, Laptops, Monitors | The menu lists Phones, Laptops and Monitors, in that order. |
| TC-3 | Phones can be reached with Tab and selected with Enter | Positive | High | Store is open on the home page. Keyboard only, no mouse. | 1. Press Tab until Phones has focus.<br>2. Press Enter. | Category: Phones | Phones receives focus, and pressing Enter selects Phones: the grid changes to the same view as selecting Phones with the mouse. |
| TC-4 | Laptops can be reached with Tab and selected with Enter | Equivalence partitioning | Low | Store is open on the home page. Keyboard only, no mouse. | 1. Press Tab until Laptops has focus.<br>2. Press Enter. | Category: Laptops | Laptops receives focus, and pressing Enter selects Laptops: the grid changes to the same view as selecting Laptops with the mouse. |
| TC-5 | Monitors can be reached with Tab and selected with Enter | Equivalence partitioning | Low | Store is open on the home page. Keyboard only, no mouse. | 1. Press Tab until Monitors has focus.<br>2. Press Enter. | Category: Monitors | Monitors receives focus, and pressing Enter selects Monitors: the grid changes to the same view as selecting Monitors with the mouse. |

**Summary:** "5 test cases: 5 positive, 0 negative, 0 boundary."

Notes:
- What the grid shows after a category is selected belongs to FR-2.3 and is not checked here.
- Open gaps from the analysis that these cases do not test: whether the menu appears on other pages, whether the three categories are the only entries, layout at 360 px.

---

## Review (24 December 2026)

Reviewed against: [docs/stories/FR-1.4-category-menu.md](../stories/FR-1.4-category-menu.md)

**Verdict:** Approved with changes: all three criteria are covered, but the keyboard cases had an expected result a tester couldn't observe.

**Findings:**

| # | Test case | Area | Severity | Issue | Suggested fix |
|---|---|---|---|---|---|
| 1 | TC-3, TC-4, TC-5 | Expected results | Major | "pressing Enter selects it": doesn't say what the tester sees when a category is selected, so pass or fail depends on judgement. | State an observable result: the grid changes to the same view as selecting the category with the mouse. (Fixed) |
| 2 | TC-1 | Test data | Suggestion | "Heading: CATEGORIES": doesn't say whether the check is case-sensitive. | State whether upper case is required. |
| 3 | TC-3 to TC-5 | Story gap | Story gap | AC3 "selected with Enter": the story doesn't say what a selected category looks like. The fix uses mouse selection as the reference. | Product owner to state the visible result of selecting a category, or point to FR-2.3. |
| 4 | All | Story gap | Story gap | AC2 "The menu lists Phones, Laptops and Monitors, in that order." says nothing about other entries, and the story has no negative rules, so the set has no negative cases. | Product owner to state whether the menu must contain only these three entries. |

**Coverage check:** AC1 -> TC-1 | AC2 -> TC-2 | AC3 -> TC-3, TC-4, TC-5

**What is good:**
- Each criterion maps to clearly named cases, and the Coverage line matches the table.
- The order check uses the exact list and order from the story.
- Keyboard access is checked for every category, not just one.

**Summary:** "Critical 0, Major 1, Minor 0."

**Changes applied:**
- TC-3: "Phones receives focus, and pressing Enter selects it." -> "Phones receives focus, and pressing Enter selects Phones: the grid changes to the same view as selecting Phones with the mouse."
- TC-4: "Laptops receives focus, and pressing Enter selects it." -> "Laptops receives focus, and pressing Enter selects Laptops: the grid changes to the same view as selecting Laptops with the mouse."
- TC-5: "Monitors receives focus, and pressing Enter selects it." -> "Monitors receives focus, and pressing Enter selects Monitors: the grid changes to the same view as selecting Monitors with the mouse."
