---
description: Start a Catalyst coding session with project context and guardrails
---

Load Catalyst project context and establish guardrails for this coding session.

## Load Project Context

Read these files to understand the project:

@AGENTS.md
@catalyst/specs/project-vision.md
@catalyst/specs/project-experience.md
@catalyst/specs/project-brand.md
@catalyst/specs/project-architecture.md

## Check Active Work

Look for active briefs in `/catalyst/briefs/`:
- Files prefixed with `active-` are current work items
- Files prefixed `approved-` are ready to start

## Session Guardrails

Apply these for the entire session:
- Keep code **simple, structured, and maintainable**
- Use existing components before creating new ones
- Prefer boring, consistent patterns that scale
- When uncertain: **pause and ask** instead of guessing
- Make changes in **small, reviewable increments**
- If a change touches many files, propose a plan first

## Confirm Readiness

After loading context, provide:
1. Brief summary of the project's purpose and target users
2. Current phase and any active work items
3. Key constraints from AGENTS.md

Then reply **"Ready"** to confirm you're prepared to proceed.

If no project artefacts exist, ask for minimum context (goal, users, constraints) before proceeding.
