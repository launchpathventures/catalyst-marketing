/**
 * CATALYST - Project Artefacts Prompts
 *
 * Prompts for generating handover documents that capture intent and decisions.
 * Includes Vision, Architecture, Voice, and Requirements.
 */

import Link from "next/link"
import { Stack, Text, Row } from "@/components/core"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { MarkdownViewer } from "@/components/shared"
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  FileTextIcon,
  LightbulbIcon,
  AlertTriangleIcon,
} from "lucide-react"
import { getPrompts } from "@/lib/prompts"
import { cn } from "@/lib/utils"

// =============================================================================
// Load prompts from files at build time
// =============================================================================

// Core project documents - stable, foundational
const coreDocDefs = [
  { name: "Vision", source: "projectai-handover-1-vision.md", output: "project-vision.md" },
  { name: "Experience", source: "projectai-handover-2-experience.md", output: "project-experience.md" },
  { name: "Brand", source: "projectai-handover-3-brand.md", output: "project-brand.md" },
  { name: "Architecture", source: "projectai-handover-4-architecture.md", output: "project-architecture.md" },
]

// Brief requirements prompt - for creating individual briefs/PRDs
const briefDef = { name: "Brief (PRD)", source: "brief-requirements.md", output: "catalyst/briefs/{state}-{date}_{name}.md" }

// =============================================================================
// Page Component
// =============================================================================

