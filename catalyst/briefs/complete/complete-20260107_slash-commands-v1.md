---
title: "Catalyst Slash Commands v1"
assignee: cloud-agent
stage: poc
tags: [dx, commands, workflow]
---

# Brief: Catalyst Slash Commands v1

> **Catalyst Brief** — Read [AGENTS.md](../../AGENTS.md) and [BRIEFS.md](../BRIEFS.md) before implementing.

## Summary

Implement 7 slash commands that map to existing Catalyst prompts, providing quick access to common workflows. Commands should work in both Claude Code and VS Code Copilot from a single location (`.claude/commands/`).

**Primary users:** Developers using AI coding agents (Claude Code, VS Code Copilot)
**Core outcome:** Faster, more consistent access to Catalyst workflows via `/command` syntax

---

## Objectives & Success Criteria

1. **Create 7 slash commands** that map to existing prompts
   - Commands appear in `/help` output (Claude Code)
   - Commands are discoverable via `/` autocomplete
   
2. **Single source of truth** for both tools
   - All commands in `.claude/commands/`
   - No duplication in `.github/prompts/`

3. **Follow command best practices** documented in `.claude/COMMANDS.md`
   - YAML frontmatter with description
   - Instructions FOR the AI, not TO the user
   - Reference existing prompt files where appropriate

---

## Scope Definition

### In Scope (Must Deliver)

Create these 7 command files in `.claude/commands/`:

| Command | File | Maps to Prompt | Purpose |
|---------|------|----------------|---------|
| `/init` | `init.md` | `codingai-1-starter.md` | Start a Catalyst coding session with guardrails |
| `/brief` | `brief.md` | `brief-requirements.md` | Create a new brief (PRD) for a feature |
| `/audit` | `audit.md` | `codingai-audit.md` | Run quality/accessibility audit |
| `/debug` | `debug.md` | `codingai-debug.md` | Structured debugging approach |
| `/harden` | `harden.md` | `codingai-hardening.md` | Pre-promotion hardening checklist |
| `/align` | `align.md` | `projectai-3-stresstest.md` | Stress-test alignment with vision |
| `/status` | `status.md` | `projectai-4-stateofplay.md` | State of play summary |

Each command should:
- Have YAML frontmatter with `description`
- Include the core instructions from the mapped prompt
- Be concise (commands are context, not full prompts)
- Reference project files with `@` syntax where helpful

### Out of Scope (Must NOT Deliver)

- VS Code `.github/prompts/` files (Copilot reads from `.claude/commands/`)
- Modifying the original prompt files in `catalyst/prompts/`
- Complex argument handling
- Custom tools or MCP integration
- Documentation updates beyond what exists

---

## Requirements

### R1: Command File Structure

Each command file must follow this structure:

```markdown
---
description: One-line description for /help
---

[Instructions for the AI]
```

### R2: Reference Existing Context

Commands should use `@` file references to include relevant project context:

```markdown
@AGENTS.md
@catalyst/specs/project-vision.md
```

### R3: Concise Instructions

Commands are prompts, not documentation. Keep instructions focused on what the AI should DO.

### R4: Argument Hints (where applicable)

For commands that accept arguments, include `argument-hint`:

```yaml
---
description: Debug a specific issue
argument-hint: [issue-description]
---
```

---

## Command Specifications

### /init
Load project context and set Catalyst guardrails. Read AGENTS.md, core specs, and confirm readiness.

### /brief
Guide creation of a new brief using the brief-requirements prompt. Should ask clarifying questions and output a properly formatted brief.

### /audit
Run quality audit: accessibility, patterns compliance, component usage, CSS conventions. Report issues with file/line references.

### /debug
Structured debugging: gather context, form hypothesis, test, iterate. Should ask for issue description if not provided.

### /harden
Pre-promotion checklist: error handling, edge cases, types, tests, documentation. Suitable for POC→MVP or MVP→MMP transitions.

### /align
Stress-test current work against project vision and architecture. Surface misalignments, scope creep, or drift. Good for mid-feature check-ins.

### /status
Generate state-of-play summary: what's done, what's in progress, what's blocked, what's next. Useful for handoffs between sessions.

---

## Acceptance Checklist

- [ ] 7 command files created in `.claude/commands/`
- [ ] Each file has YAML frontmatter with `description`
- [ ] Commands are concise and actionable
- [ ] `/init` successfully loads project context
- [ ] `/brief` produces structured brief output
- [ ] Commands reference relevant `@` files where appropriate
- [ ] No errors when invoking commands

---

## Handoff Notes (For Implementation Agent)

**Prioritise first:**
- `/init` — Most common starting point
- `/brief` — Core to workflow

**Be careful not to:**
- Copy entire prompt files — extract the key instructions
- Over-engineer with complex argument parsing
- Add features beyond the 7 commands listed

**Reference these files:**
- `.claude/COMMANDS.md` — Best practices documentation
- `catalyst/prompts/` — Source prompts to map from
- `AGENTS.md` — Project conventions (commands should align)

**What "good" looks like:**
- Commands are 20-50 lines (not 200)
- Instructions are clear and specific
- AI knows exactly what to do when command is invoked
