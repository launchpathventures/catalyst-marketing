# CATALYST - Brief Workflow

**Build the right thing, fast.**

This document tells AI agents how to work on briefs. Read this before starting any brief.

---

## What is a Brief?

A Brief is a PRD (Product Requirements Document) for a specific feature or phase of work. Briefs live in `/catalyst/briefs/`.

**Key distinction:** Core docs (Vision, Experience, Brand, Architecture) define the project. Briefs define individual work items.

---

## Brief States

Briefs use a **state prefix** for easy sorting:

```
{state}-{date}_{brief-name}.md
```

| State | Meaning | When to Use |
|-------|---------|-------------|
| `_blocked` | Stuck, needs human attention | You can't continue without human input |
| `_review` | Done, awaiting human review | You finished the work |
| `active` | Currently being worked on | You're implementing this now |
| `approved` | Scoped and ready to start | Human approved, ready to pick up |
| `backlog` | Draft, not yet prioritised | Ideas, not ready for work |

**Underscore prefixes (`_blocked`, `_review`) sort first** — they need human attention.

---

## ⚠️ AI Agent Workflow (CRITICAL)

When implementing a brief, you **must** update the brief state:

### Starting Work

1. **Verify state:** Brief should be `approved-` or `backlog-`
2. **Rename the file:** `approved-` → `active-` (or `backlog-` → `active-`)
3. Begin implementation

### Completing Work

1. Finish implementation
2. **Update the acceptance checklist:** Tick items as completed, add notes where relevant
3. **Add a completion note** at the end of the brief (see template below)
4. **Rename the file:** `active-` → `_review-`

#### Completion Note Template

Add this section at the end of the brief before renaming to `_review-`:

```markdown
---

## Completion Notes

**Completed by:** [agent/session identifier]
**Date:** [YYYY-MM-DD]

### What was delivered
- [Summary of what was built]

### What needs human review
- [Specific areas to check]

### Known limitations
- [Any shortcuts or deferred items]
```

### If Blocked

1. **Rename the file:** `active-` → `_blocked-`
2. Document what you're blocked on in the brief or conversation

---

## Example File Renames

Starting work on `approved-20260107_auth-flow.md`:
```
approved-20260107_auth-flow.md  →  active-20260107_auth-flow.md
```

Completing work:
```
active-20260107_auth-flow.md  →  _review-20260107_auth-flow.md
```

Getting blocked:
```
active-20260107_auth-flow.md  →  _blocked-20260107_auth-flow.md
```

---

## Completed/Archived Briefs

After human review:
- **Approved:** Move to `complete/` folder with `complete-` prefix
- **Canned:** Move to `archive/` folder with `archive-` prefix

---

## Creating New Briefs

Use the prompt at `catalyst/prompts/brief-requirements.md` to create new briefs.

Every brief should include this callout under the title:

```markdown
> **Catalyst Brief** — Read [AGENTS.md](../AGENTS.md) and [BRIEFS.md](BRIEFS.md) before implementing.
```

---

## Dashboard

View all briefs at `/catalyst/briefs` in the app.
