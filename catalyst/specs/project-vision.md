# Catalyst — Project Vision Document (v5)

## 1. Project Purpose & Context

### The One-Liner
**Build the right thing, fast.**

AI can build quickly. Catalyst helps you build **the right thing**.

### The Problem
Speed isn't the problem — **drift is**.

Over the last decade of enterprise delivery, the bottleneck hasn't been "can we build it?" It's been everything that sits around build:

- Discovery that produces documents, not decisions
- Wireframes that become "the truth" and still need rebuilding into real software
- Translation gaps (workshop → docs → design → build → rebuild)
- Stakeholders seeing the real thing too late, then steering late
- Prototypes quietly becoming production without hardening
- Delivery success depending on a specific person holding context

AI changes the speed of making, but it **doesn't automatically improve direction**. When you can build fast, it becomes easier to build the wrong thing fast. Speed without structure creates invisible risk.

### The Answer
Catalyst is the AI-first way to ship production-ready outcomes in weeks instead of months — by keeping teams aligned while AI helps them build fast.

**A method and a kit — working together:**

- **The Method** — A repeatable delivery rhythm that keeps AI builds aligned and stakeholders in the loop
- **The Kit** — Surfaces, components, and conventions AI can follow out of the box

Catalyst is developed by RIVER Group for our own delivery, and can be used as a DIY starter kit for your own projects, or as a managed service by RIVER.

---

## 2. North Star & Desired Outcomes

### North Star
Build the right thing, fast — then graduate it safely to production.

A simple, repeatable delivery system that lets teams prove value in days, reduce drift and rebuilds, and launch with confidence.

### Desired Outcomes
- **Prove value in days** — not months of translation loops
- **Reduce drift and rebuilds** — steer on working proof, capture decisions that stick
- **Launch with confidence** — clear stages from POC through to production
- Replace wireframes-as-truth with **proof-led alignment** (wireframes remain optional)
- Support multiple surfaces (often combined): **web, docs, app, presentation** so stakeholders can understand the story, the decisions, and the proof in one sitting

### The Delivery Stages
Clear stages so you always know where you are and what's next:

| Stage | Focus | What "Good" Looks Like |
|-------|-------|------------------------|
| **POC** | Validate the idea | Ship something stakeholders can see and steer on. Rough is fine. |
| **MVP** | Test with users | Real users, real feedback. Core flows working. |
| **MMP** | Public launch | Ready for paying customers. Polished UI, proper error handling. |
| **PROD** | Stability & scale | Enterprise-ready, security hardened, monitored. |

---

## 3. Decision Principles

These principles guide decisions when trade-offs arise:

- **Speed isn't the problem; drift is.** Alignment is the scarce resource.
- **Proof beats speculation.** Default to working proof as the alignment tool.
- **Decisions must be durable.** If a decision isn't captured, it wasn't made (it'll be re-litigated).
- **Stage the quality.** POC quality is not MVP quality; MVP is not production.
- **No accidental production.** Production is a choice, not an accident.
- **Opinionated, not authoritarian.** Catalyst is suggested steering; teams can override intentionally.
- **Repeatability over heroics.** A new team member should be able to run the system.
- **Clarity over cleverness.** The kit should be obvious for humans and AI to extend.

---

## 4. Phase Success Scenarios

### Scenario 1 — "Workshop to credible proof in a week"
**Trigger:** A client has clear value but the project keeps stalling in translation loops.
**Flow:** Workshop → stress test → Vision/Architecture/PRD → proof build → live steering → decision on next stage.
**Success:** Stakeholders interact with working proof early, scope is clear, and the next move (stop / refine / advance) is explicit.

### Scenario 2 — "Partner agency replaces low-code with a repeatable system"
**Trigger:** Low-code delivery is hitting a ceiling (maintainability, constraints, production hardening).
**Flow:** Adopt Catalyst method → use the kit to ship credible proofs fast → advance validated work into production-ready delivery.
**Success:** The agency can run high-velocity projects consistently across team members, and the pathway to production is real.

### Scenario 3 — "Proof-to-production without rebuild chaos"
**Trigger:** A proof is validated and must become a real product.
**Flow:** Advance deliberately through stages (POC → MVP → MMP → PROD), adding only the hardening work needed at each step.
**Success:** The project graduates without a full rewrite, quality increases intentionally, and production release is controlled.

---

## 5. Vision vs Current Phase Scope

### Broader Vision (where this can go)
Catalyst becomes a default system for AI-enabled delivery:

- Repeatable workflows, prompts, and artefacts that preserve intent
- Multiple "surfaces" as standard outputs (narrative + proof) to reduce stakeholder friction
- Clear advancement paths so early proofs can become production without heroics
- An ecosystem of teams and partners adopting the same delivery language

### Current Phase Scope (what this version is responsible for)
Catalyst today focuses on what makes the system runnable:

- A delivery method for POC → production progression
- A small set of long-lived artefacts that keep decisions durable
- Clear decision checkpoints that prevent drift and accidental production
- A development kit that makes it easy to build credible proof quickly

---

## 6. Non-Goals & Boundaries

- Catalyst is not "vibe coding with a nicer starter kit" — it's building the right thing, fast, with steerable decisions
- Catalyst is not production-ready by default — it is **POC-safe by default**, with an intentional path to production
- Catalyst is not a replacement for judgement — it's a structure that improves judgement under speed
- Catalyst is not trying to solve every infrastructure pattern upfront — it focuses on a clear path, then upgrades
- Catalyst is not "more process" — it's less rework, fewer loops, and clearer decisions
- Most starter kits help you begin — Catalyst helps you **finish**

---

## Maintaining This Document

This Vision is deliberately long-lived. Update it only when Catalyst's purpose, desired outcomes, or decision principles change materially — not for sprint-to-sprint scope or implementation detail.

**Related docs:**
- `project-experience.md` — Users, journeys, and features
- `project-architecture.md` — Technical decisions and patterns
- `project-brand.md` — Voice, visuals, and communication style
