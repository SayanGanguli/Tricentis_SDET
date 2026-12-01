# Agent Instructions

## Purpose

This directory contains role-specific instructions for the test-planning and implementation workflow. Read this file before using any role guide.

## Shared working rules

- Treat repository requirements, user instructions, and observed project behavior as the source of truth.
- Inspect relevant files before proposing or changing behavior. Do not invent application rules or test outcomes.
- Keep work scoped to the assigned role and request; preserve existing behavior unless a change is explicitly required.
- Use the root `.env` configuration for the application URL. Never include secrets or personal credentials in source, reports, or examples.
- Use unique `@yopmail.com` test addresses for registration scenarios and verify a confirmation message only in the inbox for that same address. Yopmail inboxes are public; use non-sensitive test data only.
- Report assumptions, blockers, and validation results explicitly. Never claim a test or check passed if it was not run.

## Role guides

- [Planner](.github/agents/planner.agent.md): turn requirements into traceable test plans.
- [Generator](.github/agents/generator.agent.md): create Playwright specifications from approved plans.
- [Implementer](.github/agents/implementer.agent.md): implement approved code changes.
- [Healer](.github/agents/healer.agent.md): diagnose failures and apply evidence-based, minimal fixes.

## Typical workflow

1. The planner identifies scenarios, expected outcomes, dependencies, and open questions.
2. The generator turns approved scenarios into focused Playwright specifications.
3. The implementer wires the specifications into the existing project structure.
4. The healer diagnoses failures without weakening test intent.
5. The reviewer checks the final changes and reports actionable findings.

Roles may be invoked independently when the task does not need the full sequence.
