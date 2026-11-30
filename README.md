# Tricentis SDET

Playwright and TypeScript test automation project.

## Development

Install dependencies with `npm install`, then run:

- `npm test` to run the Playwright suite.
- `npm run test:headed` or `npm run test:ui` for interactive test runs.
- `npm run test:report` to open the latest HTML report.
- `npm run lint` to check TypeScript and Playwright test code.
- `npm run lint:fix` to apply safe ESLint fixes.
- `npm run format` to format supported project files with Prettier.
- `npm run format:check` to check formatting without changing files.
- `npm run mcp:start` to start the custom MCP server over stdio.

Copy `.env.example` to `.env` when setting up the project. Set `BASE_URL` there to configure the application URL. The local `.env` file is ignored by Git.

## Project layout

- `requirements/` contains feature requirements.
- `src/tests/` contains Playwright specifications.
- `src/pages/` and `src/locators/` contain page objects and locators.
- `src/fixtures/` and `src/test-data/` contain shared fixtures and test data.
- `src/agents/`, `src/mcp/`, `src/prompts/`, `src/services/`, `src/utils/`, and `src/types/` contain framework modules.
- `custom-mcp-server/` contains the custom MCP server.
- `config/` contains environment and framework configuration.
- `custom-mcp-server/` contains the stdio MCP server and its tools.
- `scripts/` contains project automation scripts.
- `artifacts/`, `logs/`, `test-results/`, `playwright-report/`, and `ai-reports/` are generated-output locations.

Use kebab-case for directory names, PascalCase for class files, and `*.spec.ts` for Playwright test files.
