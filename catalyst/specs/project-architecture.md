# Catalyst — Project Architecture Document (v4)

## 1. Overview

This document defines **how Catalyst is built technically** — the stack, patterns, conventions, and structures that make the kit work.

It covers:
- Technology stack and key dependencies
- Folder structure and organisation
- Coding patterns and conventions
- Data and API patterns
- AI integration patterns

**Update frequency:** When technical decisions change, new patterns are adopted, or significant refactors occur.

---

## 2. Technology Stack

### Core Framework
- **Next.js 15** (App Router) — React framework with server components, route groups, and layouts
- **React 19** — UI library with hooks, suspense, and server components
- **TypeScript** — Type safety across the codebase

### Styling
- **Tailwind CSS 4** — Utility-first CSS framework
- **CSS Custom Properties** — Design tokens in `design/shared.css`
- **CSS Layers** — `@layer` for predictable specificity

### UI Components
- **shadcn/ui** — Copy-paste component library built on Radix/base-ui
- **base-ui** — Accessible, unstyled primitives
- **Lucide React** — Icon library

### Authentication (Optional)
- **Supabase Auth** — When auth is needed
- **Next.js Middleware** — Route protection

### Development
- **pnpm** — Package manager (required)
- **ESLint** — Code linting
- **Prettier** — Code formatting

---

## 3. Folder Structure

```
app/                          # Routes and surfaces
├── globals.css               # Global styles, imports design system
├── layout.tsx                # Root layout
├── (web)/                    # Marketing surface
│   ├── layout.tsx            # Surface layout
│   ├── page.tsx              # Landing page
│   ├── web.css               # Surface-specific styles
│   └── _surface/             # Shell and surface components
├── (app)/                    # Application surface
├── (docs)/                   # Documentation surface
├── (present)/                # Presentations surface
├── (catalyst)/               # Project dashboard surface
└── api/                      # API routes

catalyst/                     # Methodology and project artifacts
├── specs/                    # Core project documents
├── briefs/                   # Individual work items (PRDs)
├── prompts/                  # AI prompts and templates
├── commands/                 # Slash command definitions
└── inspiration/              # Visual references for brand

components/                   # Shared components
├── core/                     # Primitives (Stack, Row, Text, etc.)
├── ui/                       # shadcn components
├── shared/                   # Project-specific composed components
├── layout/                   # Shell building blocks
└── vendor/                   # Third-party wrappers

design/                       # Shared styles
├── shared.css                # Design tokens
├── animate.css               # Animations
├── helpers.css               # Utility classes
└── print.css                 # Print styles

lib/                          # Utilities
├── config.ts                 # App configuration
├── navigation.ts             # Navigation items
├── utils.ts                  # Utility functions
└── hooks/                    # Custom React hooks

modules/                      # Feature modules (when needed)
```

### Key Conventions

- **Route Groups** `(name)/` — Organise routes without affecting URLs
- **Private Folders** `_surface/` — Next.js ignores `_` prefixed folders for routing
- **Colocation** — Surface-specific code lives with the surface
- **Barrel Exports** — `index.ts` files for clean imports

---

## 4. Surfaces Architecture

Surfaces are distinct experiences within the codebase, each with its own layout, styling, and purpose.

### Structure Per Surface
```
app/(surface)/
├── SURFACE.md        # Documentation
├── surface.css       # Styles (imported by layout)
├── layout.tsx        # Shell wrapper
├── _surface/         # Private folder
│   └── surface-shell.tsx
└── [routes]/         # Route folders
```

### Shell Pattern
Shells compose layout primitives into complete page structures:

```tsx
<Shell>
  <Shell.Sidebar>...</Shell.Sidebar>
  <Shell.Header>...</Shell.Header>
  <Shell.Content>{children}</Shell.Content>
</Shell>
```

### Available Surfaces

| Surface | Route Group | Purpose |
|---------|-------------|---------|
| Web | `(web)` | Marketing, landing pages |
| App | `(app)` | Authenticated application |
| Docs | `(docs)` | Documentation |
| Present | `(present)` | Slide presentations |
| Catalyst | `(catalyst)` | Project dashboard |

---

## 5. Component Patterns

### Component Hierarchy

1. **Core Primitives** (`components/core/`) — Layout and typography
   - `Stack`, `Row`, `Grid` — Flex layouts with consistent gaps
   - `Text`, `Title` — Typography with variants
   - `Container`, `Section` — Page structure
   - `Center` — Centering utility

2. **UI Components** (`components/ui/`) — Interactive elements (shadcn)
   - `Button`, `Input`, `Select` — Form elements
   - `Dialog`, `Sheet`, `Dropdown` — Overlays
   - `Tabs`, `Accordion` — Navigation

3. **Shared Components** (`components/shared/`) — Project-specific
   - Composed from primitives and UI
   - Used across multiple surfaces

