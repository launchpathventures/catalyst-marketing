/**
 * CATALYST - About Page
 *
 * Overview of Catalyst methodology and quick links to docs.
 * Useful when /docs is repurposed for project-specific documentation.
 * Route: /catalyst/about
 */

import Link from "next/link"
import { Stack, Row, Text, Title, Grid } from "@/components/core"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Sparkles,
  Target,
  RefreshCw,
  Layers,
  FileText,
  FolderOpen,
  BookOpen,
  ArrowRight,
  CheckCircle2,
} from "lucide-react"

// -----------------------------------------------------------------------------
// Data
// -----------------------------------------------------------------------------

const stages = [
  {
    id: "poc",
    label: "POC",
    title: "Proof of Concept",
    description: "Validate the idea. Rough is fine.",
    focus: "Validate with a real, working example",
  },
  {
    id: "mvp",
    label: "MVP",
    title: "Minimum Viable Product",
    description: "Real users, real data. Only what's necessary.",
    focus: "Test with users end-to-end",
  },
  {
    id: "mmp",
    label: "MMP",
    title: "Minimum Marketable Product",
    description: "Reliable, shareable, ready for paying customers.",
    focus: "Polish, harden, prepare to scale",
  },
  {
    id: "prod",
    label: "PROD",
    title: "Production",
    description: "Intentionally hardened — not accidentally live.",
    focus: "Stability & scale at enterprise level",
  },
]

const deliveryLoop = [
  {
    phase: "Brief",
    description: "Define what you're building and why",
    checkpoint: "Is intent clear enough to build?",
  },
  {
    phase: "Build",
    description: "Ship working software",
    checkpoint: "Is it ready to show people?",
  },
  {
    phase: "Review",
    description: "Get feedback on the real thing",
    checkpoint: "Do we understand what needs to change?",
  },
  {
    phase: "Refine",
    description: "Decide what changes",
    checkpoint: "Loop again, or advance?",
  },
]

const coreSpecs = [
  {
    name: "Vision",
    file: "project-vision.md",
    description: "North star, success criteria, decision principles",
  },
  {
    name: "Experience",
    file: "project-experience.md",
    description: "Users, journeys, and feature definitions",
  },
  {
    name: "Brand",
    file: "project-brand.md",
    description: "Voice, visuals, and communication style",
  },
  {
    name: "Architecture",
    file: "project-architecture.md",
    description: "Technical stack, patterns, and conventions",
  },
]

const quickLinks = [
  {
    href: "/docs",
    icon: BookOpen,
    title: "Full Documentation",
    description: "Kit components, patterns, and guides",
  },
  {
    href: "/docs/core/approach",
    icon: Target,
    title: "Methodology Deep Dive",
    description: "Full explanation of the Catalyst method",
  },
  {
    href: "/catalyst/briefs",
    icon: FileText,
    title: "Briefs Dashboard",
    description: "View and manage project briefs",
  },
]

// -----------------------------------------------------------------------------
// Page Component
// -----------------------------------------------------------------------------

export default function CatalystAboutPage() {
  return (
    <article>
      <Stack gap="xl">
        {/* Header */}
        <Stack gap="sm">
          <Row gap="md" align="center">
            <Sparkles className="h-8 w-8 text-primary" />
            <Title size="h1" className="text-3xl font-bold">
              About Catalyst
            </Title>
          </Row>
          <Text variant="muted" className="max-w-2xl text-lg">
            A method and a kit — working together to help you build the right
            thing, fast.
          </Text>
        </Stack>

        {/* The Problem */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">
              Speed isn&apos;t the problem — drift is.
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Text variant="muted" className="max-w-3xl">
              Most delivery doesn&apos;t fail because teams can&apos;t build. It
              fails because teams build fast in the wrong direction: misread
              intent, shifting priorities, prototypes that quietly become
              production, and handovers that lose context. AI makes building
              faster — but speed alone doesn&apos;t keep you aligned. Catalyst
              does.
            </Text>
          </CardContent>
        </Card>

        {/* Delivery Loop */}
        <Stack gap="md">
          <Row gap="sm" align="center">
            <RefreshCw className="h-5 w-5 text-primary" />
            <Title size="h2">The Delivery Loop</Title>
          </Row>
          <Text variant="muted">
            Every feature follows this rhythm. Loop until ready, then advance.
          </Text>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {deliveryLoop.map((step, i) => (
              <Card key={step.phase} className="relative">
                <CardHeader className="pb-2">
                  <Badge
                    variant="outline"
                    className="w-fit mb-2 text-xs font-mono"
                  >
                    {i + 1}
                  </Badge>
                  <CardTitle className="text-lg">{step.phase}</CardTitle>
                </CardHeader>
                <CardContent>
                  <Stack gap="sm">
                    <Text size="sm" variant="muted">
                      {step.description}
                    </Text>
                    <Text size="xs" className="italic text-muted-foreground/70">
                      "{step.checkpoint}"
                    </Text>
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </div>
        </Stack>

        {/* Delivery Stages */}
        <Stack gap="md">
          <Row gap="sm" align="center">
            <Layers className="h-5 w-5 text-primary" />
            <Title size="h2">Delivery Stages</Title>
          </Row>
          <Text variant="muted">
            Clear stages so you always know where you are and what&apos;s next.
          </Text>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {stages.map((stage, i) => (
              <Card key={stage.id}>
                <CardHeader className="pb-2">
                  <Row gap="sm" align="center">
                    <Badge
                      variant="outline"
                      className="font-mono text-xs px-2"
                    >
                      {stage.label}
                    </Badge>
                    <CardTitle className="text-base">{stage.title}</CardTitle>
                  </Row>
                </CardHeader>
                <CardContent>
                  <Stack gap="xs">
                    <Text size="sm" variant="muted">
                      {stage.description}
                    </Text>
                    <Row gap="xs" align="center" className="mt-1">
                      <CheckCircle2 className="h-3 w-3 text-green-500" />
                      <Text size="xs" variant="muted">
                        {stage.focus}
                      </Text>
                    </Row>
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </div>
        </Stack>

        {/* Core Specs */}
        <Stack gap="md">
          <Row gap="sm" align="center">
            <FolderOpen className="h-5 w-5 text-primary" />
            <Title size="h2">Core Project Specs</Title>
          </Row>
          <Text variant="muted">
            Foundational documents that define the project. Created once,
            updated as needed.
          </Text>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {coreSpecs.map((spec) => (
              <Card key={spec.name} className="hover:border-primary/30 transition-colors">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">{spec.name}</CardTitle>
                  <Text size="xs" variant="muted" className="font-mono">
                    {spec.file}
                  </Text>
                </CardHeader>
                <CardContent>
                  <Text size="sm" variant="muted">
                    {spec.description}
                  </Text>
                </CardContent>
              </Card>
            ))}
          </div>
        </Stack>

        {/* Quick Links */}
        <Stack gap="md">
          <Title size="h2">Learn More</Title>

          <Row gap="md" wrap>
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex-1 min-w-[200px] group"
              >
                <Card className="h-full hover:border-primary/30 transition-colors">
                  <CardContent className="pt-6">
                    <Row gap="md" align="start">
                      <link.icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      <Stack gap="xs" className="flex-1">
                        <Row gap="sm" align="center">
                          <Text weight="medium">{link.title}</Text>
                          <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                        </Row>
                        <Text size="sm" variant="muted">
                          {link.description}
                        </Text>
                      </Stack>
                    </Row>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </Row>
        </Stack>
      </Stack>
    </article>
  )
}
