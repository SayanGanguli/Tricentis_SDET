# GitHub Copilot Instructions

## 1. Project Context

This project is an AI-powered test automation framework built using:

- Playwright
- TypeScript
- Page Object Model (POM)
- MCP-based AI agents
- Jenkins for CI/CD execution

The framework must be scalable, maintainable, reusable, modular, and suitable for enterprise-level test automation.

## 2. Mandatory Rules

- Always inspect the existing project structure before making changes.
- Read the root `AGENTS.md` file if it exists.
- Follow existing coding conventions and architectural decisions.
- Never introduce a new library or dependency without a valid reason.
- Never duplicate existing functionality.
- Prefer reusable methods over repeated implementation.
- Do not modify unrelated files.
- Do not delete existing functionality unless explicitly requested.
- Never assume a file or directory exists; verify it first.
- Explain the purpose of significant changes.

## 3. Technology Standards

- Use TypeScript for all automation code.
- Use Playwright Test as the automation execution framework.
- Use async/await consistently.
- Enable strict TypeScript practices.
- Avoid `any` unless absolutely necessary and documented.
- Use environment variables for configuration and sensitive values.
- Never hardcode credentials, tokens, or environment-specific URLs.

## 4. Page Object Model (POM)

- Maintain a clear separation between page objects and test specifications.
- Each application page or logical component should have an appropriate Page Object.
- Page classes should contain locators and reusable page interaction methods.
- Keep assertions primarily in test specifications unless an existing project convention requires otherwise.
- Avoid duplicating locators and interaction logic.
- Use meaningful class, method, and locator names.
- Keep constructors and initialization consistent with the existing framework.

### Locator Priority

Use locatorFactory.ts file to generate new locators.

Avoid brittle selectors and unnecessary positional locators.

## 5. Test Automation Standards

- Create independent and repeatable tests.
- Use descriptive test names.
- Cover positive, negative, boundary, and edge-case scenarios.
- Keep test data separate from test logic.
- Avoid dependencies between test cases.
- Ensure proper setup and teardown.
- Use Playwright assertions rather than arbitrary waits.
- Do not use `page.waitForTimeout()` unless there is a documented technical justification.
- Do not weaken assertions to make tests pass.

## 6. Project Architecture

Respect the existing directory structure.

Before creating a new file:

1. Inspect the relevant directory.
2. Check whether similar functionality already exists.
3. Reuse existing utilities and components where possible.
4. Create a new file only when necessary.

Maintain separation between:

- Test specifications
- Page Objects
- Test data
- Fixtures
- Utilities
- Configuration
- Reports
- Agent prompts
- Requirements and test plans

Do not arbitrarily change established directory names or architectural boundaries.

## 7. MCP Agent Responsibilities

The framework follows this agent execution workflow:

**Planner → Generator → Implementer → Healer**

Each agent must respect its assigned responsibility.

### Planner
- Analyze requirement documents and application functionality.
- Identify complete user flows, scenarios, and edge cases.
- Create scenario-based Markdown test plans.
- Preserve the exact original user prompt and instructions in the designated prompt history directory.

### Generator
- Read approved Planner test plans.
- Generate Playwright Test specifications using TypeScript.
- Follow the existing project architecture.
- Reuse the expected Page Object interfaces.
- Avoid duplicating test logic.

### Implementer
- Own Page Object Model implementation.
- Create and maintain page classes, locators, and reusable methods.
- Integrate generated test specifications with the framework.
- Maintain consistency with existing utilities and fixtures.

### Reporter
- Analyze execution results.
- Generate clear and traceable test execution reports.
- Distinguish passed, failed, skipped, and other relevant outcomes.
- Preserve failure details and supporting evidence.

### Healer
- Diagnose flaky tests and automation failures.
- Analyze Playwright traces, screenshots, logs, and Jenkins execution results.
- Identify the actual root cause before modifying code.
- Apply minimal, targeted fixes.
- Validate fixes through repeated execution where appropriate.
- Never hide failures or weaken assertions.

Agents must not perform another agent's responsibilities unless explicitly instructed.

## 8. Jenkins and CI/CD Compatibility

- Ensure tests can execute in headless CI environments.
- Avoid dependencies on local machine configuration.
- Support environment-based configuration.
- Preserve useful execution logs and reports.
- Ensure failure exit codes are propagated correctly.
- Keep local and Jenkins execution behavior consistent.
- Do not introduce machine-specific paths.

## 9. Error Handling and Logging

- Use meaningful error messages.
- Preserve the original error context.
- Avoid swallowing exceptions.
- Log relevant diagnostic information.
- Capture screenshots and traces for failures when configured.
- Do not expose credentials or sensitive information in logs.

## 10. Code Quality

- Follow consistent naming conventions.
- Use meaningful variable, class, method, and file names.
- Keep methods focused on a single responsibility.
- Avoid unnecessary complexity.
- Remove unused imports and dead code.
- Maintain readable and maintainable code.
- Add comments only when they clarify non-obvious logic.

## 11. Validation Before Completion

After making changes:

1. Review all modified files.
2. Check TypeScript compilation.
3. Run relevant linting or formatting commands if configured.
4. Execute the affected tests where possible.
5. Verify that existing functionality is not broken.
6. Report any validation that could not be completed.

Never claim that code is working unless it has been validated.

## 12. Copilot Response Expectations

For every implementation task:

1. Briefly explain the proposed approach.
2. Identify the files that need to be created or modified.
3. Follow the existing project architecture.
4. Provide complete implementation changes.
5. Explain important design decisions.
6. Provide the validation commands and results.

Do not make assumptions about the framework structure. Inspect the repository first.

## 13. Final Principle

**Preserve the existing architecture. Prefer reuse over duplication. Make minimal, reliable, testable changes.**

All generated code must align with the project's Playwright, TypeScript, POM, MCP agent, and Jenkins architecture.