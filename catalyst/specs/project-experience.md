# Catalyst — Project Experience Document (v1)

## 1. Purpose & Context

This document defines **who uses Catalyst and how they experience it**.

It captures:
- The users and personas that matter most
- The key journeys they take through the product
- The feature areas that support those journeys

The Experience Document bridges Vision (why we exist) and Architecture (how it's built).

**Update frequency:** When personas change, new user types emerge, or significant features are added.

---

## 2. Users & Personas

### Primary Personas

#### Delivery Lead (Agency or Enterprise)
**Tagline:** "Move fast without breaking governance."

**Who they are:** Responsible for project outcomes. Needs speed without sacrificing defensibility.

**Core needs:**
- A method that reduces debate and prevents drift
- Fast proof-to-stakeholder cycles
- A reliable path from prototype to production

**Key tension:** Speed vs governance. Wants to move fast but can't afford "prototype chaos."

---

#### Partner Agency / Consultancy
**Tagline:** "Standardise the 90%, customise the 10%."

**Who they are:** Teams moving beyond low-code, adopting modern delivery practices.

**Core needs:**
- A repeatable model the whole team can learn (not hero-led)
- Credible outputs that build client trust quickly
- A safe path to production so early wins don't become liabilities

**Key tension:** Capability vs capacity. Wants enterprise-quality without enterprise overhead.

---

#### Solo Builder / Founder
**Tagline:** "From vibe code to production code."

**Who they are:** Building fast, wearing many hats, needs structure without bureaucracy.

**Core needs:**
- Speed without losing the thread
- Decisions captured so the build stays steerable
- A staged pathway to harden what's proven, not everything upfront

**Key tension:** Momentum vs maintainability. AI gets you started fast, but real apps need auth, databases, and architecture that scales.

---

### Secondary Users

These users are supported by the system but don't typically adopt Catalyst directly:

- **Developers** — Use the kit and follow the conventions
- **Designers** — Contribute to brand/experience, work within surfaces
- **Stakeholders** — View proofs, make decisions at checkpoints

---

## 3. User Journeys

### Journey A: First-Time Setup
**Persona:** Any primary persona, new to Catalyst

1. **Discover** — Find Catalyst via docs, recommendation, or RIVER
2. **Orient** — Read AGENTS.md and CATALYST.md to understand the approach
3. **Start** — Choose Proof-First (build immediately) or Intent-First (create specs first)
4. **Configure** — Set up surfaces, remove unused ones, customize to project
5. **First proof** — Build something stakeholders can interact with

**Success:** Working proof in hand, method understood, ready for iteration.

---

### Journey B: Running a Sprint
**Persona:** Delivery Lead running an active project

1. **Create brief** — Scope the next piece of work
2. **Assign** — Delegate to AI agent or team member
3. **Build** — Execute against the brief
4. **Review** — Check work against brief requirements
5. **Decide** — Approve, request changes, or advance to next stage

**Success:** Brief completed, decisions captured, ready for next sprint.

---

### Journey C: Proof to Production
**Persona:** Delivery Lead or Founder advancing a validated proof

1. **Validate** — Confirm proof solves the right problem
2. **Assess** — Review what's missing for next stage (MVP, MMP, PROD)
3. **Plan** — Create briefs for hardening work
4. **Execute** — Add auth, real data, error handling, polish
5. **Advance** — Deliberately promote to next stage

**Success:** Production-ready system without "accidental production."

---

### Journey D: Stakeholder Alignment
**Persona:** Stakeholders viewing proofs

1. **Receive** — Get invitation to review proof
2. **Explore** — Interact with working software
3. **React** — Provide feedback on real thing (not mockups)
4. **Decide** — Approve direction, request changes, or stop
5. **Trust** — Confidence builds through repeated cycles

**Success:** Decisions made on reality, not speculation.

---

## 4. Feature Areas

Features organized by the experience they support:

### Surfaces
Multiple experiences in one codebase — each serves a different need.

| Surface | Audience | Purpose |
|---------|----------|---------|
| `(web)` | Visitors | Marketing, landing pages |
| `(app)` | Users | Authenticated application |
| `(docs)` | Developers | Documentation, guides |
| `(present)` | Stakeholders | Presentations, demos |
| `(catalyst)` | Team | Project status, briefs dashboard |

### Briefs System
Structured way to scope, track, and complete work.

- State-based naming for easy sorting
- Clear handoff between human and AI
- Completion notes for continuity

### Component Architecture
Predictable patterns for building UI.

- Primitives for layout and typography
- UI library (shadcn) for interactive elements
- Shared components for project-specific patterns

### AI Integration
First-class support for AI-assisted development.

- AGENTS.md as entry point
- Folder-level documentation
- Slash commands for common workflows

---

## 5. Experience Principles

Principles that guide how Catalyst should feel:

1. **Runnable over theoretical** — Every doc should enable action
2. **Proof over promise** — Show working software early
3. **Decisions over discussion** — Capture what was decided, move on
4. **Staged over perfect** — POC quality ≠ production quality
5. **Repeatable over heroic** — Anyone should be able to run it

---

## Maintaining This Document

Update this Experience Document when:
- New user types emerge that aren't covered
- Key journeys change significantly
- Major features are added that affect how people work

Do not update for: Sprint-level features, minor UI changes, or technical implementation details.
