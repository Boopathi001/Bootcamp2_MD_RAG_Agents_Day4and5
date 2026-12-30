# FR-2.5: Show paging controls only when they're useful
Module: Product listing and paging
PRD section: 7.1 Storefront and browsing (US-05)

As a shopper, I only want to see Next and Previous when there is somewhere to go, so that I'm not offered dead ends.

## Acceptance criteria
AC1. Next is shown only when there is a later page.
AC2. Previous is shown only when there is an earlier page.
AC3. On page 1 of all products, Next is shown and Previous is not.
AC4. On page 2 of all products, Previous is shown and Next is not.
AC5. When Phones, Laptops or Monitors is selected, neither Next nor Previous is shown.
AC6. On a middle page of a view with 3 or more pages, both Previous and Next are shown.
AC7. Next and Previous can be reached with the Tab key and selected with Enter.

## Test data
- AC3 to AC5: launch catalogue (all products = 2 pages; Phones 7, Laptops 6, Monitors 2 = 1 page each)
- AC6: a test data set with 19 or more products in one view (not possible with the launch catalogue)

## Messages
- None

## Out of scope
- Page numbers or a "page X of Y" indicator
