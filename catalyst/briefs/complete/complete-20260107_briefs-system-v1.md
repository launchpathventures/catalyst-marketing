# Catalyst Briefs System — Cloud Agent Brief
> For a Cloud Agent to implement v1 of the formalised briefs structure and Catalyst surface

---

## What is Catalyst?

Catalyst is an **AI-assisted development kit** — a method and starter kit for building web apps faster with AI coding agents.

### The Method
A structured delivery workflow that progresses through 4 stages:
- **POC** (Proof of Concept) — Validate the idea works
- **MVP** (Minimum Viable Product) — Real users, real feedback
- **MMP** (Minimum Marketable Product) — Ready for paying customers
- **PROD** (Production) — Enterprise-ready, fully hardened

### The Kit
A Next.js starter with surfaces (web, app, docs, etc.), design system, and AI-friendly documentation.

### Key Principles
1. **Proof-led alignment** — Show working software, not just documents
2. **Durable decisions** — Capture decisions in artefacts that persist
3. **Staged advancement** — Harden deliberately as you advance through stages
4. **Human-led, AI-assisted** — Humans make decisions; AI helps execute

---

## Why This Matters

Catalyst projects often have multiple humans and AI agents working in parallel. Currently:

- **Briefs are ad-hoc** — no consistent structure, hard to find what's active
- **Visibility is poor** — "who is working on what?" requires asking around
- **Catalyst info is scattered** — version, specs, briefs are in different places

This brief addresses:

1. **Formalised Briefs** — structured naming and metadata so teams know what's happening
2. **Catalyst Surface** — a new `(catalyst)` surface to view project info and briefs dashboard

Both must be **helpful but optional** — they reduce friction, they don't add process.

---

## Design Constraints (Non-Negotiable)

These constraints come from Catalyst's core philosophy:

| Constraint | Why |
|------------|-----|
| **Briefs are still just markdown** | Anyone can create a brief with a text editor. No tooling required. |
| **State prefix in filename** | Enables sorting in file explorer. `active-` briefs group together. |
| **Metadata lives in frontmatter** | Single source of truth. No separate JSON files to sync. |
| **Dashboard is read-only** | It shows state, it doesn't manage work. Not a project management tool. |
| **Optional, not mandatory** | Teams can ignore the system entirely. No required fields that block progress. |
| **Surface follows existing patterns** | New `(catalyst)` surface uses same shell/layout patterns as other surfaces. |

---

## Part 1: Formalised Briefs System

### 1.1 File Naming Convention

Briefs use a **state prefix** for sorting in file explorers and easy grep:

```
{state}-{date}_{brief-name}.md
```

**Examples:**
- `active-20260107_auth-flow-redesign.md`
- `draft-20260106_api-rate-limiting.md`
- `complete-20260103_docs-workflow-pages.md`
- `blocked-20260105_payment-integration.md`

**Why prefixes work:**
- `active-` briefs sort together at the top
- `complete-` and `archived-` sink to the bottom
- AI agents can easily: `ls active-*.md` or `grep -l "^active-"`
- Date provides secondary sort within each state
- Humans can scan the folder without opening files

**State values (lowercase for sorting):**
- `draft` — Not started, still being written
- `active` — Currently being worked on
- `blocked` — Waiting on something external
- `complete` — Work is done
- `archived` — No longer relevant (can move to subfolder)

### 1.2 Brief Structure

Every brief can optionally include YAML frontmatter for richer metadata:

```markdown
---
title: "Auth Flow Redesign"
assignee: "@sarah"
created: 2026-01-05
updated: 2026-01-07
target: 2026-01-12
stage: mvp
tags: [auth, ux, security]
---

# Auth Flow Redesign

Brief content follows...
```

### 1.3 Frontmatter Schema

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `title` | string | No | Human-readable title (defaults to first H1 if missing) |
| `assignee` | string | No | Who's working on this (human handle or "cloud-agent") |
| `created` | date | No | When the brief was created |
| `updated` | date | No | Last modification date |
| `target` | date | No | Target completion date (not a deadline, a goal) |
| `stage` | enum | No | `poc`, `mvp`, `mmp`, `prod` — what stage this work targets |
| `tags` | array | No | Free-form tags for filtering |

**Note:** State is derived from the filename prefix, not frontmatter. This keeps the filename as source of truth for sorting.

**Key principle:** All fields are optional. A brief with just a state prefix and name is valid.

### 1.4 Folder Structure