4. **Layout Components** (`components/layout/`) — Shell building blocks
   - `Shell`, `Sidebar`, `Header`, `Nav`

### Decision Flow
```
Need layout?        → Use primitive (Stack, Row, Grid)
Need UI element?    → Check ui/, install from shadcn if missing
Need composed?      → Check shared/, create if missing
One-off for page?   → Inline it
```

### Naming Convention

| Folder | Prefix | Examples |
|--------|--------|----------|
| `core/` | `core-` | `core-stack`, `core-text` |
| `ui/` | `ui-` | `ui-button`, `ui-tabs` |
| `layout/` | `layout-` | `layout-shell`, `layout-sidebar` |
| `shared/` | semantic | `stat-card`, `user-menu` |
| `_surface/` | surface | `web-shell`, `app-shell` |

---

## 6. Styling Patterns

### Design Tokens
Defined in `design/shared.css` as CSS custom properties:

```css
:root {
  --color-primary: oklch(0.7 0.15 250);
  --color-background: oklch(0.99 0 0);
  --radius-md: 0.5rem;
}
```

### Usage Rules

1. **Always use `--color-` prefix** — `var(--color-background)` not `var(--background)`
2. **Use oklch for transparency** — `oklch(from var(--color-primary) l c h / 0.1)`
3. **No spacing/radius variables** — Use direct values like `1.5rem`
4. **Tailwind for utilities** — Colors, spacing, responsive
5. **Custom CSS for complex** — Animations, advanced layouts

### CSS Layers
```css
@layer components {
  /* Base component styles */
}
@layer utilities {
  /* Tailwind utilities — always wins */
}
```

---

## 7. Data Patterns

### Current Stage: POC
At POC stage, data patterns are intentionally simple:

- **Static data** — Hardcoded in components or lib files
- **File-based** — Markdown files for content (briefs, specs)
- **Environment variables** — Configuration in `.env.local`

### When Database is Needed (MVP+)
- **Supabase** — Postgres database with auth
- **Server Components** — Data fetching in React Server Components
- **Server Actions** — Mutations via Next.js server actions

### API Routes
Located in `app/api/`:
```
app/api/
├── auth/           # Authentication endpoints
└── [resource]/     # Resource-specific endpoints
```

**Critical:** API routes with side effects must use POST/DELETE, not GET (prefetch risk).

---

## 8. AI Integration Patterns

### Documentation at Every Level
- `AGENTS.md` — Entry point for AI agents (project root)
- `catalyst/*.md` — Framework concepts and patterns
- Folder-level docs — Context for specific areas

### Predictable Patterns
AI agents work best with:
- Same structure for every surface
- Consistent component organisation
- Explicit naming conventions
- No hidden behavior or magic

### Slash Commands
Source of truth: `catalyst/commands/`
- Tool-specific pointers in `.claude/commands/` and `.github/prompts/`
- Commands: init, brief, audit, debug, harden, align, status

---

## 9. Key Technical Decisions

### Why Next.js App Router?
- **Server components** — Less JavaScript shipped to client
- **Route groups** — Organise surfaces without URL impact
- **Layouts** — Persistent layouts per surface
- **Modern React** — Suspense, streaming, server actions

### Why shadcn/ui?
- **Own your components** — Code in repo, not node_modules
- **Copy, don't abstract** — Components are starting points
- **Upgrade deliberately** — Check diff, apply what you want

### Why Primitives?
- **Encode patterns** — `Stack` means "vertical container with consistent gaps"
- **AI-readable intent** — Agents understand layout intent
- **Single source of truth** — Change token, all instances update

### Why Colocation?
- **No orphaned styles** — Delete surface, delete its CSS
- **Clear ownership** — `app.css` only affects app surface
- **Easy cleanup** — Delete folder, surface is gone

---

## 10. Technical Constraints

### Required
- **pnpm** — Not npm, yarn, or bun
- **TypeScript** — No plain JavaScript
- **App Router** — Not Pages Router

### Avoided
- **Heavy dependencies** — Prefer built-in or lightweight
- **Magic** — Explicit over implicit behavior
- **Premature optimization** — Simple patterns first

### Performance Targets (POC)
- **Lighthouse** — 90+ on desktop
- **Bundle size** — Monitor but don't optimize yet
- **Build time** — Under 60 seconds

---

## Maintaining This Document

Update this Architecture Document when:
- Technology stack changes (new framework, library)
- Folder structure is reorganised
- New patterns are adopted project-wide
- Significant technical decisions are made

Do not update for: Sprint-level features, minor component changes, or routine code.

**Related docs:**
- `project-vision.md` — Why Catalyst exists
- `project-experience.md` — Who uses it and how
- `project-brand.md` — How it looks and sounds
