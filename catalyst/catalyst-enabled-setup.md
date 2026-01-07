# Catalyst-Enabled Setup

**Build the right thing, fast.**

Add Catalyst methodology to any existing codebase in ~15 minutes.

This file guides the setup of a "Catalyst-Enabled" project — an existing codebase (Laravel, Vue, Python, WordPress, etc.) that adopts Catalyst's briefs, specs, and workflow without changing its tech stack.

---

# OVERVIEW

1. **Copy** the `/catalyst/` folder into your existing project
2. **Run** this setup with your local AI agent (interactive, ~5-10 min)
3. **Cloud agent** completes the heavy lifting via a generated brief

**What you get:** Briefs, specs, and a structured workflow for AI-assisted delivery.  
**What you don't get:** React components, design system, or Next.js patterns — those stay with the Catalyst Dev Kit.

---

# PART 1: LOCAL AGENT

_**Steering:** This section is for the Local Agent (VS Code Copilot, Cursor, etc.) to follow interactively with the user. Complete all steps before handing off to the cloud agent. Cloud agent can skip (see PART 2 instead)._

---

## 1.1 Discovery Session

_**Purpose:** Gather the essential context needed to create specs and adapt Catalyst to this project. Keep it focused — 5-10 questions maximum._

### Required Questions

Ask these questions and record the answers. Keep responses brief (1-2 sentences is fine).

```
1. PROJECT IDENTITY
   "What is this project? Give me the name, purpose, and domain."
   Example: "TaskFlow — a project management SaaS for small teams"

2. PRIMARY USERS  
   "Who are the main users and what do they need?"
   Example: "Team leads managing projects, contributors tracking tasks"

3. CURRENT STATE
   "What state is this project in? (active development / maintenance / legacy)"
   Example: "Active development, MVP launching in 6 weeks"

4. KEY CONSTRAINTS
   "Any major constraints, pain points, or technical debt?"
   Example: "Large monolith we're gradually modularizing"

5. IMMEDIATE PRIORITIES
   "What matters most right now? What's the current focus?"
   Example: "Shipping billing integration by end of month"
```

### Optional Questions (Ask If Relevant)

```
6. EXISTING CONVENTIONS
   "Are there existing style guides, AGENTS.md, or coding standards?"
   (Skip if you've already found these in the codebase)

7. TEAM CONTEXT
   "Who works on this? Solo dev, small team, distributed?"
   (Helps calibrate documentation level)
```

### Codebase Analysis

While asking questions, scan the project to understand:

- **Stack:** Framework, language, database, key dependencies
- **Structure:** Folder organization, entry points, patterns (MVC, services, etc.)
- **Existing Docs:** README, CONTRIBUTING.md, any AGENTS.md
- **Conventions:** File naming, code style, architectural patterns

Summarize your findings:

```
## Discovery Summary

**Project:** [Name] — [One-line purpose]
**Stack:** [Framework/Language], [Database], [Key deps]
**State:** [Active/Maintenance/Legacy], [Current phase]
**Users:** [Primary personas]
**Priorities:** [Current focus]
**Constraints:** [Key pain points or limitations]

**Codebase Analysis:**
- Structure: [Brief description of folder organization]
- Patterns: [MVC/Services/Repositories/etc.]
- Conventions: [Naming, style, notable patterns]
- Existing Docs: [What exists]
```

Confirm with the user: **"Is this accurate? Anything I missed?"**

---

## 1.2 Update CATALYST.md

_**Purpose:** Add steering at the top of CATALYST.md so ALL agents (local and cloud) know this is a Catalyst-Enabled project, not the Dev Kit._

### Add This Block

Open `/catalyst/CATALYST.md` and add this block at the very top, BEFORE the existing content:

```markdown
---

> ## ⚠️ Catalyst-Enabled Project
>
> **This is NOT the Catalyst Dev Kit.** This project uses Catalyst methodology on an existing codebase.
>
> **Stack:** [STACK_SUMMARY]  
> **Discovered:** [DATE]
>
> ### For AI Agents
>
> When reading Catalyst documentation:
> - **Ignore:** Next.js, React, surfaces, components, design tokens, CSS patterns
> - **Focus on:** Briefs, specs, workflow, prompts (adapt to this stack)
> - **Adapt prompts:** Make them work with this codebase, or make them generic
>
> ### Discovery Context
>
> [PASTE_DISCOVERY_SUMMARY_HERE]

---

```