```
catalyst/
├── briefs/
│   ├── active-20260107_auth-flow.md
│   ├── active-20260106_api-refactor.md
│   ├── draft-20260107_new-feature.md
│   ├── blocked-20260105_payment.md
│   ├── complete-20260103_docs-pages.md
│   └── _archive/                      # Optional: move old briefs here
│       └── archived-20251201_old-feature.md
```

**Optional `_archive/` subfolder:** Teams can move completed/archived briefs here to keep the main folder clean. The underscore prefix marks it as a private folder (consistent with `_surface/` pattern).

### 1.5 State Transitions

When working on a brief:

1. **Starting work:** Rename `draft-` → `active-`
2. **Hit a blocker:** Rename `active-` → `blocked-`
3. **Blocker resolved:** Rename `blocked-` → `active-`
4. **Work complete:** Rename `active-` → `complete-`
5. **No longer relevant:** Rename to `archived-` or move to `_archive/`

This is a **convention, not enforcement**. No tooling required — just rename the file.

---

## Part 2: Catalyst Surface

### 2.1 Why a New Surface?

Currently, Catalyst information is scattered:
- Version info: nowhere visible
- Project specs: in `/catalyst/specs/` (files only)
- Briefs: in `/catalyst/briefs/` (files only)
- Method docs: in `/catalyst/*.md` (files only)

A **Catalyst surface** provides a single place to see project status.

### 2.2 Surface Structure

```
app/
├── (catalyst)/
│   ├── CATALYST.md              # Surface documentation
│   ├── catalyst.css             # Surface styles (minimal)
│   ├── layout.tsx               # Uses CatalystShell
│   ├── _surface/
│   │   ├── catalyst-shell.tsx   # Shell component
│   │   └── index.ts             # Barrel export
│   └── catalyst/
│       ├── page.tsx             # Overview: version, specs status
│       └── briefs/
│           └── page.tsx         # Briefs dashboard
```

### 2.3 Catalyst Overview Page (`/catalyst`)

The main page shows:

1. **Catalyst Version** — Read from `package.json` or a version file
2. **Project Specs Status** — Which specs exist and their last-modified dates:
   - Vision Document: ✓ exists / ✗ missing
   - Architecture Document: ✓ exists / ✗ missing
   - Voice Document: ✓ exists / ✗ missing
   - Requirements/PRD: ✓ exists / ✗ missing
3. **Quick Links** — To briefs, prompts docs, method docs
4. **Current Stage** — If defined in specs (POC/MVP/MMP/PROD)

**Design:** Simple, clean, informational. Similar to a project README rendered as a page.

### 2.4 Briefs Dashboard (`/catalyst/briefs`)

The briefs dashboard:

1. **Reads all `.md` files in `/catalyst/briefs/`** (excluding `_archive/` by default)
2. **Parses filename for state and date**
3. **Parses YAML frontmatter** for additional metadata (with graceful fallback)
4. **Displays a table/card grid:**
   - State (color-coded badge)
   - Title (linked to open the file — see note below)
   - Assignee
   - Target date
   - Stage
   - Tags
5. **Default filter:** Show `active` and `blocked` first, then `draft`. Hide `complete` and `archived`.
6. **Filter controls:** Toggle visibility of each state

**File linking:** Since briefs are markdown files (not pages), link to:
- The file in the repo (GitHub/GitLab link if available)
- Or show a "copy path" button for local editing
- Or render the brief content inline in a modal/drawer

**No editing capability** — this is read-only. Editing happens in the IDE.

### 2.5 Shell Design

The Catalyst shell should be **minimal and functional**:

- Simple header with "Catalyst" title and nav
- No sidebar (content is simple enough)
- Similar to a simplified docs shell
- Mobile-friendly

**Navigation:**
- Overview (`/catalyst`)
- Briefs (`/catalyst/briefs`)
- (Future: Prompts, Audits, etc.)

### 2.6 Route Protection (Optional)

Consider whether `/catalyst` should be:
- **Public** — visible to anyone (current approach for docs)
- **Protected** — requires auth (if briefs contain sensitive info)
- **Dev-only** — hidden in production builds

**Recommendation for v1:** Public, but add a note that teams can protect it if needed. Add `noindex` meta tag to keep it out of search engines.

---

## Part 3: Implementation Details

### 3.1 Brief Parsing Utility

Create `/lib/briefs.ts`:

