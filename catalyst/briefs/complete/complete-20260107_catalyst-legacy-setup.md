---
title: "Catalyst-Enabled Setup"
assignee: cloud-agent
stage: poc
tags: [methodology, legacy, setup, onboarding]
---

# Brief: Catalyst-Enabled Setup

> **Catalyst Brief** — Read [AGENTS.md](../../AGENTS.md) and [BRIEFS.md](../BRIEFS.md) before implementing.

---

## ✅ Completion Notes

**Scope changed during implementation.** Original brief specified a `/catalyst/catalyst-setup/` folder with 10+ template files. After review, we identified a major problem: duplication. All those templates would need to stay in sync with main Catalyst docs, creating maintenance burden and drift risk.

**New approach:** Single self-contained file `catalyst/catalyst-enabled-setup.md` (693 lines) that:
- References existing Catalyst docs (CATALYST.md, BRIEFS.md, GLOSSARY.md) instead of duplicating
- Uses two-phase approach: Local agent (interactive discovery) → Cloud agent (via brief)
- Cloud agent adapts existing prompts dynamically instead of using pre-baked templates
- Adds "Catalyst-Enabled Project" callout to CATALYST.md to steer all agents

**Acceptance checklist (revised):**
- [x] Single setup file created: `catalyst/catalyst-enabled-setup.md`
- [x] Part 1: Local Agent instructions (Discovery, CATALYST.md update, Brief generation)
- [x] Part 2: Cloud Agent instructions (Specs, Prompts, Cleanup)
- [x] Appendix with all variable definitions
- [x] Fallback handling (user skips questions, codebase empty, etc.)
- [x] What NOT to Do guardrails
- [x] Old `catalyst-setup/` folder deleted
- [x] No duplication — references existing docs

**Key decision:** Named "Catalyst-Enabled Project" (not "legacy") since it's a positive capability, not a limitation.

**What to review:**
- Read `catalyst/catalyst-enabled-setup.md` — it's self-contained
- Verify the two-phase approach makes sense
- Check Appendix has all needed variables

---

## Summary (Original)

Create a drop-in setup package that brings Catalyst methodology to existing/legacy projects (Laravel, Vue, WordPress, Python, etc.). ~~The package lives at `/catalyst/catalyst-setup/` and includes an interactive AI-guided setup process that discovers the project, creates specs, and integrates with existing conventions.~~ **See Completion Notes above for actual approach.**

**Primary users:** Development teams with existing codebases wanting to adopt Catalyst methodology
**Core outcome:** Any existing project can adopt Catalyst briefs, specs, and workflow in ~15 minutes

---

## Objectives & Success Criteria

1. **Drop-in package** that works with any tech stack
   - No dependencies on Next.js, React, or any specific framework
   - Self-contained in a single folder that can be copied
   - Clear distinction from "Catalyst Dev Kit" (the full stack)

2. **Interactive setup process** guided by AI
   - AI asks key discovery questions (5-10 max)
   - AI analyzes existing codebase structure and patterns
   - AI creates all specs and integrates with existing AGENTS.md
   - Review session at end: "Did I get the main things right?"

3. **Customized coding starter** for each project
   - Generic best-practice template as base
   - AI customizes during setup based on discovered patterns
   - Incorporates existing AGENTS.md conventions if present

4. **No dashboard dependency**
   - Brief management via file browser only
   - Clear documentation for manual workflow

---

## Scope Definition

### In Scope (Must Deliver)

#### 1. Setup Package Structure (`/catalyst/catalyst-setup/`)

```
catalyst-setup/
├── README.md                        # What this is, when to use it
├── SETUP.md                         # Interactive AI prompt (the main entry point)
├── CATALYST-METHOD.md               # Methodology docs (no stack references)
├── BRIEFS.md                        # Brief workflow (adapted from main)
├── GLOSSARY.md                      # Key terminology
└── templates/
    ├── project-vision.md            # Template + prompts for vision doc
    ├── project-architecture.md      # Template + prompts for architecture doc
    ├── project-brand.md             # Template + prompts for brand doc (optional)
    ├── brief-requirements.md        # How to create briefs (adapted)
    ├── coding-starter.md            # Generic coding best practices (customizable)
    └── AGENTS-integration.md        # Snippet to add to existing AGENTS.md
```

