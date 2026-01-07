# Catalyst — Project Brand Guide (v1)

## 1. Purpose & Context

This document defines **how Catalyst looks, sounds, and feels**.

It combines:
- **Voice** — How we write and speak
- **Visual identity** — Colors, typography, style direction
- **Inspiration** — References to visual examples

The Brand Guide ensures consistency across all surfaces — marketing, docs, app, and presentations.

**Update frequency:** Rarely. Update when voice drifts, visual identity changes, or brand direction shifts.

---

## 2. Audience & Communication Goals

### Primary Audience
**Pioneering Catalyst devs**: partner agencies, enterprise delivery leads, and teams responsible for outcomes.

They want:
- Clarity (what it is, why it matters, how to run it)
- Trust (this is grounded in real delivery)
- Momentum (a path to start immediately)

### Secondary Audience
**AI and technical builders** who implement the kit.

They want:
- Consistent terminology
- Clear guidance on what to do next
- Predictable patterns

### Communication Goals (in priority order)
1. Make the approach feel **runnable**
2. Make the value feel **real**
3. Make the boundaries feel **safe**
4. Make technical details feel **available, not dominant**

---

## 3. Voice (How We Sound)

### English & Regional Conventions
- Write in **UK English suitable for New Zealand**
- Prefer plain, familiar words over US or overly technical alternatives
- Use short, purposeful sentences — avoid corporate waffle

### Voice Traits
- **Confident and grounded** — We speak from delivery experience, not theory
- **Direct and practical** — We say what to do, not what to believe
- **Human-first** — We lead with outcomes and reality, not taxonomy
- **Calm authority** — No hype, no defensiveness
- **Respectfully opinionated** — Strong defaults you can override intentionally

### What We Optimise For
- **Outcome first:** lead with what this solves
- **Trust second:** show that it's safe and repeatable
- **Mechanism third:** explain how it works in human terms
- **Technical last:** details are available, not dominant

### What We Avoid
- Marketing hyperbole ("revolutionary", "game-changing", "unprecedented")
- Fear-based selling ("you will fail without…")
- Technical-first framing as the opening move ("Next.js App Router…")
- Over-caveating ("results may vary" energy) in primary messaging
- Internal jargon as headlines ("quality bars", "stacks") unless introduced gently

### Voice Checklist
A piece of Catalyst communication should feel like:
- A trusted delivery lead explaining the method
- Focused on outcomes and decisions
- Easy to repeat to someone else

---

## 4. Message Spine (What We Always Mean)

Use this spine to keep messaging consistent across docs, landing pages, presentations, and internal comms.

### The Hero Statement
**Build the right thing, fast.**

AI can build quickly. Catalyst helps you build **the right thing**.

### The Core Story
1. **Reality:** AI has collapsed build time
2. **Problem:** Faster build increases drift — speed without structure creates invisible risk
3. **Answer:** Catalyst keeps intent anchored while you move fast
4. **Mechanism:** A method and a kit — working together
5. **Outcome:** Prove value in days, reduce drift and rebuilds, launch with confidence

### Canonical One-Liner
Catalyst is the AI-first way to ship production-ready outcomes in weeks instead of months — by keeping teams aligned while AI helps them build fast.

### Canonical "Why Now" Line
Speed isn't the problem — drift is.

### The Practical Punchline
Catalyst replaces long translation loops with a repeatable rhythm:
- Brief what matters
- Build working proof
- Review with real users
- Refine or advance

Clear stages from POC through to production — so you always know where you are and what's next.

---

## 5. Language Rules (Words We Use)

### Lead with Human Words
Prefer:
- **Checkpoints** (not "quality gates")
- **Delivery stages** (not "quality bars")
- **Proof / credible proof** (not "prototype")
- **Live review** (not "stakeholder alignment meeting")
- **Advancement** (proof → product → production)

### Keep Promises Concrete
Say: "Catalyst can help turn a 4-month project into ~2 weeks."

Then immediately ground it: "Because we steer on working proof and keep decisions durable."

### Key Terms
- **Catalyst dev** — Someone who can run proof-led delivery, decision capture, and staged promotion
- **Brief** — A scoped piece of work (like a mini-PRD)
- **Surface** — A distinct experience within the codebase (web, app, docs, etc.)

### Relationship to RIVER
- RIVER Group created Catalyst through real delivery
- Catalyst can be used as **managed delivery** (with RIVER) or **DIY** (with this kit)
- These docs are written for the **DIY Catalyst dev**, but feel enterprise-grade

---

## 6. Claims & Proof (How We Talk About Outcomes)

### The Rule
We speak confidently about outcomes **as a result of the method**, not as magic.

### Approved Proof Patterns
- "Built by RIVER Group on real delivery. Proven with partner agencies."
- "We've repeatedly collapsed delivery cycles from months to weeks."
- "When scope is focused, we can produce credible proof extremely quickly."