```typescript
/**
 * CATALYST - Brief parsing utilities
 */

import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

export type BriefState = 'draft' | 'active' | 'blocked' | 'complete' | 'archived'

export interface Brief {
  // From filename
  filename: string
  state: BriefState
  date: string | null
  slug: string
  
  // From frontmatter (optional)
  title: string
  assignee?: string
  created?: string
  updated?: string
  target?: string
  stage?: 'poc' | 'mvp' | 'mmp' | 'prod'
  tags?: string[]
  
  // Raw content
  content: string
}

export function parseBriefFilename(filename: string): {
  state: BriefState
  date: string | null
  slug: string
} {
  // Pattern: {state}-{date}_{slug}.md or {state}-{slug}.md
  const match = filename.match(/^(draft|active|blocked|complete|archived)-(\d{8})?_?(.+)\.md$/)
  
  if (!match) {
    // Fallback for non-conforming files
    return {
      state: 'draft',
      date: null,
      slug: filename.replace('.md', '')
    }
  }
  
  return {
    state: match[1] as BriefState,
    date: match[2] || null,
    slug: match[3]
  }
}

export async function getBriefs(includeArchive = false): Promise<Brief[]> {
  const briefsDir = path.join(process.cwd(), 'catalyst', 'briefs')
  const files = fs.readdirSync(briefsDir)
  
  const briefs: Brief[] = []
  
  for (const filename of files) {
    if (!filename.endsWith('.md')) continue
    if (filename.startsWith('_')) continue // Skip _archive folder marker files
    
    const filePath = path.join(briefsDir, filename)
    const stat = fs.statSync(filePath)
    if (stat.isDirectory()) continue
    
    const fileContent = fs.readFileSync(filePath, 'utf-8')
    const { data: frontmatter, content } = matter(fileContent)
    const { state, date, slug } = parseBriefFilename(filename)
    
    if (!includeArchive && state === 'archived') continue
    
    briefs.push({
      filename,
      state,
      date,
      slug,
      title: frontmatter.title || extractTitle(content) || slug,
      assignee: frontmatter.assignee,
      created: frontmatter.created,
      updated: frontmatter.updated,
      target: frontmatter.target,
      stage: frontmatter.stage,
      tags: frontmatter.tags,
      content
    })
  }
  
  // Sort: active first, then blocked, draft, complete, archived
  // Within each state, sort by date descending
  const stateOrder: Record<BriefState, number> = {
    active: 0,
    blocked: 1,
    draft: 2,
    complete: 3,
    archived: 4
  }
  
  return briefs.sort((a, b) => {
    if (stateOrder[a.state] !== stateOrder[b.state]) {
      return stateOrder[a.state] - stateOrder[b.state]
    }
    // Within same state, sort by date descending
    return (b.date || '').localeCompare(a.date || '')
  })
}

function extractTitle(content: string): string | null {
  const match = content.match(/^#\s+(.+)$/m)
  return match ? match[1] : null
}
```

### 3.2 Specs Status Utility

Create `/lib/specs.ts`:

```typescript
/**
 * CATALYST - Specs status utilities
 */

import fs from 'fs'
import path from 'path'

export interface SpecStatus {
  name: string
  filename: string
  exists: boolean
  lastModified?: Date
}

export function getSpecsStatus(): SpecStatus[] {
  const specsDir = path.join(process.cwd(), 'catalyst', 'specs')
  
  const specs = [
    { name: 'Vision', filename: 'project-vision.md' },
    { name: 'Architecture', filename: 'project-architecture.md' },
    { name: 'Voice', filename: 'project-voice.md' },
    { name: 'Requirements', filename: 'project-requirements.md' },
  ]
  
  return specs.map(spec => {
    const filePath = path.join(specsDir, spec.filename)
    const exists = fs.existsSync(filePath)
    
    return {
      name: spec.name,
      filename: spec.filename,
      exists,
      lastModified: exists ? fs.statSync(filePath).mtime : undefined
    }
  })
}
```

### 3.3 Package Dependency

Add `gray-matter` for frontmatter parsing:

```bash
pnpm add gray-matter
```

---

## Part 4: Updating AGENTS.md

Add a section to AGENTS.md explaining the briefs convention:

```markdown
## Briefs Convention

Briefs live in `/catalyst/briefs/`. They use a **state prefix** for easy sorting:

```
{state}-{date}_{brief-name}.md
```

**Examples:**
- `active-20260107_auth-flow.md` — Currently being worked on
- `draft-20260106_new-feature.md` — Not started yet
- `complete-20260103_docs-pages.md` — Finished

**States:** `draft`, `active`, `blocked`, `complete`, `archived`

**Changing state:** Just rename the file. No tooling required.

**Optional frontmatter:**
```yaml
---
title: "Human Readable Title"
assignee: "@username"
stage: mvp
tags: [auth, api]
---
```

**Dashboard:** View all briefs at `/catalyst/briefs`
```

