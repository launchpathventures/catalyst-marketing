---
description: Structured debugging approach for issues
argument-hint: [issue-description]
---

Debug systematically — understand before changing.

## Gather Context

If `$ARGUMENTS` provided, use as the issue description. Otherwise, ask for:
- Exact error message and stack trace
- When does it occur? (build, runtime, specific action)
- Is it reproducible? Recent changes?

## Form Hypotheses

Based on context, form 2–3 specific hypotheses:
- **What might be wrong** — Clear statement
- **Why you suspect this** — Evidence or reasoning
- **How to test it** — Specific check or minimal change

Rank by likelihood. Start with most likely.

## Test Systematically

For each hypothesis:
1. Isolate the issue — smallest reproducible case
2. Make one change at a time
3. Verify — did it fix the issue? Anything else break?
4. Rollback if wrong — undo changes that didn't help

Do not make multiple changes at once.

## Fix and Verify

When you find the fix:
1. Implement the minimal fix
2. Verify the original issue is resolved
3. Check for side effects
4. Explain: what was wrong and why the fix works

## Guardrails

- Do not change code until you understand the problem
- Make the smallest change that fixes the issue
- Don't fix unrelated issues (note them for later)
- If you can't find the issue, ask for more context
