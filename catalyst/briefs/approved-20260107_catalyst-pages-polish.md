---
title: "Catalyst Briefs & About Pages Polish"
assignee: "@ai-agent"
stage: mvp
tags: [catalyst, ui, dashboard]
---

# Catalyst Briefs & About Pages Polish

**Objective:** Bring the Briefs page and About page up to the same quality level as the newly redesigned Overview page.

---

## Context

The Catalyst Overview page (`/catalyst`) has been significantly improved with:
- Cohesive card-based layout with consistent styling
- Interactive spec cards with popup dialogs
- Proper visual hierarchy (titles, badges, status dots)
- Thoughtful hover states (border color change, subtle background darkening)
- Consistent use of components (Badge, Card, Text, Row, Stack)
- Full-width timeline with animations
- Condensed vertical layout fitting on one screen

The Briefs page and About page now feel dated in comparison and need the same level of care.

---

## Part 1: Briefs Page (`/catalyst/briefs`)

### Current State
- Basic table layout
- No interactivity beyond links
- Plain styling, not matching new dashboard aesthetic

### Requirements

#### 1.1 Layout Overhaul
- Replace table with card-based grid layout
- Each brief should be a clickable card (similar to spec cards on Overview)
- Cards should show: state badge, title, date, assignee (if set), tags
- Clicking a card opens a dialog with the brief's markdown content (use MarkdownViewer)
- Use consistent card styling: `bg-muted/50`, `hover:bg-muted/70`, `hover:border-primary/30`

#### 1.2 Interactive Filters
- Add a search input to filter briefs by name/title
- Add state filter pills/tabs: All | Blocked | Review | Active | Approved | Backlog
- Filters should be client-side (no page reload)
- Consider using URL search params for shareable filter state (optional)

#### 1.3 Header Section
- Match Overview page style
- Show stats inline: "X briefs in play", with status dot
- Include quick actions if relevant

#### 1.4 Visual Polish
- State badges should use consistent colors:
  - `_blocked`: red
  - `_review`: amber/orange
  - `active`: primary/blue
  - `approved`: emerald/green
  - `backlog`: gray/muted
- Empty state: If no briefs match filter, show helpful message
- Responsive: Cards should stack on mobile

#### 1.5 Components to Reference
- `SpecCardDialog` in `app/(catalyst)/_surface/spec-card-dialog.tsx` — pattern for clickable card with dialog
- `Badge` component with `variant="outline"` for consistent styling
- Overview page layout for header/card patterns

---

## Part 2: About Page (`/catalyst/about`)

### Current State
- Loud colored cards that feel inconsistent with new dashboard
- Plain layout without visual hierarchy
- Doesn't match the subtle, elegant feel of the Overview page

### Requirements

#### 2.1 Design Direction
- More subtle and elegant — reduce visual loudness
- Use the same card styling as Overview (light backgrounds, subtle borders)
- Consistent typography hierarchy (use `Text` and `Title` components with proper sizes)
- Match the muted color palette (avoid bright colored backgrounds)

#### 2.2 Layout Improvements
- Use consistent spacing with Overview page
- Consider collapsible sections or tabs if content is long
- Ensure it fits well on one screen or has clear visual sections

#### 2.3 Content Sections
Keep the existing content but restyle:
- **Delivery Loop** — Could be a subtle diagram or steps
- **Stage Definitions** — Could use the same timeline visual as Overview
- **Core Specs** — Could link to the spec cards or just describe them
- **Quick Links** — Match the shortcut button style from Overview

#### 2.4 Visual Consistency
- Use same hover states as Overview cards
- Use Badge component for any labels/tags
- Avoid raw `<div>` styling — use core components (Stack, Row, Card)
- Match border radius, padding, and gap values with Overview

---

## Implementation Notes

### Files to Modify
- `app/(catalyst)/catalyst/briefs/page.tsx` — Main briefs page
- `app/(catalyst)/catalyst/about/page.tsx` — About page
- `app/(catalyst)/_surface/` — Add new components as needed (e.g., BriefCardDialog)
- `app/(catalyst)/catalyst.css` — Add any new CSS (animations, etc.)

### Components to Create
- `BriefCardDialog` — Similar to SpecCardDialog but for briefs
- Consider shared filter component if reusable

### Testing
- Check both pages on mobile viewport
- Verify dialog popups work correctly
- Test filter interactions
- Ensure no TypeScript errors
- Match visual quality of Overview page

---

## Acceptance Criteria

1. **Briefs page** has card-based layout with clickable brief cards
2. **Briefs page** has working search and state filters
3. **Briefs page** visually matches Overview page quality
4. **About page** has subtle, elegant styling matching Overview
5. **About page** uses consistent components and patterns
6. Both pages use proper components (Badge, Card, Text, Row, Stack)
7. Both pages have consistent hover states
8. No TypeScript/lint errors
9. Responsive on mobile

---

## Reference

See the Overview page implementation for patterns:
- `app/(catalyst)/catalyst/page.tsx`
- `app/(catalyst)/_surface/spec-card-dialog.tsx`
- `app/(catalyst)/_surface/stage-journey.tsx`
- `app/(catalyst)/catalyst.css`