Replace:
- `[STACK_SUMMARY]` — e.g., "Laravel 11 / Vue 3 / MySQL"
- `[DATE]` — today's date
- `[PASTE_DISCOVERY_SUMMARY_HERE]` — the discovery summary from step 1.1

---

## 1.3 Update AGENTS.md (If Exists)

_**Purpose:** If the project already has an AGENTS.md, add a pointer to Catalyst. If not, the cloud agent will create one._

### If AGENTS.md Exists

Add this block near the top, after any existing header:

```markdown
---

## Catalyst Methodology

**This project uses Catalyst** — read `/catalyst/CATALYST.md` before making changes.

| Read First | Purpose |
|------------|---------|
| `catalyst/CATALYST.md` | Methodology + project context |
| `catalyst/specs/project-vision.md` | What this project is about || `catalyst/specs/project-experience.md` | Users and journeys |
| `catalyst/specs/project-brand.md` | Voice and visuals || `catalyst/specs/project-architecture.md` | Technical patterns |
| `catalyst/BRIEFS.md` | How to work on features |

---
```

### If No AGENTS.md Exists

Note this in the brief — the cloud agent will create one.

---

## 1.4 Generate Cloud Brief

_**Purpose:** Create a brief that the cloud agent will follow to complete the setup. The brief embeds discovery context so the cloud agent has everything it needs._

### Create the Brief File

Create: `/catalyst/briefs/approved-[DATE]_catalyst-enabled-setup.md`

Use today's date in YYYYMMDD format (e.g., `approved-20260107_catalyst-enabled-setup.md`).

### Brief Content

Copy this template and fill in the bracketed sections:

```markdown
---
title: "Catalyst-Enabled Setup"
assignee: cloud-agent
stage: setup
tags: [catalyst, setup, enabled]
---

# Brief: Catalyst-Enabled Setup

> **Catalyst Brief** — Read [AGENTS.md](../../AGENTS.md) and [BRIEFS.md](../BRIEFS.md) before implementing.

> ⚠️ **CATALYST-ENABLED PROJECT** — This is NOT the Catalyst Dev Kit. You are completing setup for an existing codebase. Read `catalyst/CATALYST.md` for full context.

## Summary

Complete the Catalyst-Enabled setup for [PROJECT_NAME]. Create specs, adapt prompts, and finalize integration.

**Project:** [PROJECT_NAME]  
**Stack:** [STACK_SUMMARY]  
**State:** [CURRENT_STATE]

---

## Discovery Context

[PASTE_FULL_DISCOVERY_SUMMARY_HERE]

---

## Objectives

1. Create project specs from discovery context
2. Adapt Catalyst prompts for this codebase
3. Create or update AGENTS.md
4. Clean up stack-specific documentation
5. Verify setup is complete

---

## Tasks

Follow the detailed instructions in `catalyst/catalyst-enabled-setup.md` § Part 2.

### Task 1: Create Specs
- [ ] Create `catalyst/specs/project-vision.md`
- [ ] Create `catalyst/specs/project-experience.md` (users, journeys)
- [ ] Create `catalyst/specs/project-brand.md` (only if voice/style info available)
- [ ] Create `catalyst/specs/project-architecture.md`

### Task 2: Adapt Prompts
- [ ] Review all files in `catalyst/prompts/`
- [ ] Adapt stack-specific references to this project's patterns
- [ ] Make prompts generic where project-specific isn't possible
- [ ] Remove or note prompts that don't apply

### Task 3: Integration
- [ ] Create AGENTS.md if it doesn't exist
- [ ] Verify AGENTS.md has Catalyst pointer
- [ ] Verify CATALYST.md has Enabled-Project callout

### Task 4: Cleanup
- [ ] Review `catalyst/PATTERNS.md` — adapt or mark as N/A for this stack
- [ ] Review `catalyst/SURFACES.md` — adapt or mark as N/A for this stack
- [ ] Remove any Dev Kit-specific content that doesn't apply

### Task 5: Verification
- [ ] All specs created and accurate
- [ ] Prompts adapted or made generic
- [ ] AGENTS.md points to Catalyst
- [ ] No confusing Dev Kit references remain

---

## Acceptance Checklist

- [ ] `catalyst/specs/project-vision.md` exists and reflects discovery
- [ ] `catalyst/specs/project-experience.md` documents users and journeys
- [ ] `catalyst/specs/project-architecture.md` documents actual patterns
- [ ] All prompts in `catalyst/prompts/` work for this stack
- [ ] AGENTS.md exists and includes Catalyst section
- [ ] CATALYST.md has Enabled-Project callout at top
- [ ] Setup feels native to this project

---

## Handoff Notes

**Prioritize:**
1. Specs first — vision and architecture
2. Then prompts — make them usable
3. Then cleanup — remove confusion

**Be careful not to:**
- Invent patterns that don't exist
- Over-document — keep specs concise
- Leave Dev Kit references that will confuse future agents

**What "good" looks like:**
- A new AI agent can read CATALYST.md and understand this project
- Prompts work without modification
- The setup feels like it was built for this project
```

