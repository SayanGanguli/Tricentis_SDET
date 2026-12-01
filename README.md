# Tricentis SDET

Playwright and TypeScript test automation project for the [Tricentis Demo Web Shop](https://demowebshop.tricentis.com/).

## Overview

- Playwright test runner configured for headed Google Chrome.
- Environment-based application URL configuration.
- ESLint and Prettier checks.
- A custom stdio MCP server.
- Manual registration and login test cases.

## Prerequisites

- Node.js 20 or newer
- npm
- Google Chrome

## Getting started

Install dependencies and copy the example environment file:

```sh
npm ci
```

```powershell
Copy-Item .env.example .env
```

On macOS or Linux, use `cp .env.example .env` instead. Set `BASE_URL` in `.env` to the target application URL. The default is:

```dotenv
BASE_URL=https://demowebshop.tricentis.com
```

If Google Chrome is not already installed, install the Playwright Chrome channel:

```sh
npx playwright install chrome
```

## Running tests

| Command                     | Description                                       |
| --------------------------- | ------------------------------------------------- |
| `npm test`                  | Run the suite in headed, maximized Google Chrome. |
| `npm run test:headed`       | Run the suite with Chrome visible.                |
| `npm run test:local:chrome` | Run headed, maximized Google Chrome locally.      |
| `npm run test:ui`           | Open Playwright's interactive test runner.        |
| `npm run test:report`       | Open the latest HTML report.                      |

Playwright discovers automated specifications under `src/tests/`. No automated spec files have been added yet; the current registration and login scenarios are documented as manual cases under `requirements/`.

## Quality checks

| Command                | Description                                       |
| ---------------------- | ------------------------------------------------- |
| `npm run lint`         | Check TypeScript and Playwright code with ESLint. |
| `npm run lint:fix`     | Apply available ESLint fixes.                     |
| `npm run format`       | Format supported files with Prettier.             |
| `npm run format:check` | Check formatting without modifying files.         |
| `npx tsc --noEmit`     | Type-check the TypeScript project.                |

## Environment configuration

`config/env.ts` loads and validates `BASE_URL` from the root `.env` file. Do not commit `.env`; it is ignored by Git. Keep `.env.example` up to date when adding required environment variables.

## Manual test cases

- [Registration](requirements/registration/registration-requirements.md): positive and negative registration cases, including account-confirmation email verification.
- [Login](requirements/login/login-requirements.md): positive and negative login cases.

Registration test data uses unique `@yopmail.com` aliases and checks the matching Yopmail inbox. These inboxes are public; use only disposable, non-sensitive test data.

## Custom MCP server

The `custom-mcp-server/` workspace runs over stdio:

```sh
npm run mcp:start
```

Use `npm run mcp:dev` to run it in watch mode. The server currently exposes `get_application_status`, which returns the configured application URL without making a network request.

## Jenkins

The root [Jenkinsfile](Jenkinsfile) installs dependencies, runs lint, formatting, and type checks, then executes the Playwright suite. Jenkins agents must have Google Chrome installed; Linux agents also need Xvfb for headed execution. The pipeline exposes `BASE_URL` as a build parameter and defaults to the public demo site.

## Project structure

```text
AGENTS.md               Parent agent instructions
.github/agents/         Agent role definitions
prompts/                Reusable agent prompts
requirements/           Manual test cases
plans/                  Generated test plans
agent-runner/           Local and Jenkins agent runner
agent-output/           Agent logs and handoff files (gitignored)
mcp-server/             Custom stdio MCP workspace
src/                    Playwright framework source
test-data/              Typed JSON test data
tests/                  Playwright specifications
ci/                     Jenkins pipeline and setup scripts
reports/                HTML and JUnit reports (gitignored)
test-results/           Traces and videos (gitignored)
.auth/                  Authentication state (gitignored)
```

## Conventions

- Use kebab-case for directory names.
- Use PascalCase for class files and `*.spec.ts` for Playwright specifications.
- Keep environment-specific values in `.env`; do not commit secrets or local credentials.

## License

This project is distributed under the MIT License. See [LICENSE](LICENSE).
