---
description: Run a quality audit against the codebase
argument-hint: [audit-type] [stage-level] [scope]
---

Run a structured quality audit on the codebase.

## Required Inputs

Before running, confirm:
1. **Audit Type** — Security, Accessibility, Performance, Code Quality, or All
2. **Stage Level** — POC, MVP, MMP, or PROD (determines quality bar)
3. **Scope** — All, specific surface, folder, or feature

If `$ARGUMENTS` provided, parse for these values. Otherwise, ask.

## Process

1. **Load Context**
   - Read @AGENTS.md for repo conventions
   - Check current stage from project artefacts
   - Understand scope boundaries

2. **Run Audit**
   - Check against stage-appropriate criteria
   - Apply lighter standards for POC, stricter for PROD
   - Report with file paths and line numbers

3. **Report Findings**
   - Use status indicators: ✅ Pass, ⚠️ Warning, ❌ Fail, ⏭️ Skipped
   - Group by category
   - Prioritise critical issues first

4. **Summarise**
   - Total counts (passed, warnings, failed, skipped)
   - Critical issues that block promotion
   - Recommended fix order
   - Overall assessment: Ready or Not Ready

Focus on actionable findings with specific locations and fixes.
