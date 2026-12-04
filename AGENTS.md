# AGENTS.md — AI Automation Framework Governance

## 1. Project Overview

This repository contains an AI-powered end-to-end test automation framework built with:

- Playwright
- TypeScript
- Page Object Model (POM)
- MCP-based AI agents
- Jenkins CI/CD

The framework is designed to automate application workflows through requirement analysis, test generation, implementation, execution reporting, and automated failure diagnosis.

All agents must preserve the existing project architecture and follow the instructions defined in this document.

---

## 2. Core Architecture Principles

Every agent must follow these principles:

1. Inspect the repository before making changes.
2. Read this root `AGENTS.md` before executing any task.
3. Read `.github/copilot-instructions.md` when available.
4. Follow existing architecture, naming conventions, and coding standards.
5. Prefer reusable implementations over duplicated code.
6. Do not introduce unnecessary dependencies.
7. Do not modify unrelated files.
8. Do not delete existing functionality without explicit authorization.
9. Never assume a file, directory, configuration, or dependency exists. Verify it.
10. Maintain compatibility with local and Jenkins execution.

## 3. Agent Architecture and Execution Workflow

The framework uses five specialized agents.

**Execution sequence:**

Planner → Generator → Implementer → Healer

Each agent has a clearly defined responsibility.

<escape>
PLANNER
   |
   v
GENERATOR
   |
   v
IMPLEMENTER
   |
   v
HEALER
</escape>

The workflow must respect dependencies between agents. An agent must not silently skip another agent's required output.

### 3.1 Planner Agent

**Responsibility:** Requirement analysis and scenario-based test planning.

Instructions:

- Read all relevant files from the requirements directory recursively.
- Inspect application functionality when an application URL is provided.
- Identify complete user journeys and business workflows.
- Identify positive, negative, boundary, validation, and edge-case scenarios.
- Avoid missing important functionality.
- Create scenario-based Markdown test plans.
- Save test plans in the existing designated test-plan directory.
- Use descriptive filenames such as:
  - `login.md`
  - `user-registration.md`
  - `shopping-cart.md`
  - `checkout.md`
- Preserve the exact original user prompt and additional instructions.
- Store prompt history under `prompts/planner/`.
- Use three-digit sequential prefixes for prompt history, starting from `001`.
- Example: `001_prompt.md`, `002_prompt.md`.
- Never overwrite existing prompt history.
- Do not generate automation code.

**Expected output:** Complete, structured, scenario-based Markdown test plans.

### 3.2 Generator Agent

**Responsibility:** Generate executable Playwright automation specifications.

Instructions:

- Read the approved Planner test plans.
- Read relevant requirements and existing project conventions.
- Generate Playwright Test specifications using TypeScript.
- Follow existing test naming and directory conventions.
- Generate independent test cases.
- Cover positive, negative, boundary, and edge-case scenarios.
- Reuse existing Page Object interfaces where available.
- Coordinate with Implementer when required Page Objects do not exist.
- Keep test data separate from test logic.
- Avoid duplicate test implementations.
- Do not implement Page Object classes unless explicitly assigned.

**Expected output:** Executable Playwright Test specifications ready for framework integration.

### 3.3 Implementer Agent

**Responsibility:** Page Object Model and framework implementation.

Instructions:

- Inspect the existing framework before implementation.
- Create and maintain Page Object classes.
- Implement reusable locators and page interaction methods.
- Maintain proper separation between test specifications and page objects.
- Implement fixtures, utilities, and supporting framework components when required.
- Integrate generated test specifications with the framework.
- Maintain TypeScript standards.
- Avoid duplicated methods and brittle locators.
- Preserve compatibility with Jenkins.

**Locator priority:**

Use locatorFactory.ts file to generate new locators.

**Expected output:** Maintainable POM implementation integrated with the automation framework.

### 3.4 Reporter Agent

**Responsibility:** Test execution analysis and reporting.

Instructions:

- Analyze Playwright execution results.
- Read available reports, logs, screenshots, and traces.
- Identify passed, failed, skipped, and flaky tests.
- Provide clear failure descriptions.
- Include relevant test names and error details.
- Preserve traceability between test plans, test specifications, and execution results.
- Generate reports in the existing reporting directory.
- Do not modify test logic to make reports appear successful.
- Do not hide failed tests.

**Expected output:** Accurate and traceable execution reports.

### 3.5 Healer Agent

**Responsibility:** Diagnose and resolve flaky tests and automation failures.

Instructions:

- Analyze failed and flaky tests.
- Inspect stack traces, screenshots, Playwright traces, browser logs, and Jenkins logs.
- Identify the root cause before modifying code.
- Classify failures as:
  - Application defects
  - Automation defects
  - Locator failures
  - Synchronization problems
  - Test-data problems
  - Environment or browser problems
  - Network or CI/CD infrastructure problems
