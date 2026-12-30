Feature: catalogue

  # FR-2.4 TC-4
  @TC-007 @smoke
  Scenario: First page of all products shows 9 products
    Given the shopper is on the home page
    Then the expected number of products is shown

  # FR-2.4 TC-5, TC-6
  @TC-008 @smoke
  Scenario: Next shows the remaining products
    Given the shopper is on the home page
    And the shopper has noted the products on the page
    When the shopper goes to the next page
    Then the expected number of products is shown
    And none of the noted products are shown

  # FR-1.4 TC-3
  @TC-009 @regression
  Scenario: A category can be selected with the keyboard
    Given the shopper is on the home page
    When the shopper selects the "Phones" category with the keyboard
    Then only the expected products are shown

  # Known defect (FR-2.5 TC-2): the live store shows Previous on page 1.
  @TC-010 @regression @negative @wip
  Scenario: Previous is not offered on the first page
    Given the shopper is on the home page
    Then the Previous button is not shown

  # Known defect (FR-2.4 TC-7): Previous does not return to the same 9 products.
  @TC-011 @regression @wip
  Scenario: Previous returns to the first page of products
    Given the shopper is on the home page
    And the shopper has noted the products on the page
    When the shopper goes to the next page
    And the shopper goes to the previous page
    Then the noted products are shown again

  # Known defect (FR-2.5 TC-5): the live store shows paging controls for a one-page category.
  @TC-012 @regression @negative @wip
  Scenario: A one-page category has no paging controls
    Given the shopper is on the home page
    When the shopper selects the "Phones" category
    Then the Previous button is not shown
    And the Next button is not shown

  # FR-2.5 TC-1
  @TC-013 @regression
  Scenario: Next is offered on the first page
    Given the shopper is on the home page
    Then the Next button is shown
