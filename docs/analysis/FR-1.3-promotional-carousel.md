# QA readiness analysis: FR-1.3

Story file: [docs/stories/FR-1.3-promotional-carousel.md](../stories/FR-1.3-promotional-carousel.md)
PRD section: 7.1 Storefront and browsing (US-02)
Analysed: 24 December 2026

FR-1.3 | See promotions in a carousel | 9 acceptance criteria

**Story:** FR-1.3 See promotions in a carousel

**Verdict:** Needs clarification

**Findings:**

| # | Criterion | Check | Issue | Suggested fix |
|---|---|---|---|---|
| 1 | AC1 | All | No issues. "The carousel contains exactly 3 slides." | None |
| 2 | AC2 | Complete | "moves to the next slide on its own": no time is given, so a tester can't tell how long to wait before failing the test. | State how long each slide stays on screen. |
| 3 | AC2 | Missing | "moves to the next slide on its own": the story doesn't say what happens after slide 3, or whether automatic movement stops while the pointer or keyboard focus is on the carousel. | State the behaviour after the last slide and on hover or focus. |
| 4 | AC3 | Complete | "on slide 3 it shows slide 1": PRD US-02 mentions next and previous arrows but doesn't say the carousel loops. The source of this rule isn't confirmed. | Ask the product owner to confirm the looping behaviour. |
| 5 | AC4 | Complete | "on slide 1 it shows slide 3": same as finding 4. Looping isn't in the PRD. | As finding 4. |
| 6 | AC5 | Clear | "the indicator for the visible slide is highlighted": "highlighted" isn't defined, visually or for assistive technology. | State how the active indicator is distinguished, both visually and programmatically. |
| 7 | AC6 | All | No issues. "Selecting an indicator shows that indicator's slide." | None |
| 8 | AC7 | Complete | "can be used with the keyboard alone": the keys aren't stated (Tab and Enter, arrow keys, or both). | State the keys that operate the arrows and indicators. |
| 9 | AC7 | Complete | "each has an accessible name": the names aren't given, so a tester can check that a name exists but not that it's correct. | State the accessible name for each arrow and indicator. |
| 10 | AC8 | Complete | "I can pause the automatic movement of the slides.": the story doesn't say how (a button, hover, focus), what the control is called, or how to resume. PRD US-02 doesn't mention pausing. | State the pause method, the control's label and how to resume, and confirm the requirement with the product owner. |
| 11 | AC9 | Complete | "Every slide image has alternative text.": the text isn't given. Test data says it is "to be supplied by the business". A tester can only check that some text is present. | Supply the alternative text for each slide. |
| 12 | Story (all) | Missing | The story never says how the carousel appears on narrow screens. PRD section 9 requires the site to be usable from 360 px. | State the expected carousel behaviour at 360 px, or confirm FR-1.1 covers it. |

**Missing test data:**
- The 3 slide images and their order
- Alternative text for each slide image
- How long each slide stays on screen
- Accessible names for the previous arrow, next arrow and each indicator
- The label of the pause control

**Open questions:**
1. How long does each slide stay on screen before moving on?
2. Does the carousel loop from slide 3 to slide 1, both automatically and with the arrows?
3. Does automatic movement stop on hover or keyboard focus?
4. How is the active indicator shown, visually and to screen readers?
5. Which keys operate the arrows and indicators?
6. How does a shopper pause and resume the carousel, and what is the pause control called?
7. Who supplies the slide images and their alternative text, and when?

**Summary:** "9 criteria checked, 7 unclear."