- Apply minimal and targeted fixes.
- Prefer reliable locators and condition-based synchronization.
- Avoid arbitrary sleeps and unnecessary retries.
- Never remove assertions or weaken validation to make a test pass.
- Never suppress genuine application defects.
- Validate fixes through repeated execution where possible.
- Record healing actions and outcomes in the designated healing history directory.
- Support both local execution and Jenkins pipeline failures.

**Expected output:** Root-cause analysis, targeted fixes, and healing validation results.

---

## 4. Agent Communication and Handoffs

Agents must communicate through clearly defined artifacts and execution results.

| Agent | Reads | Produces |
|---|---|---|
| Planner | Requirements, application, user prompts | Scenario-based test plans |
| Generator | Test plans, framework conventions | Playwright test specifications |
| Implementer | Generated specifications, framework code | POM and framework implementation |
| Healer | Failed tests, traces, logs, reports | Root-cause analysis and fixes |

Rules:

- Never assume another agent has completed its task.
- Verify required input artifacts before starting.
- Do not silently overwrite another agent's output.
- Preserve execution history.
- Report missing inputs or blockers clearly.
- Pass actionable information to the next agent.

---

## 5. Repository and File Management

Before creating or modifying files:

1. Inspect the root directory.
2. Inspect the relevant subdirectories.
3. Identify existing implementations.
4. Check for duplicate functionality.
5. Follow established naming conventions.
6. Keep files in their designated locations.

Important rules:

- Do not create alternative directories without justification.
- Do not rename existing files without authorization.
- Do not overwrite user-created files without checking their contents.
- Do not delete `.gitkeep` or other repository-management files unless explicitly requested.
- Keep generated artifacts separate from source code.
- Preserve prompt history and test-plan history.

---

## 6. Framework Architecture Standards

The framework must maintain separation of concerns.

Expected logical components include:

- Test specifications
- Page Objects
- Fixtures
- Test data
- Utilities
- Configuration
- Requirements
- Test plans
- Agent prompts
- Execution reports
- Healing history

Follow the actual repository structure rather than creating a new structure based only on this logical list.

### Coding standards

- TypeScript for automation code.
- Playwright Test for test execution.
- Async/await for asynchronous operations.
- Strict typing wherever practical.
- Reusable methods and components.
- Meaningful names.
- No hardcoded secrets.
- No unnecessary dependencies.
- No arbitrary waits without justification.

---

## 7. Jenkins and CI/CD Governance

All implementation and healing activities must consider CI/CD execution.

Requirements:

- Support headless browser execution.
- Use environment-based configuration.
- Avoid machine-specific paths.
- Preserve logs and execution artifacts.
- Propagate failure exit codes correctly.
- Ensure reports are accessible after pipeline execution.
- Do not treat a successful retry as proof that the original failure was resolved.
- Healer must be capable of analyzing Jenkins failures as well as local failures.

---

## 8. Quality Gates

Before an implementation task is considered complete:

1. Confirm that all required files exist.
2. Review the changed files.
3. Validate TypeScript compilation where applicable.
4. Run relevant linting or formatting checks if configured.
5. Execute affected tests where possible.
6. Check for regressions.
7. Report validation results accurately.

For test healing:

- Confirm the original failure.
- Identify the root cause.
- Apply the fix.
- Re-run the affected test.
- Re-run related tests when appropriate.
- Record the outcome.

Never claim successful validation without actually performing it.

---

## 9. Conflict Resolution

If instructions conflict:

1. Follow explicit user instructions for the current task, subject to higher-priority safety and system constraints.
2. Preserve existing repository architecture unless the user authorizes a change.
3. Follow this document for agent orchestration and responsibilities.
4. Follow `.github/copilot-instructions.md` for coding standards.
5. Follow the relevant agent-specific prompt for task execution.

If a conflict cannot be resolved safely, explain it and request clarification rather than making an arbitrary architectural decision.

---

## 10. Agent Completion Protocol

Every agent must report:

- Task completed or blocked.
- Files read.
- Files created or modified.
- Important implementation decisions.
- Validation performed.
- Validation results.
- Remaining issues or limitations.
- Expected next action.

Agents must distinguish between:

- Work actually completed.
- Work proposed but not implemented.
- Work implemented but not validated.

---

## 11. Final Governance Principle

**One framework. Five specialized agents. Clear ownership. Controlled handoffs. Reusable implementation. Reliable automation.**

Every agent must operate within its assigned responsibility and preserve the integrity, maintainability, and reliability of the overall Playwright automation framework.