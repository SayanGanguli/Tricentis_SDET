# Registration manual test cases

**Application:** [Tricentis Demo Web Shop](https://demowebshop.tricentis.com/register)  
**Execution type:** Manual  
**Status:** Not run

## Test data and mailbox

- Use a unique, unpredictable test alias ending in `@yopmail.com`, for example `sdet<random-digits>@yopmail.com`.
- Use the exact same address on the registration form and when opening the YOPmail inbox.
- YOPmail inboxes are public and have no password. Use only non-sensitive test data and a disposable password.
- The mailbox provider is YOPmail to match the required `@yopmail.com` address.

## Test cases

### REG-001 — Register with valid details

**Type:** Positive  
**Preconditions:** The test email address has not already been registered.

1. Open the registration page.
2. Enter valid first and last names, the unique `@yopmail.com` address, and a password that meets the form's requirements.
3. Enter the same password in the confirmation field and submit the form.

**Expected result:** Registration succeeds and the page displays the account-creation confirmation.

### REG-002 — Receive the account-creation confirmation email

**Type:** Positive  
**Preconditions:** REG-001 completed successfully; the Yopmail inbox for the exact registration address is open.

1. Refresh the inbox and check for new messages for up to five minutes after registration.
2. Open the message that confirms account creation.
3. Verify that the message is addressed to the exact email used in REG-001 and refers to the new account.

**Expected result:** The account-creation confirmation email arrives in the matching Yopmail inbox within five minutes. If it does not arrive, record the case as failed and capture the registration address, submission time, and any on-page result.

### REG-003 — Reject an address outside the required domain

**Type:** Negative  
**Preconditions:** None.

1. Open the registration page and complete all required fields with otherwise valid data.
2. Enter an address using a different domain, such as `sdet@example.com`, and submit.

**Expected result:** Registration is rejected with a clear validation message; no account is created.

### REG-004 — Reject a lookalike domain

**Type:** Negative  
**Preconditions:** None.

1. Complete all required fields with otherwise valid data.
2. Enter an address such as `sdet@yopmail.com.example` and submit.

**Expected result:** Registration is rejected because the address does not end with the exact `@yopmail.com` domain; no account is created.

### REG-005 — Validate required registration fields

**Type:** Negative  
**Preconditions:** None.

1. Open the registration page and leave one or more required fields blank.
2. Submit the form.

**Expected result:** The form identifies each missing required field and does not create an account.

### REG-006 — Reject mismatched passwords

**Type:** Negative  
**Preconditions:** None.

1. Complete the required personal details with an unused `@yopmail.com` address.
2. Enter different values in the password and confirmation fields, then submit.

**Expected result:** Registration is rejected with a password-mismatch message; no account is created.

### REG-007 — Reject an already-registered address

**Type:** Negative  
**Preconditions:** REG-001 completed successfully using the test address.

1. Open the registration page again.
2. Enter valid details and the same email address used in REG-001.
3. Submit the form.

**Expected result:** A second account is not created; the page explains that the email address is already registered.
