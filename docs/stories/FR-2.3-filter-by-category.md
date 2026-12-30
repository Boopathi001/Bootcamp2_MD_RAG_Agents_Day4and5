# FR-2.3: Filter products by category
Module: Product listing and paging
PRD section: 7.1 Storefront and browsing (US-03)

As a shopper, I want to browse by type of device, so that I only see products I'm interested in.

## Acceptance criteria
AC1. Selecting Phones shows exactly 7 products, all of them phones.
AC2. Selecting Laptops shows exactly 6 products, all of them laptops.
AC3. Selecting Monitors shows exactly 2 products: Apple monitor 24 and ASUS Full HD.
AC4. Selecting a category does not reload the page; only the grid changes.
AC5. Selecting Home or the PRODUCT STORE logo shows all 15 products again.
AC6. Screen readers announce that the grid has changed.

## Test data
- Phones (7): Samsung galaxy s6, Nokia lumia 1520, Nexus 6, Samsung galaxy s7, Iphone 6 32gb, Sony xperia z5, HTC One M9
- Laptops (6): Sony vaio i5, Sony vaio i7, MacBook air, Dell i7 8gb, 2017 Dell 15.6 Inch, MacBook Pro
- Monitors (2): Apple monitor 24, ASUS Full HD

## Messages
- None

## Out of scope
- Search, sorting and any filter other than category (release 3)
- Highlighting the selected category in the menu
