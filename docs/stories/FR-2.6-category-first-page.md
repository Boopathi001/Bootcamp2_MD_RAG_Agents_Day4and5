# FR-2.6: Start a category at its first page
Module: Product listing and paging
PRD section: 7.1 Storefront and browsing (derived from US-03 and US-05; to be confirmed by the product owner)

As a shopper, I want a category to open at its first page, so that I don't land on an empty or partial page.

## Acceptance criteria
AC1. Selecting a category always shows that category's first page, whichever page I was on.
AC2. From page 2 of all products, selecting Phones shows all 7 phones.
AC3. After AC2, neither Next nor Previous is shown.

## Test data
- Start on page 2 of all products (6 products)
- Phones (7 products, 1 page)

## Messages
- None

## Out of scope
- Remembering the page I was on in another category