### The Trust Pattern
When making a bold claim, follow this structure:
1. **Outcome:** what's possible (weeks, not months)
2. **Reason:** why it's possible (proof-led steering + durable decisions)
3. **Boundary:** what keeps it safe (staged promotion; no accidental production)

---

## 7. Visual Identity

### Design Philosophy
- **Calm and minimal** — Let the work speak
- **Proof-led** — Show the thing, don't over-explain it
- **Consistent hierarchy** — Headline → short paragraph → bullets

### Color Palette
Colors are defined in `design/shared.css` as CSS custom properties.

- **Primary** — Brand accent color for CTAs, key actions
- **Secondary** — Supporting accent for secondary actions
- **Background/Foreground** — Content areas, text
- **Muted** — Subtle backgrounds, disabled states
- **Destructive** — Error states, dangerous actions

### Typography
- **Sans-serif** for UI and body text (clean, readable)
- **Monospace** for code blocks and technical content
- Short paragraphs, clear headings, generous whitespace

### Layout Principles
- Start with a **2-minute summary** on key pages
- Use short sections with clear headings
- Prefer checklists and steps over long prose
- Keep pages scannable — avoid dense blocks
- Hide deep technical detail behind clearly labeled sections

---

## 8. Inspiration References

Visual references live in `/catalyst/inspiration/`.

When adding inspiration images, **describe them in this section** so AI agents understand the intent (AI can't see images directly).

### Current References

*No images added yet. When added, describe each here:*

```
/catalyst/inspiration/
├── visual-hero.png        # Landing page screenshot
├── layout-dashboard.png   # App UI reference
├── brand-colors.png       # Palette inspiration
├── tone-voice-sample.mp3  # Voice/audio reference
└── ref-competitor.pdf     # Competitor teardown
```

**How to reference in this doc:**
- **visual-hero.png** — Minimal hero with large headline, single CTA, subtle gradient background
- **layout-dashboard.png** — Sidebar layout, card-based content, muted colors, clear hierarchy
- **tone-voice-sample.mp3** — Warm, confident narrator; avoid corporate monotone

See `/catalyst/inspiration/INSPIRATION.md` for file type examples and naming conventions.

---

## 9. Structure Templates (How We Write)

### Template A — Overview (short)
- **What it is:** one sentence
- **Why it exists:** drift problem in one paragraph
- **How it works:** 3–5 bullets (human terms)
- **What you get:** prove value in days, reduce drift, launch with confidence
- **How to start:** two options (Proof-First vs Intent-First)

### Template B — Teaching Page
- **2-minute summary**
- **What changes when you do this**
- **How to run it (steps)**
- **Common drift patterns (pitfalls)**
- **Next step (single link/action)**

### Template C — Meeting/Ritual
- **Purpose**
- **Who's in the room**
- **Agenda**
- **Decisions to force**
- **Outputs (what gets written down)**

### Template D — Start-Here CTA Block
- **Proof-First:** "I need to move now" — Clone the kit, build the proof, discover as you go
- **Intent-First:** "I need clarity first" — Start with Vision/Architecture/Brief, get aligned, then build
- End with a single next step: "Choose one path and begin."

---

## 10. Language Library (Reusable Phrases)

### Hero Phrases
- "Build the right thing, fast."
- "AI can build quickly. Catalyst helps you build the right thing."
- "A method and a kit — working together."

### Core Phrases
- "Speed isn't the problem — drift is."
- "Prove value in days."
- "Reduce drift and rebuilds."
- "Launch with confidence."
- "A repeatable rhythm, not hero-led delivery."
- "Decisions that stick."

### Value & Outcomes
- "Most starter kits help you begin — very few help you finish."
- "Speed without structure creates invisible risk."
- "Collapse translation loops."
- "Graduate from proof to production deliberately."
- "Keep delivery aligned as speed increases."
- "Reduce rework by steering earlier."

### Persona Taglines
- **Delivery Leads:** "Move fast without breaking governance."
- **Solo Builders:** "From vibe code to production code."
- **Agencies:** "Standardise the 90%, customise the 10%."

### Trust & Safety
- "Production is a choice, not an accident."
- "POC-safe by default, production by promotion."
- "Strong defaults you can override intentionally."
- "Industry leading and AI-ready, so you can scale from prototype to production."

---

## 11. Conversational Moves

### Outcome-First Openers
- "Here's what this solves."
- "Here's what we can prove in a week."
- "Here's how we keep speed steerable."

### Questions That Reduce Uncertainty
- "What does a credible proof look like for you?"
- "Who needs to be confident before we move forward?"
- "What decisions do we need by Friday?"
- "What would make this a clear yes/no after the first proof sprint?"

### Short Closers / CTAs
- "Start small, scale safely."
- "Prove value, then advance."
- "Let's align intent, then build the proof."

---

## Maintaining This Document

This Brand Guide should be stable. Update it when:
- Repeated tone drift across outputs
- Audience or message spine changes
- Visual identity is updated
- New inspiration references are added

Do not update for: One-off copy tweaks or individual component styling.
