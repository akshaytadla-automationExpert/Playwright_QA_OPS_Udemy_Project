Feature: Ecommerce validations

  @Regression
  Scenario: Placing the order
    Given a login to Ecommerce application with "automation@demo.com" and "Demo@123"
    When Add "ZARA COAT 4" to cart
    Then Verify "ZARA COAT 3" is displayed in the cart
    When Enter valid details and Place the Order
    Then Verify order is present in the OrderHistory page


  @Validation
  Scenario Outline: Incorrect login
    Given a login to Ecommerce2 application with "<username>" and "<password>"
    Then Verify Error message is displayed

  Examples:
    | username                | password   |
    | automation23@demo.com   | Demo@1234  |
    | hello@demo.com          | Hello@1234 |

#Parameterization, parallel, html, rerun failed test cases