---

## Implementation Checklist

### Phase 1: Utilities & Types
- [ ] Install `gray-matter` dependency
- [ ] Create `/lib/briefs.ts` with parsing utilities
- [ ] Create `/lib/specs.ts` with specs status utilities
- [ ] Add TypeScript types for briefs

### Phase 2: Catalyst Surface
- [ ] Create `app/(catalyst)/` route group
- [ ] Create `catalyst.css` (minimal styles)
- [ ] Create `_surface/catalyst-shell.tsx`
- [ ] Create `layout.tsx` using the shell
- [ ] Create overview page at `/catalyst/page.tsx`
- [ ] Create briefs dashboard at `/catalyst/briefs/page.tsx`
- [ ] Add `CATALYST.md` surface documentation

### Phase 3: Migrate Existing Briefs
- [ ] Rename existing briefs to use state prefix convention
- [ ] Add frontmatter to existing briefs
- [ ] Create `_archive/` subfolder

### Phase 4: Documentation
- [ ] Add briefs section to AGENTS.md
- [ ] Update any references to briefs folder

---

## Acceptance Criteria

1. **Filename convention works** — Briefs with state prefix sort correctly in file explorer
2. **Briefs without frontmatter work** — Title extracted from H1, state from filename
3. **Dashboard renders** — Shows all briefs with state, assignee, dates
4. **Filtering works** — Active/blocked shown by default, complete/archived hidden
5. **Catalyst overview works** — Shows version and specs status
6. **No external dependencies** — Works at build time, no database
7. **Mobile-friendly** — Dashboard works on small screens

---

## Research Guidance

Before implementing, research:

| Topic | What to Research |
|-------|------------------|
| gray-matter | YAML frontmatter parsing, edge cases |
| File system in Next.js | Reading files at build time (App Router) |
| Existing surfaces | How `(docs)` and `(app)` surfaces are structured |
| Badge components | Existing UI components for state badges |

---

## Out of Scope (v1)

Keep v1 simple. These are for later:

- **Brief templates** — Predefined structures for common brief types
- **State machine enforcement** — Auto-validation of transitions
- **Notifications** — Alerting when briefs change state
- **History** — Tracking state changes over time
- **Inline editing** — Edit briefs from the dashboard
- **Brief content rendering** — Show full brief in a modal/drawer

---

## Files to Create/Modify

| Action | File | Purpose |
|--------|------|---------|
| Create | `/lib/briefs.ts` | Brief parsing utilities |
| Create | `/lib/specs.ts` | Specs status utilities |
| Create | `/app/(catalyst)/layout.tsx` | Surface layout |
| Create | `/app/(catalyst)/catalyst.css` | Surface styles |
| Create | `/app/(catalyst)/_surface/catalyst-shell.tsx` | Shell component |
| Create | `/app/(catalyst)/_surface/index.ts` | Barrel export |
| Create | `/app/(catalyst)/catalyst/page.tsx` | Overview page |
| Create | `/app/(catalyst)/catalyst/briefs/page.tsx` | Briefs dashboard |
| Create | `/app/(catalyst)/CATALYST.md` | Surface documentation |
| Modify | `/AGENTS.md` | Add briefs convention section |
| Modify | Existing briefs | Rename with state prefix, add frontmatter |

---

## Success Metrics

After v1:
- Humans can scan `/catalyst/briefs/` and immediately see what's active
- AI agents can `ls active-*.md` to find current work
- Dashboard provides quick overview without opening files
- Catalyst surface shows project health at a glance
- Teams who don't want this can ignore it entirely

---

## Appendix: Example Briefs

### Minimal Brief (no frontmatter)

Filename: `active-20260107_api-refactor.md`

```markdown
# API Refactor

## Goal
Consolidate API routes into a consistent pattern.

## Tasks
- [ ] Audit existing routes
- [ ] Define standard response format
- [ ] Migrate routes one by one
```

### Full Brief (with frontmatter)

Filename: `active-20260105_auth-flow-redesign.md`

```markdown
---
title: "Auth Flow Redesign"
assignee: "@sarah"
created: 2026-01-05
updated: 2026-01-07
target: 2026-01-12
stage: mvp
tags: [auth, ux, security]
---

# Auth Flow Redesign

## Context
The current auth flow has too many steps and confuses users...

## Requirements
- Single-page login/signup
- Magic link as primary method
- Password as fallback
- Remember device option

## Acceptance Criteria
- [ ] Login completes in < 3 clicks
- [ ] Error messages are human-readable
- [ ] Works on mobile

## Notes
See Figma designs: [link]
```