export default function ProjectArtefactsPage() {
  const corePrompts = getPrompts(coreDocDefs)
  const briefPrompt = getPrompts([briefDef])[0]

  return (
    <article>
      <Stack gap="xl">
        {/* Breadcrumb */}
        <Link
          href="/docs/prompts"
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-sm"
        >
          <ArrowLeftIcon className="h-3.5 w-3.5" />
          Back to Prompts
        </Link>

        {/* Header */}
        <header className="space-y-3">
          <Row gap="sm" className="items-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-rose-100 dark:bg-rose-900/30">
              <FileTextIcon className="h-5 w-5 text-rose-600 dark:text-rose-400" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight">
              Project Artefacts
            </h1>
          </Row>
          <Text size="lg" variant="muted" className="leading-relaxed">
            Generate handover documents that capture intent and decisions. These
            artefacts are read by the Coding Agent and persist beyond chat
            history.
          </Text>
        </header>

        {/* Why artefacts matter */}
        <section className="rounded-xl border border-dashed p-5">
          <Text weight="semibold" className="mb-2">
            Why artefacts matter
          </Text>
          <Text size="sm" variant="muted" className="leading-relaxed">
            They create durable decisions that persist beyond chat windows,
            enabling multiple sessions to work from the same source of truth.
            This prevents &ldquo;context loss&rdquo; when AI chat history gets
            too long or resets.
          </Text>
        </section>

        {/* Core Docs vs Briefs */}
        <section className="rounded-xl border border-dashed p-5">
          <Text weight="semibold" className="mb-2">
            Core Docs vs Briefs
          </Text>
          <Text size="sm" variant="muted" className="leading-relaxed mb-3">
            <strong>Core docs</strong> define the project — stable, foundational, rarely change.
            <br />
            <strong>Briefs</strong> define individual work items — created as needed, one per feature or phase.
          </Text>
          <Text size="sm" variant="muted" className="leading-relaxed">
            The first brief (building the POC) is effectively the first PRD.
            Each subsequent brief scopes a specific piece of work.
          </Text>
        </section>

        {/* Tabbed Prompts - Core Docs */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Core Project Documents</h2>
          <Tabs defaultValue="vision">
            <TabsList className="mb-4">
              {coreDocDefs.map((def) => (
                <TabsTrigger
                  key={def.source}
                  value={def.name.toLowerCase()}
                >
                  {def.name}
                </TabsTrigger>
              ))}
            </TabsList>

            {corePrompts.map((prompt, index) => (
              <TabsContent
                key={prompt.source}
                value={coreDocDefs[index].name.toLowerCase()}
              >
                <MarkdownViewer
                  title={prompt.name}
                  filename={`${prompt.source} → ${coreDocDefs[index].output}`}
                  content={prompt.content}
                />
              </TabsContent>
            ))}
          </Tabs>
        </section>

        {/* Brief Requirements Prompt */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Brief Requirements (PRD)</h2>
          <Text size="sm" variant="muted" className="leading-relaxed">
            Use this prompt to create individual briefs for features or phases of work.
            Briefs are saved to <code className="text-foreground">/catalyst/briefs/</code> with state prefixes.
          </Text>
          <MarkdownViewer
            title={briefPrompt.name}
            filename={`${briefPrompt.source} → ${briefDef.output}`}
            content={briefPrompt.content}
          />
        </section>

        {/* Artefact flow */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Document hierarchy</h2>
          <div className="rounded-xl border p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
              <ArtefactBadge name="Vision" order={1} />
              <span className="text-muted-foreground">→</span>
              <ArtefactBadge name="Architecture" order={2} />
              <span className="text-muted-foreground">→</span>
              <ArtefactBadge name="Voice" order={3} optional />
            </div>
            <Text
              size="sm"
              variant="muted"
              className="text-center leading-relaxed"
            >
              Core docs define the project — created once, updated rarely.
            </Text>
            <div className="border-t pt-4">
              <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
                <ArtefactBadge name="Brief 1" order={1} />
                <ArtefactBadge name="Brief 2" order={2} />
                <ArtefactBadge name="Brief N" order={3} />
                <span className="text-muted-foreground">...</span>
              </div>
              <Text
                size="sm"
                variant="muted"
                className="mt-3 text-center leading-relaxed"
              >
                Briefs (PRDs) are created as needed — one per feature or phase.
              </Text>
            </div>
          </div>
        </section>

        {/* Where artefacts live */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Where artefacts live</h2>
          <div className="rounded-xl bg-muted/50 p-5 font-mono text-sm">
            <div className="space-y-1">
              <div>
                <span className="text-muted-foreground">catalyst/</span>
              </div>
              <div className="pl-4">
                <span className="text-muted-foreground">specs/</span>
                <span className="text-xs text-muted-foreground ml-2">← Core docs</span>
              </div>
              <div className="pl-8">
                <span className="text-foreground">project-vision.md</span>
              </div>
              <div className="pl-8">
                <span className="text-foreground">project-experience.md</span>
              </div>
              <div className="pl-8">
                <span className="text-foreground">project-brand.md</span>
              </div>
              <div className="pl-8">
                <span className="text-foreground">project-architecture.md</span>
              </div>
              <div className="pl-4 mt-2">
                <span className="text-muted-foreground">briefs/</span>
                <span className="text-xs text-muted-foreground ml-2">← Individual PRDs</span>
              </div>
              <div className="pl-8">
                <span className="text-foreground">active-20260107_feature-name.md</span>
              </div>
              <div className="pl-8">
                <span className="text-foreground">approved-20260106_another-task.md</span>
              </div>
              <div className="pl-8">
                <span className="text-muted-foreground">complete/</span>
              </div>
              <div className="pl-8">
                <span className="text-muted-foreground">archive/</span>
              </div>
            </div>
          </div>
          <Text size="sm" variant="muted">
            The Coding Agent reads core docs when starting a session.
            Briefs provide specific scope for individual work items.
          </Text>
        </section>

        {/* When to create each */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">When to create each</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <WhenToCreateCard
              title="Vision"
              description="At project start, after initial alignment conversations"
            />
            <WhenToCreateCard
              title="Architecture"
              description="After key technical decisions are made"
            />
            <WhenToCreateCard
              title="Voice"
              description="When tone/messaging consistency matters (optional)"
            />
            <WhenToCreateCard
              title="Brief (PRD)"
              description="Before each piece of work — features, phases, or tasks"
            />
          </div>
        </section>

        {/* Tips */}
        <section className="rounded-xl border border-rose-200 bg-rose-50 p-5 dark:border-rose-900/50 dark:bg-rose-950/20">
          <Row gap="sm" className="mb-3 items-center">
            <LightbulbIcon className="h-5 w-5 text-rose-600 dark:text-rose-400" />
            <Text weight="semibold">Quality tips</Text>
          </Row>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              • Keep docs <strong>focused and concise</strong> — AI context
              windows are limited
            </li>
            <li>
              • Update core docs when decisions change — don&apos;t let them
              drift
            </li>
            <li>
              • Briefs should be <strong>scoped tightly</strong> — one brief per
              feature or phase
            </li>
            <li>• Core docs are long-lived; briefs are task-lived</li>
          </ul>
        </section>

        {/* Common mistakes */}
        <section className="rounded-xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-900/50 dark:bg-amber-950/20">
          <Row gap="sm" className="mb-3 items-center">
            <AlertTriangleIcon className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            <Text weight="semibold">Common mistakes</Text>
          </Row>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              • Creating docs that are <strong>too long</strong> — bloats
              AI context
            </li>
            <li>• Not updating core docs when decisions change</li>
            <li>• Writing briefs before vision is clear</li>
            <li>
              • Skipping architecture — leads to inconsistent Coding Agent
              decisions
            </li>
            <li>
              • Treating briefs as &ldquo;requirements in specs/&rdquo; — they belong in briefs/
            </li>
          </ul>
        </section>

        {/* Related docs */}
        <section className="border-border rounded-xl border border-dashed p-5">
          <Text weight="medium" className="mb-3">
            Related docs
          </Text>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                href="/docs/prompts/project-sessions"
                className="text-primary hover:underline"
              >
                Project Sessions
              </Link>{" "}
              — Start and continue project conversations
            </li>
            <li>
              <Link
                href="/docs/prompts/coding-sessions"
                className="text-primary hover:underline"
              >
                Coding Sessions
              </Link>{" "}
              — The Coding Agent reads these artefacts
            </li>
            <li>
              <Link
                href="/docs/workflow/delivery"
                className="text-primary hover:underline"
              >
                Delivery Cycles
              </Link>{" "}
              — Artefacts are reviewed at Brief checkpoint
            </li>
          </ul>
        </section>
        {/* Navigation */}
        <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/docs/prompts/project-sessions"
            className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            Project Sessions
          </Link>
          <Link
            href="/docs/prompts/coding-sessions"
            className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors"
          >
            Coding Sessions
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </section>
      </Stack>
    </article>
  )
}

// =============================================================================
// Helper Components
// =============================================================================

function ArtefactBadge({
  name,
  order,
  optional,
}: {
  name: string
  order: number
  optional?: boolean
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-lg border px-3 py-2",
        optional && "border-dashed"
      )}
    >
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-rose-100 text-xs font-bold text-rose-700 dark:bg-rose-900/30 dark:text-rose-400">
        {order}
      </span>
      <span className="text-sm font-medium">{name}</span>
      {optional && (
        <span className="text-xs text-muted-foreground">(optional)</span>
      )}
    </div>
  )
}

function WhenToCreateCard({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className="rounded-lg border p-4">
      <Text weight="semibold" className="mb-1">
        {title}
      </Text>
      <Text size="sm" variant="muted">
        {description}
      </Text>
    </div>
  )
}
