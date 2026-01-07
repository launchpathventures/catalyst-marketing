/**
 * CATALYST - Project state utilities
 *
 * Utilities for reading and parsing the project state file.
 * The project state tracks where the project is in its lifecycle.
 *
 * File: /catalyst/project-state.md
 * Format: YAML frontmatter + markdown content
 */

import fs from "fs"
import path from "path"
import matter from "gray-matter"

export type ProjectStage = "init" | "poc" | "mvp" | "mmp" | "prod"
export type ProjectHealth = "green" | "yellow" | "red"

export interface ProjectState {
  // From frontmatter
  stage: ProjectStage
  vision?: string
  focus: string
  updated?: string
  health: ProjectHealth
  blockers: string[]
  goals: string[]

  // Team info
  lead?: string
  support?: string[]

  // File info
  exists: boolean
  lastModified?: Date

  // Raw content (without frontmatter)
  content: string
}

/**
 * Stage display info for the dashboard.
 */
export const STAGE_INFO: Record<
  ProjectStage,
  { label: string; description: string; color: string }
> = {
  init: {
    label: "INIT",
    description: "Setup the project",
    color: "slate",
  },
  poc: {
    label: "POC",
    description: "Validate the idea",
    color: "amber",
  },
  mvp: {
    label: "MVP",
    description: "Test with users",
    color: "sky",
  },
  mmp: {
    label: "MMP",
    description: "Public launch",
    color: "violet",
  },
  prod: {
    label: "PROD",
    description: "Stability & scale",
    color: "emerald",
  },
}

/**
 * Health display info for the dashboard.
 */
export const HEALTH_INFO: Record<
  ProjectHealth,
  { label: string; color: string; bgColor: string }
> = {
  green: {
    label: "On Track",
    color: "text-emerald-600 dark:text-emerald-400",
    bgColor: "bg-emerald-100 dark:bg-emerald-900/30",
  },
  yellow: {
    label: "At Risk",
    color: "text-amber-600 dark:text-amber-400",
    bgColor: "bg-amber-100 dark:bg-amber-900/30",
  },
  red: {
    label: "Blocked",
    color: "text-red-600 dark:text-red-400",
    bgColor: "bg-red-100 dark:bg-red-900/30",
  },
}

/**
 * Get the project state from /catalyst/project-state.md.
 */
export function getProjectState(): ProjectState {
  const filePath = path.join(process.cwd(), "catalyst", "project-state.md")

  // Default state if file doesn't exist
  const defaultState: ProjectState = {
    stage: "poc",
    focus: "No project state defined yet",
    health: "yellow",
    blockers: [],
    goals: [],
    exists: false,
    content: "",
  }

  if (!fs.existsSync(filePath)) {
    return defaultState
  }

  try {
    const fileContent = fs.readFileSync(filePath, "utf-8")
    const stats = fs.statSync(filePath)
    const { data, content } = matter(fileContent)

    return {
      stage: validateStage(data.stage),
      vision: data.vision,
      focus: data.focus || "No focus defined",
      updated: data.updated ? String(data.updated) : undefined,
      health: validateHealth(data.health),
      blockers: Array.isArray(data.blockers) ? data.blockers : [],
      goals: Array.isArray(data.goals) ? data.goals : [],
      lead: data.lead,
      support: Array.isArray(data.support) ? data.support : [],
      exists: true,
      lastModified: stats.mtime,
      content,
    }
  } catch {
    return defaultState
  }
}

/**
 * Validate and normalize the stage value.
 */
function validateStage(value: unknown): ProjectStage {
  const valid: ProjectStage[] = ["poc", "mvp", "mmp", "prod"]
  if (typeof value === "string" && valid.includes(value as ProjectStage)) {
    return value as ProjectStage
  }
  return "poc"
}

/**
 * Validate and normalize the health value.
 */
function validateHealth(value: unknown): ProjectHealth {
  const valid: ProjectHealth[] = ["green", "yellow", "red"]
  if (typeof value === "string" && valid.includes(value as ProjectHealth)) {
    return value as ProjectHealth
  }
  return "yellow"
}

/**
 * Format the updated date for display.
 */
export function formatStateDate(date: string | undefined): string {
  if (!date) return "—"
  try {
    const d = new Date(date)
    return d.toLocaleDateString("en-NZ", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  } catch {
    return date
  }
}
