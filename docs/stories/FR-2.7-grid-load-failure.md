# FR-2.7: Tell me when products can't be loaded
Module: Product listing and paging
PRD section: 9 Non-functional requirements, Reliability (derived; to be confirmed by the product owner)

As a shopper, I want to be told when products can't be loaded, so that I'm not left looking at an empty page.

## Acceptance criteria
AC1. If loading products fails when the home page opens, a category is selected, or Next or Previous is selected, a message is shown in place of the product grid.
AC2. The message says what happened and what to do next.
AC3. Screen readers announce the message.
AC4. The menus, carousel and footer still work while the message is shown.
AC5. The items in my cart are unchanged.

## Test data
- Simulate a failure by blocking the catalogue request, stopping the catalogue service in the test environment, or switching the browser to offline mode

## Messages
- Wording to be confirmed by the product owner. Suggested: "We couldn't load the products. Please check your connection and try again." (shown in place of the product grid)

## Out of scope
- Retrying automatically
- Failures when adding to or removing from the cart (covered by the cart stories)
