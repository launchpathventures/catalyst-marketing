/**
 * CATALYST - Specs status utilities
 *
 * Utilities for checking the status of core project specification documents.
 * These are the foundational documents that define the project (not briefs).
 *
 * Core docs: Vision, Experience, Brand, Architecture
 * Briefs: Individual PRDs in /catalyst/briefs/ (see lib/briefs.ts)
 */

import fs from "fs"
import path from "path"

export interface SpecStatus {
  name: string
  filename: string
  description: string
  exists: boolean
  lastModified?: Date
  content?: string
}

// Descriptions for each spec
const specDescriptions: Record<string, string> = {
  Vision: "North star, success criteria, decision principles",
  Experience: "Users, journeys, and feature definitions",
  Brand: "Voice, visuals, and communication style",
  Architecture: "Technical stack, patterns, and conventions",
}

/**
 * Get the status of core project specification documents.
 * These are the stable, foundational docs — not briefs.
 * Optionally includes file content for viewing.
 */
export function getSpecsStatus(includeContent = false): SpecStatus[] {
  const specsDir = path.join(process.cwd(), "catalyst", "specs")

  // Core project docs only — briefs are handled separately
  const specs = [
    { name: "Vision", filename: "project-vision.md" },
    { name: "Experience", filename: "project-experience.md" },
    { name: "Brand", filename: "project-brand.md" },
    { name: "Architecture", filename: "project-architecture.md" },
  ]

  return specs.map((spec) => {
    const filePath = path.join(specsDir, spec.filename)
    const exists = fs.existsSync(filePath)
    let content: string | undefined

    if (exists && includeContent) {
      try {
        content = fs.readFileSync(filePath, "utf-8")
      } catch {
        content = undefined
      }
    }

    return {
      name: spec.name,
      filename: spec.filename,
      description: specDescriptions[spec.name] || "",
      exists,
      lastModified: exists ? fs.statSync(filePath).mtime : undefined,
      content,
    }
  })
}

/**
 * Get a summary of specs status (counts).
 */
export function getSpecsSummary(): { total: number; existing: number; missing: number } {
  const specs = getSpecsStatus()
  const existing = specs.filter((s) => s.exists).length
  return {
    total: specs.length,
    existing,
    missing: specs.length - existing,
  }
}

/**
 * Format the last modified date for display.
 */
export function formatSpecDate(date: Date | undefined): string {
  if (!date) return "—"
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}