---

## 1.5 Handoff to Cloud Agent

_**Purpose:** Confirm setup is ready and instruct the user on next steps._

### Confirm Completion

Tell the user:

```
## Local Setup Complete ✅

I've completed the local setup:

1. ✅ Discovery captured
2. ✅ CATALYST.md updated with Enabled-Project callout
3. ✅ AGENTS.md updated (or noted for creation)
4. ✅ Cloud brief created: `catalyst/briefs/approved-[DATE]_catalyst-enabled-setup.md`

## Next Steps

Run the cloud agent with:

> "Pick up the brief at `/catalyst/briefs/approved-[DATE]_catalyst-enabled-setup.md`"

The cloud agent will:
- Create your project specs
- Adapt the prompts for your codebase
- Complete the integration

After the cloud agent finishes, review the `_review-` brief and merge when satisfied.
```

---

# PART 2: CLOUD AGENT

_**Steering:** This section is for the Cloud Agent to follow when executing the brief. Read the brief first for discovery context, then follow these detailed instructions. Local agent can skip (see PART 1 instead)._

---

## 2.1 Create Project Specs

_**Purpose:** Create foundational specs based on the discovery context in the brief._

### project-vision.md

Create `/catalyst/specs/project-vision.md` with this structure:

```markdown
# [PROJECT_NAME] — Project Vision

## 1. Project Purpose & Context

[Write 2-3 paragraphs based on discovery: what the project is, why it exists, the problem it solves]

---

## 2. North Star & Desired Outcomes

### North Star
[One sentence capturing the ultimate goal]

### Desired Outcomes
- [Outcome 1 based on priorities from discovery]
- [Outcome 2]
- [Outcome 3]

---

## 3. Decision Principles

Based on constraints and priorities from discovery:
- [Principle 1]
- [Principle 2]
- [Principle 3]

---

## 4. Current Phase & Focus

**Phase:** [From discovery — POC/MVP/MMP/Maintenance]
**Current Focus:** [From priorities]
**What "done" looks like for this phase:** [Infer from context]
```

### project-experience.md

Create `/catalyst/specs/project-experience.md` with this structure:

```markdown
# [PROJECT_NAME] — Project Experience

## 1. Primary Users

### [User Type A]
**Who they are:** [Description from discovery]
**Core needs:**
- [Need 1]
- [Need 2]
**Key tension:** [Primary challenge they face]

### [User Type B — if applicable]
[Same structure]

---

## 2. User Journeys

### Journey: [Name]
**User:** [Which persona]
**Steps:**
1. [Step 1]
2. [Step 2]
3. [Step 3]
**Success:** [What success looks like]

[Repeat for 2-4 key journeys]

---

## 3. Feature Areas

### [Feature Area 1]
[Brief description and key capabilities]

### [Feature Area 2]
[Brief description and key capabilities]
```

### project-architecture.md

Create `/catalyst/specs/project-architecture.md` with this structure:

