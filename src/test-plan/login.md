# Login Test Plan

## Source

- Requirement: `requirements/login/TC-LOGIN-001-login.md`
- Manual test cases: LOG-001 through LOG-004
- Application: Tricentis Demo Web Shop login page
- Execution scope: Login module only

## Preconditions and Test Data

- Use a registered test account for positive and registered-account negative scenarios.
- Use a disposable email address ending in `@yopmail.com`.
- Do not use personal credentials.
- Retain the registered email address and disposable password created through the separate registration flow.
- Use an unused `@yopmail.com` address for the unregistered-email scenario.
- Use a deliberately incorrect password for the incorrect-password scenario.

## Scenarios

### LOGIN-001 - Login with valid registered credentials

- **Objective:** Verify that a registered customer can sign in with the correct email address and password.
- **Preconditions:** A test account has been registered successfully.
- **Test data:** Registered `@yopmail.com` email address and its correct disposable password.
- **Priority:** High
- **Scenario type:** Positive
- **Test steps:**
  1. Open the login page.
  2. Enter the registered email address.
  3. Enter the correct password.
  4. Submit the login form.
- **Expected results:**
  - Login succeeds.
  - The customer is shown as signed in.
  - Account-only navigation or account details are available.
- **Source:** LOG-001

### LOGIN-002 - Reject login with an incorrect password

- **Objective:** Verify that a registered email address cannot authenticate with an incorrect password.
- **Preconditions:** A registered test account is available.
- **Test data:** Registered `@yopmail.com` email address and an incorrect password.
- **Priority:** High
- **Scenario type:** Negative
- **Test steps:**
  1. Open the login page.
  2. Enter the registered email address.
  3. Enter an incorrect password.
  4. Submit the login form.
- **Expected results:**
  - Login is rejected.
  - A clear error message is displayed.
  - The customer remains signed out.
- **Source:** LOG-002

### LOGIN-003 - Reject login with an unregistered email address

- **Objective:** Verify that an address not registered with the application cannot create an authenticated session.
- **Preconditions:** An unused address ending in `@yopmail.com` is available.
- **Test data:** Unused `@yopmail.com` email address and a password value.
- **Priority:** High
- **Scenario type:** Negative
- **Test steps:**
  1. Open the login page.
  2. Enter the unused email address.
  3. Enter a password.
  4. Submit the login form.
- **Expected results:**
  - Login is rejected.
  - A clear error message is displayed.
  - No authenticated session is created.
- **Source:** LOG-003

### LOGIN-004 - Reject submission when both login fields are blank

- **Objective:** Verify that blank email and password fields do not allow login submission.
- **Preconditions:** None.
- **Test data:** Email field: blank; password field: blank.
- **Priority:** High
- **Scenario type:** Field validation / Negative
- **Test steps:**
  1. Open the login page.
  2. Leave both login fields blank.
  3. Submit the login form.
- **Expected results:**
  - Submission is rejected.
  - Appropriate validation feedback is displayed for the blank fields.
  - The customer remains signed out.
- **Source:** LOG-004

### LOGIN-005 - Reject submission when the email field is blank

- **Objective:** Verify that login cannot proceed when the email field is missing.
- **Preconditions:** None.
- **Test data:** Email field: blank; password field: a non-blank password value.
- **Priority:** High
- **Scenario type:** Field validation / Negative
- **Test steps:**
  1. Open the login page.
  2. Leave the email field blank.
  3. Enter a non-blank password.
  4. Submit the login form.
- **Expected results:**
  - Submission is rejected.
  - Appropriate validation feedback is displayed for the missing email.
  - The customer remains signed out.
- **Source:** LOG-004

### LOGIN-006 - Reject submission when the password field is blank

- **Objective:** Verify that login cannot proceed when the password field is missing.
- **Preconditions:** None.
- **Test data:** Email field: a non-blank email address; password field: blank.
- **Priority:** High
- **Scenario type:** Field validation / Negative
- **Test steps:**
  1. Open the login page.
  2. Enter a non-blank email address.
  3. Leave the password field blank.
  4. Submit the login form.
- **Expected results:**
  - Submission is rejected.
  - Appropriate validation feedback is displayed for the missing password.
  - The customer remains signed out.
- **Source:** LOG-004

## Requirement Gaps

- Exact validation messages and field-level error behavior are not specified.
- Exact selectors are not specified.
- The exact account details or account-only navigation state is not named.
- The requirement does not define lockout, retry, rate limiting, remember-me, session timeout, or password recovery behavior.
