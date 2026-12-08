Feature: Ecommerce validations

  @Validation
  Scenario Outline: Incorrect login
    Given a login to Ecommerce2 application with "<username>" and "<password>"
    Then Verify Error message is displayed

  Examples:
    | username                | password   |
    | automation23@demo.com   | Demo@1234  |
    | hello@demo.com          | Hello@1234 |

#Parameterization, parallel, html, rerun failed test cases
