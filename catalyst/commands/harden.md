---
description: Pre-promotion hardening checklist for stage transitions
argument-hint: [target-stage]
---

Assess readiness for promotion to the next stage.

## Required Input

Target stage to promote to: MVP, MMP, or PROD

If `$ARGUMENTS` provided, use as target stage. Otherwise, ask.

## Stage Expectations

| Promotion | Focus | Key Concerns |
|-----------|-------|--------------|
| POC → MVP | Real users and data | Auth, database, core paths |
| MVP → MMP | Paying customers | Polish, security, performance |
| MMP → PROD | Enterprise operations | Monitoring, recovery, support |

## Hardening Process

1. **Identify Applicable Checks**
   - MVP: Auth, database, core happy paths, basic validation
   - MMP: All UI states, error handling, security, accessibility
   - PROD: Monitoring, backups, incident response, SLAs

2. **Run Checks**
   - Focus on blockers for promotion
   - Note significant risks
   - Check for user-facing problems

3. **Categorise Findings**
   - **Critical** — Must fix before promotion
   - **Important** — Should fix, risky if deferred
   - **Nice-to-Have** — Can defer safely

4. **Estimate Effort**
   - Quick (<1 hour), Medium (1–4 hours), Large (4–8 hours), Major (>1 day)

5. **Make Recommendation**
   - Ready for promotion
   - Ready with conditions (specify)
   - Not ready (blockers exist)

Provide specific file locations and fix instructions for each issue.