#### 2. README.md — Package Overview

Must clearly communicate:
- This is for **existing/legacy projects** (not the Catalyst Dev Kit)
- What Catalyst methodology provides (briefs, specs, workflow)
- What it does NOT provide (components, design system, surfaces)
- Prerequisites (AI coding assistant like Claude Code or Copilot)
- Quick start: "Copy this folder, then ask AI to run SETUP.md"

#### 3. SETUP.md — Interactive AI Setup Prompt

The core of the package. An AI prompt that:

**Phase 1: Discovery (Questions)**
- What is this project? (name, purpose, domain)
- What's the primary tech stack? (AI can also analyze)
- Who are the main users/personas?
- What's the current state? (active development, maintenance, legacy)
- Are there existing conventions? (AGENTS.md, CONTRIBUTING.md, style guides)
- Any key constraints or pain points?

**Phase 2: Analysis (AI Automated)**
- Scan project structure (folders, key files)
- Identify framework/language patterns
- Find existing documentation
- Note architectural patterns (MVC, modules, services, etc.)
- Detect existing conventions (naming, file structure)

**Phase 3: Scaffolding (AI Creates)**
- Create `/catalyst/` folder in project root
- Create `/catalyst/specs/` with:
  - `project-vision.md` — drafted from discovery
  - `project-architecture.md` — documenting existing patterns
  - `project-brand.md` — if tone/style info available (optional)
- Create `/catalyst/briefs/` folder (empty, ready for use)
- Create `/catalyst/prompts/` with customized:
  - `brief-requirements.md`
  - `coding-starter.md` (customized to this project)
- Copy core docs:
  - `CATALYST.md` (renamed from CATALYST-METHOD.md)
  - `BRIEFS.md`
  - `GLOSSARY.md`

**Phase 4: Integration**
- Find existing AGENTS.md (or create minimal one)
- Add Catalyst callout near top (non-invasive)
- Preserve all existing content

**Phase 5: Review Session**
- Present summary of what was created
- Ask: "Did I capture the vision correctly?"
- Ask: "Did I identify the main architectural patterns?"
- Ask: "Any key conventions I missed?"
- Make adjustments based on feedback
- Confirm setup complete

#### 4. CATALYST-METHOD.md — Methodology Documentation

Adapted from main CATALYST.md but:
- No references to Next.js, React, surfaces, components
- Focus on: briefs, specs, workflow, AI collaboration
- Explain the "method" vs "stack" distinction
- Include phase definitions (POC, MVP, MMP, Pilot, Production)
- Include working style and guardrails

Key sections:
- What is Catalyst? (methodology for AI-driven development)
- Core Docs (Vision, Experience, Brand, Architecture)
- Briefs (PRDs for features/phases)
- Brief Workflow (state prefixes, handoff)
- Working Style (guardrails, how AI should think)
- Phase Definitions

#### 5. BRIEFS.md — Brief Workflow

Adapted from main, but:
- No dashboard references
- File browser workflow only
- Same state prefix system
- Same AI agent workflow instructions

#### 6. Templates

**project-vision.md template:**
- Prompts for north star, success criteria, personas
- Section structure with guidance comments
- Examples appropriate for any stack

**project-architecture.md template:**
- Prompts to document EXISTING patterns (not prescribe new ones)
- Sections: stack overview, folder structure, key patterns, conventions
- Emphasis on "document what exists" not "change to this"

**project-brand.md template:**
- Tone, messaging, communication style
- Marked as optional

**brief-requirements.md:**
- Same as main Catalyst version
- Includes callout requirement

**coding-starter.md:**
- Generic best practices that apply to any stack:
  - Keep code simple and maintainable
  - Follow existing project conventions
  - Prefer boring, consistent patterns
  - Don't over-abstract or over-engineer
  - Ask before making large changes
  - Test changes incrementally
