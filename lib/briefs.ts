/**
 * CATALYST - Brief parsing utilities
 *
 * Utilities for reading and parsing briefs from the /catalyst/briefs/ directory.
 * Briefs use a state prefix in the filename for sorting and quick identification.
 *
 * Filename format: {state}-{date}_{brief-name}.md
 * Example: active-20260107_auth-flow.md
 *
 * States (alphabetical order in file explorer):
 * - _blocked  : Stuck, needs human attention (sorts first)
 * - _review   : Done, needs human review (sorts second)
 * - active    : In progress (human or AI)
 * - approved  : Scoped and ready to start
 * - backlog   : Draft, not yet prioritised
 *
 * Folders:
 * - complete/ : Finished briefs (with complete- prefix)
 * - archive/  : Canned briefs (with archive- prefix)
 */

import fs from "fs"
import path from "path"
import matter from "gray-matter"

// States for active briefs (in main folder)
export type BriefState = "_blocked" | "_review" | "active" | "approved" | "backlog" | "complete" | "archive"

export type BriefStage = "poc" | "mvp" | "mmp" | "prod"

// Location indicates which folder the brief is in
export type BriefLocation = "main" | "complete" | "archive"

export interface Brief {
  // From filename and location
  filename: string
  state: BriefState
  date: string | null
  slug: string
  location: BriefLocation

  // From frontmatter (optional)
  title: string
  assignee?: string
  created?: string
  updated?: string
  target?: string
  stage?: BriefStage
  tags?: string[]

  // Raw content (without frontmatter)
  content: string
}

/**
 * Parse a brief filename into its components.
 * Format: {state}-{date}_{slug}.md or {state}-{slug}.md
 * Note: _blocked and _review start with underscore
 */
export function parseBriefFilename(filename: string): {
  state: BriefState
  date: string | null
  slug: string
} {
  // Pattern: {state}-{date}_{slug}.md or {state}-{slug}.md
  // States can start with underscore (_blocked, _review)
  const match = filename.match(
    /^(_blocked|_review|active|approved|backlog|complete|archive)-(\d{8})?_?(.+)\.md$/
  )

  if (!match) {
    // Fallback for non-conforming files
    return {
      state: "backlog",
      date: null,
      slug: filename.replace(".md", ""),
    }
  }

  return {
    state: match[1] as BriefState,
    date: match[2] || null,
    slug: match[3],
  }
}

/**
 * Extract the first H1 heading from markdown content as the title.
 */
