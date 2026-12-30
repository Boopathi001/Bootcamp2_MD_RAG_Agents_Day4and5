# FR-2.4: Show the catalogue in pages of up to 9 products
Module: Product listing and paging
PRD section: 7.1 Storefront and browsing (US-05)

As a shopper, I want the catalogue split into pages, so that the grid stays easy to scan.

## Acceptance criteria
AC1. No page of the grid shows more than 9 products.
AC2. With no category selected, page 1 shows 9 products.
AC3. Selecting Next on page 1 shows page 2 with the remaining 6 products, none of which were on page 1.
AC4. Selecting Previous on page 2 shows the same 9 products as page 1.
AC5. Paging through every page shows each of the 15 launch products exactly once.

## Test data
- Launch catalogue, PRD section 8: 15 products = page 1 (9) + page 2 (6)
- Product order on each page: to be confirmed by the product owner

## Messages
- None

## Out of scope
- Changing the number of products per page
- Jumping to a page by number
