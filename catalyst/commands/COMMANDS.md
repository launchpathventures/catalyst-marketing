# Catalyst Slash Commands

Custom slash commands for AI coding agents. These work in both **Claude Code** and **VS Code Copilot**.

---

## Architecture

Commands are defined once in `/catalyst/commands/` and referenced by tool-specific pointers:

```
catalyst/commands/           ← SOURCE OF TRUTH
├── COMMANDS.md              ← This file (documentation)
├── init.md                  ← Full command content
├── brief.md
├── audit.md
├── debug.md
├── harden.md
├── align.md
└── status.md

.claude/commands/            ← Claude Code pointers
├── init.md                  → @catalyst/commands/init.md
└── ...

.github/prompts/             ← VS Code Copilot pointers
├── init.prompt.md           → @catalyst/commands/init.md
└── ...
```

**Why this structure?**
- Single source of truth — edit once, both tools get updates
- Commands live with Catalyst methodology, not with tooling
- Easy to add tool-specific commands in respective folders
- Clear separation of content from discovery mechanism

---

## How Slash Commands Work

Slash commands are reusable prompts defined as Markdown files. When you type `/command-name` in chat, the AI receives the command content as instructions.

**Key principle:** Commands are instructions FOR the AI, not messages TO the user.

---

## File Format

Commands use Markdown with optional YAML frontmatter:

```markdown
---
description: Brief description shown in /help
allowed-tools: Read, Bash(git:*)    # Claude Code only
argument-hint: [optional-args]       # Shown in autocomplete
model: sonnet                        # Optional: haiku, sonnet, opus
---

Instructions for the AI go here.

This is what the AI will do when /command is invoked.
```

### Frontmatter Fields

| Field | Purpose | Required |
|-------|---------|----------|
| `description` | Shows in `/help` output | Recommended |
| `allowed-tools` | Restrict which tools command can use | Claude only |
| `argument-hint` | Documents expected arguments | Optional |
| `model` | Specify model (haiku/sonnet/opus) | Claude only |

---

## Dynamic Features

### Arguments

- `$ARGUMENTS` — All arguments as single string
- `$1`, `$2`, `$3` — Positional arguments

```markdown
Review @$1 for security issues.
```

Usage: `/review src/api/auth.ts`

### File References

- `@path/to/file` — Include file contents in prompt

```markdown
Compare @package.json with @tsconfig.json
```

### Bash Execution (Claude Code only)

- `` !`command` `` — Execute and include output

```markdown
Current branch: !`git branch --show-current`
```

---

## Available Commands

| Command | Purpose | Arguments |
|---------|---------|-----------|
| `/init` | Start a Catalyst coding session with guardrails | — |
| `/brief` | Create a new brief (PRD) | `[feature-name]` |
| `/audit` | Run quality audit | `[type] [stage] [scope]` |
| `/debug` | Structured debugging approach | `[issue-description]` |
| `/harden` | Pre-promotion hardening checklist | `[target-stage]` |
| `/align` | Stress-test alignment with vision | — |
| `/status` | State of play summary | — |

---

## Command Design Principles

1. **Single responsibility** — One command, one clear task
2. **Clear descriptions** — Self-explanatory in `/help`
3. **Document arguments** — Always use `argument-hint` if applicable
4. **Instructions, not explanations** — Tell the AI what to do
5. **Reference existing docs** — Use `@` to include context files

---

## Creating New Commands

1. Create command in `/catalyst/commands/new-command.md`
2. Add YAML frontmatter with at least `description`
3. Write instructions for the AI (not explanations for users)
4. Create pointers:
   - `.claude/commands/new-command.md`
   - `.github/prompts/new-command.prompt.md`
5. Test with `/new-command` in chat

### Pointer Template

**Claude Code** (`.claude/commands/name.md`):
```markdown
---
description: Same description as source
---

@catalyst/commands/name.md
```

**VS Code Copilot** (`.github/prompts/name.prompt.md`):
```markdown
---
description: Same description as source
---

@catalyst/commands/name.md
```

---

## Tool-Specific Commands

For commands that only work in one tool:
- **Claude only:** Add full content directly to `.claude/commands/`
- **Copilot only:** Add full content directly to `.github/prompts/`

No need to add to `/catalyst/commands/` — these are tool-specific, not shared.

---

## References

- [Claude Code Custom Commands](https://docs.anthropic.com/en/docs/claude-code/slash-commands)
- [VS Code Prompt Files](https://code.visualstudio.com/docs/copilot/chat/prompt-files)
