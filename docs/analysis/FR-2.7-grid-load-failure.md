# QA readiness analysis: FR-2.7

Story file: [docs/stories/FR-2.7-grid-load-failure.md](../stories/FR-2.7-grid-load-failure.md)
PRD section: 9 Non-functional requirements, Reliability (derived; to be confirmed by the product owner)
Analysed: 24 December 2026

FR-2.7 | Tell me when products can't be loaded | 5 acceptance criteria

**Story:** FR-2.7 Tell me when products can't be loaded

**Verdict:** Needs clarification

**Findings:**

| # | Criterion | Check | Issue | Suggested fix |
|---|---|---|---|---|
| 1 | AC1 | Complete | "If loading products fails": the story doesn't say what counts as a failure (no network, an error response from the server, no response) or how long to wait before treating a slow response as a failure. | State the failure types in scope and the time limit. |
| 2 | AC1 | Complete | "PRD section: 9 Non-functional requirements, Reliability (derived; to be confirmed by the product owner)": the PRD asks for "a friendly message" on a failed request, but this story's rule isn't confirmed. | Get the product owner to confirm the story before test design. |
| 3 | AC2 | Clear | "The message says what happened and what to do next.": no exact text is given. The Messages section says "Wording to be confirmed by the product owner" and offers only a suggestion. | Supply the exact message text. |
| 4 | AC2 | Missing | "what to do next": the story doesn't say whether the message includes a control to try again. Out of scope excludes only "Retrying automatically". | State whether a manual try-again control is part of the message. |
| 5 | AC3 | Complete | "Screen readers announce the message.": the screen readers to test with aren't stated. | State the screen readers and browser pairs in scope. |
| 6 | AC4 | Clear | "still work": vague. The story doesn't say which actions in the menus, carousel and footer must succeed. | List the actions that must still succeed while the message is shown. |
| 7 | AC5 | All | No issues. "The items in my cart are unchanged." | None |

**Missing test data:**
- The exact message text
- The failure types to simulate and the time limit for a slow response
- A cart that already contains items, with its expected contents, for AC5
- The screen readers and browser pairs for AC3

**Open questions:**
1. Does the product owner confirm this story?
2. What is the exact message text?
3. Which failures are in scope (offline, server error, no response), and after how long is a slow response treated as a failure?
4. Should the message include a "try again" control?
5. Which actions in the menus, carousel and footer must still work while the message is shown?
6. Which screen readers are in scope?

**Summary:** "5 criteria checked, 4 unclear."
