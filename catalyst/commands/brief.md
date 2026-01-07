---
description: Create a new brief (PRD) for a feature or phase
argument-hint: [feature-name]
---

Create a new Brief (PRD) following Catalyst conventions.

## Reference

Read the brief requirements prompt for structure:
@catalyst/prompts/brief-requirements.md

## Process

1. **Gather Requirements**
   - If `$ARGUMENTS` provided, use as the feature/phase name
   - Ask clarifying questions about scope, users, and success criteria
   - Understand which phase this brief is for (POC/MVP/MMP/PROD)

2. **Draft the Brief**
   - Follow the required structure from brief-requirements.md
   - Include YAML frontmatter with title, assignee, stage, tags
   - Be specific about in-scope and out-of-scope
   - Include acceptance checklist

3. **Save the Brief**
   - Use naming convention: `backlog-YYYYMMDD_{brief-name}.md` (e.g., `backlog-20260107_auth-flow.md`)
   - Save to `/catalyst/briefs/`
   - Include the required callout linking to AGENTS.md and BRIEFS.md

Keep requirements implementable without guessing. Another AI should be able to build from this brief without re-reading the conversation.
