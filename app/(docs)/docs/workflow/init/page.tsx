/**
 * CATALYST - Initialisation Workflow
 *
 * Setup a fresh Catalyst project with AI assistance.
 * Configure surfaces, clear defaults, and establish project context.
 */

import Link from "next/link"
import { Stack, Text, Row } from "@/components/core"
import {
  ArrowRightIcon,
  ArrowLeftIcon,
  CheckCircle2Icon,
  SettingsIcon,
  FolderIcon,
  FileTextIcon,
  TrashIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"

export default function INTWorkflowPage() {
  return (
    <article>
      <Stack gap="xl">
        {/* Breadcrumb */}
        <Link
          href="/docs/workflow"
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-sm"
        >
          <ArrowLeftIcon className="h-3.5 w-3.5" />
          Back to Workflow
        </Link>

        {/* Header */}
        <header className="space-y-3">
          <Row gap="sm" className="items-center">
            <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-sm font-bold text-slate-700 dark:bg-slate-900/30 dark:text-slate-400">
              INIT
            </span>
            <h1 className="text-3xl font-bold tracking-tight">
              Initialisation
            </h1>
          </Row>
          <Text size="lg" variant="muted" className="leading-relaxed">
            Setup a fresh Catalyst project. Configure your surfaces, clear what
            you don&apos;t need, and establish project context.
          </Text>
        </header>

        {/* Purpose Section */}
        <section className="border-border bg-muted/30 rounded-xl border p-5">
          <Text weight="semibold" className="mb-2">
            What you&apos;re setting up
          </Text>
          <Text size="sm" variant="muted" className="leading-relaxed">
            Initialisation is the &quot;0th&quot; stage before you start building.
            Get your project foundation right: the right surfaces, clean
            defaults, and documented context. This stage is usually done once
            at project start.
          </Text>
        </section>

        {/* Quick steps */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Quick start</h2>
          <div className="space-y-3">
            <StepBlock
              step="1"
              title="Clone or init"
              icon={FolderIcon}
              description="Clone the Catalyst repo or run the init command to create a new project."
            />
            <StepBlock
              step="2"
              title="Describe your project"
              icon={FileTextIcon}
              description="Tell the AI what you're building. Be specific about your project type, target users, and key features."
            />
            <StepBlock
              step="3"
              title="Configure surfaces"
              icon={SettingsIcon}
              description="Keep only the surfaces you need. Building an app? Keep (app). Marketing site? Keep (web). Remove what you don't need."
            />
            <StepBlock
              step="4"
              title="Clear defaults"
              icon={TrashIcon}
              description="Remove the default landing page, example content, and placeholder text. Start clean."
            />
          </div>
        </section>

        {/* AI prompt example */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Example AI prompt</h2>
          <div className="rounded-xl border bg-muted/30 p-5 font-mono text-sm">
            <Text size="sm" className="leading-relaxed whitespace-pre-wrap">
{`I'm setting up a new Catalyst project for [PROJECT NAME].

Project type: [SaaS app / Marketing site / Documentation / etc]
Target users: [Who will use this]
Key features: [Main things it needs to do]

Please:
1. Remove surfaces I don't need (I only need: [web/app/docs/etc])
2. Clear the default landing page content
3. Update config.ts with my project name
4. Create initial project specs (vision, experience)
5. Set project-state.md to stage: poc`}
            </Text>
          </div>
        </section>

        {/* What to keep/remove */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Surface guide</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border p-4">
              <Text weight="medium" className="mb-3">Common configurations</Text>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle2Icon className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span><strong>SaaS app:</strong> (app) + (auth) + (web)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2Icon className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span><strong>Marketing site:</strong> (web) only</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2Icon className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span><strong>Documentation:</strong> (docs) + (web)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2Icon className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span><strong>Internal tool:</strong> (app) + (auth)</span>
                </li>
              </ul>
            </div>
            <div className="rounded-xl border p-4">
              <Text weight="medium" className="mb-3">Safe to remove</Text>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• (examples) — Reference implementations</li>
                <li>• (present) — Slide presentations</li>
                <li>• (catalyst) — Remove for production deploys</li>
                <li>• Default landing page content</li>
                <li>• Example components and pages</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Checklist */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Checklist</h2>
          <div className="rounded-xl border p-5">
            <ul className="space-y-3">
              <ChecklistItem>Environment variables configured (.env.local)</ChecklistItem>
              <ChecklistItem>Unnecessary surfaces removed</ChecklistItem>
              <ChecklistItem>config.ts updated with project name</ChecklistItem>
              <ChecklistItem>Default content cleared</ChecklistItem>
              <ChecklistItem>project-state.md created with stage: poc</ChecklistItem>
              <ChecklistItem>At least vision spec drafted</ChecklistItem>
            </ul>
          </div>
        </section>

        {/* Navigation */}
        <nav className="border-border flex items-center justify-between border-t pt-6">
          <Link
            href="/docs/workflow"
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-sm"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            Workflow overview
          </Link>
          <Link
            href="/docs/workflow/poc"
            className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium"
          >
            Next: POC
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </nav>
      </Stack>
    </article>
  )
}

// -----------------------------------------------------------------------------
// Components
// -----------------------------------------------------------------------------

function StepBlock({
  step,
  title,
  icon: Icon,
  description,
}: {
  step: string
  title: string
  icon: React.ElementType
  description: string
}) {
  return (
    <div className="flex gap-4 rounded-xl border p-4">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
        {step}
      </div>
      <div className="space-y-1">
        <Row gap="sm" className="items-center">
          <Icon className="h-4 w-4 text-slate-600 dark:text-slate-400" />
          <Text weight="medium">{title}</Text>
        </Row>
        <Text size="sm" variant="muted">
          {description}
        </Text>
      </div>
    </div>
  )
}

function ChecklistItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-3 text-sm">
      <div className="h-5 w-5 rounded border border-border flex items-center justify-center">
        <CheckCircle2Icon className="h-3.5 w-3.5 text-muted-foreground/50" />
      </div>
      <span className="text-muted-foreground">{children}</span>
    </li>
  )
}