```markdown
# [PROJECT_NAME] — Project Architecture

## 1. Stack Overview

| Layer | Technology |
|-------|------------|
| **Language** | [From discovery] |
| **Framework** | [From discovery] |
| **Database** | [From discovery] |
| **Key Dependencies** | [Notable ones] |

---

## 2. Folder Structure

[Document the ACTUAL structure from codebase analysis]

```
[PROJECT_ROOT]/
├── [folder]/ — [purpose]
├── [folder]/ — [purpose]
└── [key-file] — [purpose]
```

---

## 3. Architectural Patterns

### [Pattern 1 — e.g., MVC, Repository, Service Layer]
[How this pattern is used in this project]

### [Pattern 2]
[Description]

---

## 4. Key Conventions

From existing conventions and codebase analysis:
- [Convention 1 — e.g., file naming]
- [Convention 2 — e.g., code style]
- [Convention 3 — e.g., testing approach]

---

## 5. Important Callouts

### [Area 1 — e.g., Legacy Code]
[Warning or guidance for AI agents]

### [Area 2 — e.g., Performance-Sensitive]
[Warning or guidance]
```

### project-brand.md (Optional)

Only create if:
- User mentioned tone/communication style
- Project has customer-facing content with specific voice
- Project has visual identity that needs documenting
- Existing docs show clear voice/style patterns

If not applicable, skip. Can add later when relevant.

---

## 2.2 Adapt Prompts

_**Purpose:** Make all prompts in `/catalyst/prompts/` work for this codebase._

### Review Each Prompt

Go through every `.md` file in `/catalyst/prompts/` and:

1. **Identify stack-specific references:**
   - Next.js, React, surfaces, components
   - CSS patterns, design tokens
   - Specific file paths that don't exist

2. **Adapt or make generic:**
   - Replace with this project's equivalent patterns
   - If no equivalent, make the instruction generic
   - If the prompt doesn't apply at all, add a note at the top

### Adaptation Examples

**Before (Dev Kit specific):**
```markdown
Use `Stack`, `Row`, `Grid` for layout
Check `components/ui/` before creating new components
```

**After (Adapted for Laravel/Vue):**
```markdown
Follow existing component patterns in `resources/js/components/`
Check existing components before creating new ones
```

**After (Made generic):**
```markdown
Follow existing component patterns in the codebase
Check for existing components before creating new ones
```

### Key Prompts to Adapt

| Prompt | Focus Areas |
|--------|-------------|
| `codingai-1-starter.md` | Remove component refs, adapt package manager |
| `codingai-audit.md` | Adapt patterns checklist to this stack |
| `codingai-hardening.md` | Framework-specific security/performance |
| `brief-requirements.md` | Usually fine as-is (methodology, not stack) |

### If a Prompt Doesn't Apply

Add a note at the top:

```markdown
> **Note:** This prompt was designed for the Catalyst Dev Kit. 
> For this project, focus on [adapted guidance] or skip if not applicable.
```

---

## 2.3 Create or Update AGENTS.md

_**Purpose:** Ensure the project has an AGENTS.md that points to Catalyst._

### If AGENTS.md Doesn't Exist

Create `/AGENTS.md` at project root:

```markdown
# AI Agent Instructions

This project uses **Catalyst methodology** for AI-assisted delivery.

---

## Getting Started

Before making changes, read these docs in order:

| Priority | Document | Purpose |
|----------|----------|---------|
| 1 | `catalyst/CATALYST.md` | Methodology + project context |
| 2 | `catalyst/specs/project-vision.md` | What this project is about |
| 3 | `catalyst/specs/project-experience.md` | Users and journeys |
| 4 | `catalyst/specs/project-architecture.md` | Technical patterns and conventions |
| 5 | `catalyst/BRIEFS.md` | How to work on features |

---

## Working on Features

1. Check `catalyst/briefs/` for current work items
2. Look for `active-` briefs (in progress) or `approved-` briefs (ready to start)
3. Follow the workflow in `catalyst/BRIEFS.md`
4. Update brief state when starting/completing work

---

## Key Conventions

[Add 3-5 key conventions from project-architecture.md]

- [Convention 1]
- [Convention 2]
- [Convention 3]

---

## Project-Specific Callouts

[Add any warnings or important notes from discovery]
```

### If AGENTS.md Already Exists

Verify it has the Catalyst section (added by local agent). If not, add it.

---