- Placeholders for AI to customize:
  - `[PROJECT_PATTERNS]` — discovered patterns
  - `[KEY_CONVENTIONS]` — existing conventions
  - `[CALLOUTS]` — project-specific warnings
  - `[FILE_STRUCTURE]` — project structure overview

**AGENTS-integration.md:**
- The exact snippet to add to existing AGENTS.md
- Instructions for where to place it (near top)
- Non-invasive, additive only

#### 7. GLOSSARY.md

Key Catalyst terminology:
- Brief, Core Doc, Spec
- State prefixes (_blocked, _review, active, approved, backlog)
- Phases (POC, MVP, MMP, Pilot, Production)
- Working style terms

---

### Out of Scope (Must NOT Deliver)

- Any React/Next.js components
- Design system or CSS
- Dashboard or UI for brief management
- Slash commands (these are IDE-specific)
- Supabase or database integration
- Authentication patterns
- Deployment or CI/CD setup
- Automated testing setup

---

## Requirements

### R1: Package Independence
- Package must work when copied to any project
- No imports or dependencies on Catalyst Dev Kit
- All paths must be relative within `/catalyst/`

### R2: Non-Destructive Integration
- Must not modify existing files except AGENTS.md
- AGENTS.md modification is additive only (one callout block)
- If no AGENTS.md exists, create minimal one

### R3: Interactive Setup Quality
- Questions should be answerable in one sentence each
- AI should make reasonable inferences (not ask obvious questions)
- Setup should complete in under 15 minutes
- Review session should catch major misunderstandings

### R4: Documentation Clarity
- README must make clear this is NOT the full Catalyst stack
- First-time users should understand what they're getting
- Existing Catalyst users should see familiar patterns

### R5: Customization
- coding-starter.md must be customized per project
- Architecture doc must reflect actual project patterns
- Vision doc should incorporate user's stated goals

---

## Non-Functional Requirements

- All documentation in Markdown
- No special tooling required (file browser + AI assistant only)
- Works with any AI coding assistant that can read files
- Tested with at least: Laravel, Vue, Python, WordPress conceptually

---

## Risks & Mitigations

| Risk | Mitigation |
|------|------------|
| AI creates wrong architecture assumptions | Review session catches this; emphasis on "document existing" |
| AGENTS.md integration conflicts | Additive only; clear placement instructions |
| Legacy projects have no clear patterns | Templates have fallback defaults |
| User skips review session | Make review questions specific, not skippable |

---

## Open Questions

None — proceed with implementation.

---

## Acceptance Checklist

- [ ] `/catalyst/catalyst-setup/` folder created with all files
- [ ] README.md clearly distinguishes from Catalyst Dev Kit
- [ ] SETUP.md is a complete interactive prompt
- [ ] CATALYST-METHOD.md has no stack-specific references
- [ ] BRIEFS.md adapted for file-browser workflow
- [ ] All templates include guidance comments
- [ ] coding-starter.md has customization placeholders
- [ ] AGENTS-integration.md snippet is minimal and clear
- [ ] GLOSSARY.md covers key terms
- [ ] Tested by reading through as if setting up a Laravel project

---

## Handoff Notes (For Implementation Agent)

**Prioritise first:**
1. SETUP.md — this is the core experience, get it right
2. CATALYST-METHOD.md — must be completely stack-agnostic
3. coding-starter.md — the customization placeholders are key

**Be careful not to overbuild:**
- Templates should be starting points, not comprehensive
- Keep SETUP.md focused (5-10 questions max in discovery)
- Don't add features beyond methodology (no tooling, no automation)

**Assumptions to confirm:**
- The package will be copied manually (no installer)
- AI will read SETUP.md and execute it conversationally
- Target is existing projects with some existing conventions

**What "good" looks like:**
- A developer can copy the folder, paste it into a Laravel project, ask Claude "Run the setup in /catalyst/catalyst-setup/SETUP.md", and have a working Catalyst methodology setup in 15 minutes
- The resulting `/catalyst/` folder feels native to that project
- The coding-starter.md includes specific patterns from that project
