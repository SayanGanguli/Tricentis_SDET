# Login manual test cases

**Application:** [Tricentis Demo Web Shop](https://demowebshop.tricentis.com/login)  
**Execution type:** Manual  
**Status:** Not run

## Preconditions and test data

- Complete REG-001 in [registration-requirements.md](../registration/registration-requirements.md) and retain its email address and disposable password.
- Use the same `@yopmail.com` address and password for the positive login case.
- Do not use personal credentials.

## Test cases

### LOG-001 — Log in with valid credentials

**Type:** Positive  
**Preconditions:** A test account has been registered successfully.

1. Open the login page.
2. Enter the registered email address and its correct password.
3. Submit the form.

**Expected result:** Login succeeds, the customer is shown as signed in, and account-only navigation or account details are available.

### LOG-002 — Reject an incorrect password

**Type:** Negative  
**Preconditions:** A registered test account is available.

1. Open the login page.
2. Enter the registered email address and an incorrect password.
3. Submit the form.

**Expected result:** Login is rejected with a clear error message, and the customer remains signed out.

### LOG-003 — Reject an unregistered email address

**Type:** Negative  
**Preconditions:** Use an unused address ending in `@yopmail.com`.

1. Open the login page.
2. Enter the unused email address and a password.
3. Submit the form.

**Expected result:** Login is rejected with a clear error message, and no authenticated session is created.

### LOG-004 — Validate missing login fields

**Type:** Negative  
**Preconditions:** None.

1. Open the login page.
2. Leave the email and password blank, then submit.
3. Repeat with only the email blank, then with only the password blank.

**Expected result:** Each submission is rejected with appropriate validation feedback, and the customer remains signed out.
