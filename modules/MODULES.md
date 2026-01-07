# Modules — Modular Architecture

Feature modules provide self-contained, removable domain logic that integrates with the Catalyst surface architecture.

---

## Goals

- Feature modules are **self-contained and removable**
- Clear separation between **app routing**, **domain logic**, and **infrastructure**
- Consistent structure across all modules
- Supabase migrations and seeders live **inside each module**

---

## Core Rules

### 1. Module Isolation

- All feature code lives in `modules/<module>/`
- A module **must not import** from another module
- A module may import only from:
  - Its own directory
  - `components/*` (shared UI components)
  - `lib/*` (global infrastructure)

**Deleting a module directory should require minimal cleanup elsewhere.**

### 2. Thin Routes

- `app/**` contains routing and composition only
- No business logic in route files
- Routes call module services and render module components

### 3. Components vs Lib vs Modules

| Folder | Purpose |
|--------|---------|
| `components/` | Reusable UI, hooks, utilities with **no domain meaning** |
| `lib/` | Global infrastructure (Supabase clients, env, config, utils) |
| `modules/` | Domain-specific logic, services, and components |

**Rule:** If logic is domain-specific, keep it inside the module.

### 4. Public Module API

Each module exposes a **single public surface** via `index.ts`:

```ts
// Good — import through the module's public API
import { ActivityFeed, useActivities } from '@/modules/activity'

// Bad — importing internal module files directly
import { ActivityCard } from '@/modules/activity/components/activity-card'
```

### 5. Server-only Code

Server-only logic must live in:
- `modules/<module>/server/`
- `lib/supabase/admin.ts`

**Never import server-only files into client components.**

---

## Folder Structure

```
modules/
├── MODULES.md                    # This file
├── <module>/
│   ├── MODULE.md                 # Module documentation
│   ├── components/               # Module-specific components
│   ├── lib/                      # Module-local helpers
│   ├── server/                   # Server-only logic
│   ├── queries/                  # DB queries / repositories
│   ├── services/                 # Domain services / use cases
│   ├── supabase/                 # Module-owned Supabase assets
│   │   ├── migrations/           # Module migrations only
│   │   ├── seeders/              # Module seed files only
│   │   └── cleanup.sql           # Cleanup script for this module
│   ├── validators/               # Zod schemas
│   ├── types/                    # TypeScript types
│   ├── constants.ts              # Module constants
│   └── index.ts                  # Module public API
└── ...

app/
├── (app)/                        # App surface routes
│   └── app/
│       └── <module>/             # Routes that use the module
├── (web)/                        # Web surface routes
└── ...

lib/                              # Global infrastructure (Supabase clients, config, utils)
supabase/                         # Root Supabase config (no module migrations here)
└── config.toml
```

---

## Import Rules

### Allowed

| From | To |
|------|----|
| `modules/*` | `components/*` |
| `modules/*` | `lib/*` |
| `modules/*` | Same module |
| `app/*` | `modules/*` (via public API) |

### Forbidden

| From | To | Why |
|------|----|-----|
| `modules/*` | Other `modules/*` | Breaks isolation |
| Client components | `server/*` | Server-only code |
| External | Module internals | Use public API only |

---

## Migration Rules

- Migrations are **append-only** — never edit once applied
- Each module owns its migrations in `modules/<module>/supabase/migrations/`
- Naming format: `YYYYMMDDHHMMSS_<description>.sql`

**Examples:**
- `modules/auth/supabase/migrations/20260108103000_profiles.sql`
- `modules/billing/supabase/migrations/20260108104500_invoices.sql`

---

## Seeding Rules

- Seed data lives in `modules/<module>/supabase/seeders/`
- `supabase/seed.sql` may orchestrate module seeders
- Seed files are ordered numerically: `001_`, `002_`, etc.

---

## Cleanup Rules

- Every module that adds migrations or seeders must include
  `modules/<module>/supabase/cleanup.sql`
- Update the cleanup script every time you add a migration or seeder
- The cleanup script should reverse schema changes and remove seeded data

---

## How to Remove a Module

Removing a module should be straightforward if isolation rules are followed:

### 1. Run the Module Cleanup Script

Run `modules/<module>/supabase/cleanup.sql` to drop module-owned data or schema.

### 2. Remove the Module Directory

```bash
rm -rf modules/<module>
```

### 3. Remove Route References

Delete or update any routes in `app/` that import from the module:

---

## Guiding Principle

If a feature can’t be deleted cleanly, it isn’t a module.

Infrastructure is shared.
Domain logic is modular.
Routes are disposable.
