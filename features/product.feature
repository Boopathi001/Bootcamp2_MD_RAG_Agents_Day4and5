Feature: product

  # FR-2.2 TC-7, TC-8
  @TC-004 @smoke
  Scenario: Product page shows the same name and price as the card
    Given the shopper is on the home page
    When the shopper opens the product by its name
    Then the product page shows the same name and price as the card

  # FR-2.2 TC-1
  @TC-005 @regression
  Scenario: Selecting a product image opens the product page
    Given the shopper is on the home page
    When the shopper opens the product by its image
    Then the product page for that product is shown

  # FR-1.2 TC-5
  @TC-006 @regression
  Scenario: Home returns from a product page to the catalogue
    Given the shopper is on a product page
    When the shopper selects Home
    Then the expected number of products is shown
