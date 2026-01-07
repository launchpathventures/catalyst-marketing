---
description: Generate state-of-play summary for handoffs and check-ins
---

Generate a Project State of Play — a factual snapshot of where we are now.

## Load Context

Review project state:
- Read @catalyst/BRIEFS.md to understand state prefixes
- Briefs in `/catalyst/briefs/` (check for `active-`, `_review-`, `_blocked-`)
- Project specs in `/catalyst/specs/`
- Recent changes in the codebase

## Generate State of Play

### 1. Current Phase
- What phase are we in? (discovery, POC, MVP, etc.)
- What is this phase trying to achieve?
- What does "done" look like?

### 2. Completed Work
- Work that has been completed and reviewed
- Artefacts that exist today
- Decisions that are locked (not to be reopened)

### 3. In Progress
- Active work streams
- Open threads underway
- Work started but not yet validated

### 4. What's Been Learned
- Key insights from delivery
- Validated or invalidated assumptions
- Feedback that shaped direction

### 5. Open Questions & Risks
- Questions needed to progress
- Areas where intent is unclear
- Known risks (delivery, technical, stakeholder)

### 6. Immediate Next Steps
- Concrete next actions
- Decisions needed from humans
- What should happen next (without extending scope)

## Format

Output as a clear, scannable document suitable for handoff to:
- New AI coding sessions
- Team members picking up work
- Stakeholders checking progress

This is current reality, not future intent. Do not invent scope beyond what exists.