function extractTitle(content: string): string | null {
  const match = content.match(/^#\s+(.+)$/m)
  return match ? match[1] : null
}

/**
 * Safely convert a frontmatter date value to a string.
 * gray-matter can return Date objects or strings for date fields.
 */
function dateToString(value: unknown): string | undefined {
  if (!value) return undefined
  if (typeof value === "string") return value
  if (value instanceof Date) return value.toISOString().split("T")[0]
  return String(value)
}

/**
 * Format a date string for display.
 * Accepts YYYY-MM-DD, YYYYMMDD, or Date objects.
 */
export function formatBriefDate(date: string | Date | null | undefined): string | null {
  if (!date) return null

  try {
    if (typeof date === "string") {
      // Handle YYYYMMDD format (from filename)
      if (/^\d{8}$/.test(date)) {
        const year = date.slice(0, 4)
        const month = date.slice(4, 6)
        const day = date.slice(6, 8)
        return `${year}-${month}-${day}`
      }
      // Already in YYYY-MM-DD format or similar
      return date
    }
    // Date object
    return date.toISOString().split("T")[0]
  } catch {
    return null
  }
}

/**
 * Read briefs from a specific directory.
 */
function readBriefsFromDir(
  dirPath: string,
  location: BriefLocation
): Brief[] {
  if (!fs.existsSync(dirPath)) {
    return []
  }

  const files = fs.readdirSync(dirPath)
  const briefs: Brief[] = []

  for (const filename of files) {
    if (!filename.endsWith(".md")) continue

    const filePath = path.join(dirPath, filename)
    const stat = fs.statSync(filePath)
    if (stat.isDirectory()) continue

    const fileContent = fs.readFileSync(filePath, "utf-8")
    const { data: frontmatter, content } = matter(fileContent)
    const { state, date, slug } = parseBriefFilename(filename)

    briefs.push({
      filename,
      state,
      date,
      slug,
      location,
      title: frontmatter.title || extractTitle(content) || slug,
      assignee: frontmatter.assignee,
      created: dateToString(frontmatter.created),
      updated: dateToString(frontmatter.updated),
      target: dateToString(frontmatter.target),
      stage: frontmatter.stage,
      tags: frontmatter.tags,
      content,
    })
  }

  return briefs
}

/**
 * Get all briefs from the /catalyst/briefs/ directory.
 * By default only returns active briefs (main folder).
 * Set includeComplete/includeArchive to include those folders.
 */
export function getBriefs(options: {
  includeComplete?: boolean
  includeArchive?: boolean
} = {}): Brief[] {
  const { includeComplete = false, includeArchive = false } = options
  const briefsDir = path.join(process.cwd(), "catalyst", "briefs")

  // Read main folder briefs
  let briefs = readBriefsFromDir(briefsDir, "main")

  // Optionally include complete folder
  if (includeComplete) {
    const completeDir = path.join(briefsDir, "complete")
    briefs = briefs.concat(readBriefsFromDir(completeDir, "complete"))
  }

  // Optionally include archive folder
  if (includeArchive) {
    const archiveDir = path.join(briefsDir, "archive")
    briefs = briefs.concat(readBriefsFromDir(archiveDir, "archive"))
  }

  // Sort: _blocked first, then _review, active, approved, backlog, complete, archive
  // Within each state, sort by date descending
  const stateOrder: Record<BriefState, number> = {
    _blocked: 0,
    _review: 1,
    active: 2,
    approved: 3,
    backlog: 4,
    complete: 5,
    archive: 6,
  }

  return briefs.sort((a, b) => {
    if (stateOrder[a.state] !== stateOrder[b.state]) {
      return stateOrder[a.state] - stateOrder[b.state]
    }
    // Within same state, sort by date descending
    return (b.date || "").localeCompare(a.date || "")
  })
}

// Active states (in main folder, not complete/archive)
export type ActiveBriefState = "_blocked" | "_review" | "active" | "approved" | "backlog"

/**
 * Get a count of briefs by state (main folder only).
 */
export function getBriefCounts(): Record<ActiveBriefState, number> {
  const briefs = getBriefs() // Main folder only
  const counts: Record<ActiveBriefState, number> = {
    _blocked: 0,
    _review: 0,
    active: 0,
    approved: 0,
    backlog: 0,
  }

  for (const brief of briefs) {
    if (brief.state in counts) {
      counts[brief.state as ActiveBriefState]++
    }
  }

  return counts
}

/**
 * Get count of briefs in play (main folder) and total (including complete/archive).
 */
export function getBriefStats(): { inPlay: number; total: number } {
  const mainBriefs = getBriefs()
  const allBriefs = getBriefs({ includeComplete: true, includeArchive: true })
  return {
    inPlay: mainBriefs.length,
    total: allBriefs.length,
  }
}

/**
 * Map brief state to a display-friendly label.
 */
export function getStateLabel(state: BriefState): string {
  const labels: Record<BriefState, string> = {
    _blocked: "Blocked",
    _review: "Review",
    active: "Active",
    approved: "Approved",
    backlog: "Backlog",
    complete: "Complete",
    archive: "Archived",
  }
  return labels[state]
}

/**
 * Map brief stage to a display-friendly label.
 */
export function getStageLabel(stage: BriefStage | undefined): string | null {
  if (!stage) return null
  const labels: Record<BriefStage, string> = {
    poc: "POC",
    mvp: "MVP",
    mmp: "MMP",
    prod: "PROD",
  }
  return labels[stage]
}