## 2.4 Cleanup Stack-Specific Docs

_**Purpose:** Handle Catalyst docs that are Dev Kit-specific._

### PATTERNS.md

This contains CSS and layout patterns for the Dev Kit.

**Options:**
1. **Delete it** — if not applicable
2. **Replace content** — with this project's patterns
3. **Add note at top** — marking it as N/A

Recommended: Add note at top:

```markdown
> **Note:** This file contains patterns for the Catalyst Dev Kit (Next.js/React). 
> For this Catalyst-Enabled project, refer to `project-architecture.md` for patterns.
```

### SURFACES.md

This contains Next.js route group patterns.

Same approach as PATTERNS.md — add note or delete.

### commands/

Review `/catalyst/commands/`:
- Commands that are methodology-focused (init, brief, status) should work
- Commands that reference Dev Kit patterns need adaptation
- Update or add notes as needed

---

## 2.5 Verification & Completion

_**Purpose:** Verify everything is set up correctly and complete the brief._

### Verification Checklist

Run through these checks:

```
□ CATALYST.md has Enabled-Project callout at top
□ project-vision.md exists and reflects discovery
□ project-experience.md documents users and journeys
□ project-architecture.md documents actual codebase patterns
□ All prompts reviewed and adapted
□ AGENTS.md exists and points to Catalyst
□ No confusing Dev Kit references in commonly-read files
```

### Completion Notes

Add completion notes to the brief following the template in BRIEFS.md:

```markdown
---

## Completion Notes

**Completed by:** cloud-agent
**Date:** [DATE]

### What was delivered
- Created project-vision.md from discovery context
- Created project-experience.md with users and journeys
- Created project-architecture.md documenting [patterns found]
- Adapted [X] prompts for [STACK]
- Created/updated AGENTS.md
- Added N/A notes to PATTERNS.md and SURFACES.md

### What needs human review
- Verify specs accurately reflect project intent
- Check adapted prompts make sense for your workflow
- Confirm no important conventions were missed

### Known limitations
- [Any prompts that couldn't be fully adapted]
- [Any areas that need human input]
```

### Rename Brief

Rename from `approved-` or `active-` to `_review-`:

```
active-20260107_catalyst-enabled-setup.md → _review-20260107_catalyst-enabled-setup.md
```

---

# APPENDIX: Quick Reference

## File Locations

| What | Where |
|------|-------|
| This setup file | `catalyst/catalyst-enabled-setup.md` |
| Methodology docs | `catalyst/CATALYST.md` |
| Brief workflow | `catalyst/BRIEFS.md` |
| Project specs | `catalyst/specs/` |
| Prompts | `catalyst/prompts/` |
| Active briefs | `catalyst/briefs/` |

## State Prefixes

| Prefix | Meaning |
|--------|---------|
| `approved-` | Ready to start |
| `active-` | In progress |
| `_review-` | Done, needs human review |
| `_blocked-` | Stuck, needs help |

## Success Criteria

Setup is successful when:
- [ ] A new AI agent can read CATALYST.md and understand the project
- [ ] Specs accurately describe vision and architecture
- [ ] Prompts work for this stack without confusion
- [ ] The Catalyst folder feels native to this project

---

## Fallback Handling

### If User Skips Questions

Make reasonable assumptions and label them clearly:

```
**Assumption:** [What you assumed]
**Reason:** [Why it seemed reasonable]
```

Ask the user to confirm or correct assumptions before proceeding.

### If Codebase Is Empty or Minimal

Proceed with specs that have placeholder content. Mark sections as "TODO":

```markdown
## Purpose

> TODO: Describe the project purpose after initial development begins.
```

### If User Wants to Skip Review

Warn them:

> "The review session helps catch misunderstandings. If you skip it, please review the generated specs manually and update anything that doesn't match your project."

Then proceed to completion.

---

## What NOT to Do

- **Don't suggest changing the tech stack** — Document what exists
- **Don't create code or components** — This is methodology only
- **Don't modify existing code files** — Only create new files and update AGENTS.md/CATALYST.md
- **Don't over-engineer the specs** — Keep them concise and actionable
- **Don't skip the review session** — It catches major misunderstandings
- **Don't invent patterns** — Document actual patterns, not ideal ones
