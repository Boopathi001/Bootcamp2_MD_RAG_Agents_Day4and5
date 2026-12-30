Feature: home

  Background:
    Given the shopper is on the home page

  # FR-1.4 TC-1, TC-2
  @TC-001 @smoke
  Scenario: Category menu lists the categories in order
    Then the category menu is headed "CATEGORIES"
    And the categories are listed in the expected order

  # FR-1.5 TC-5, TC-6, TC-7
  @TC-002 @regression
  Scenario Outline: Footer shows the store contact details
    Then the footer shows the detail "<detail>"

    Examples:
      | detail                     |
      | Address: 2390 El Camino Real |
      | Phone: +440 123456         |
      | Email: demo@blazemeter.com |

  # FR-1.5 TC-8
  @TC-003 @regression
  Scenario: Footer ends with the copyright line
    Then the footer ends with "Copyright © Product Store"
