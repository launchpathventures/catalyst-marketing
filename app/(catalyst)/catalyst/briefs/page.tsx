/**
 * CATALYST - Briefs Dashboard Page
 *
 * Shows all briefs with state, assignee, dates, and filtering.
 * Route: /catalyst/briefs
 */

import { Stack, Row, Text, Title } from "@/components/core"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getBriefs, getStateLabel, getStageLabel, formatBriefDate, type BriefState } from "@/lib/briefs"
import { config } from "@/lib/config"
import { ClipboardList, ExternalLink } from "lucide-react"

// State badge variants
const stateVariants: Record<BriefState, "default" | "secondary" | "destructive" | "outline"> = {
  _blocked: "destructive",
  _review: "default",
  active: "default",
  approved: "secondary",
  backlog: "outline",
  complete: "outline",
  archive: "outline",
}

export default function BriefsPage() {
  const briefs = getBriefs() // Main folder only by default

  // Group briefs by state for summary
  const blockedBriefs = briefs.filter((b) => b.state === "_blocked")
  const reviewBriefs = briefs.filter((b) => b.state === "_review")
  const activeBriefs = briefs.filter((b) => b.state === "active")
  const approvedBriefs = briefs.filter((b) => b.state === "approved")
  const backlogBriefs = briefs.filter((b) => b.state === "backlog")

  // Build GitHub URL for briefs
  const repoUrl = config.links.github
  const briefsBaseUrl = repoUrl
    ? `${repoUrl}/blob/main/catalyst/briefs/`
    : null

  return (
    <article>
      <Stack gap="lg">
        {/* Header */}
        <Stack gap="sm">
          <Row gap="md" align="center">
            <ClipboardList className="h-8 w-8 text-primary" />
            <Title size="h1" className="text-3xl font-bold">
              Briefs Dashboard
            </Title>
          </Row>
          <Text variant="muted" className="max-w-2xl">
            View all project briefs. Briefs use state prefixes in filenames for easy sorting and discovery.
          </Text>
        </Stack>

        {/* Summary Cards */}
        <Row gap="md" wrap>
          <Card className="flex-1 min-w-[100px]">
            <CardHeader className="pb-2 pt-4">
              <CardDescription>Blocked</CardDescription>
              <CardTitle className="text-2xl">{blockedBriefs.length}</CardTitle>
            </CardHeader>
          </Card>

          <Card className="flex-1 min-w-[100px]">
            <CardHeader className="pb-2 pt-4">
              <CardDescription>Review</CardDescription>
              <CardTitle className="text-2xl">{reviewBriefs.length}</CardTitle>
            </CardHeader>
          </Card>

          <Card className="flex-1 min-w-[100px]">
            <CardHeader className="pb-2 pt-4">
              <CardDescription>Active</CardDescription>
              <CardTitle className="text-2xl">{activeBriefs.length}</CardTitle>
            </CardHeader>
          </Card>

          <Card className="flex-1 min-w-[100px]">
            <CardHeader className="pb-2 pt-4">
              <CardDescription>Approved</CardDescription>
              <CardTitle className="text-2xl">{approvedBriefs.length}</CardTitle>
            </CardHeader>
          </Card>

          <Card className="flex-1 min-w-[100px]">
            <CardHeader className="pb-2 pt-4">
              <CardDescription>Backlog</CardDescription>
              <CardTitle className="text-2xl">{backlogBriefs.length}</CardTitle>
            </CardHeader>
          </Card>
        </Row>

        {/* Briefs Table */}
        <Card>
          <CardHeader>
            <CardTitle>Active Briefs</CardTitle>
            <CardDescription>
              Sorted by state priority (blocked → review → active → approved → backlog) and date.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {briefs.length === 0 ? (
              <Stack gap="md" align="center" className="py-8">
                <Text variant="muted">No briefs found.</Text>
                <Text size="sm" variant="muted">
                  Create a brief in <code className="bg-muted px-1.5 py-0.5 rounded">/catalyst/briefs/</code>
                </Text>
              </Stack>
            ) : (
              <div className="overflow-x-auto">
                <table className="briefs-table">
                  <thead>
                    <tr>
                      <th>State</th>
                      <th>Title</th>
                      <th>Assignee</th>
                      <th>Stage</th>
                      <th>Date</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {briefs.map((brief) => (
                      <tr key={brief.filename}>
                        <td>
                          <Badge variant={stateVariants[brief.state]} size="sm">
                            {getStateLabel(brief.state)}
                          </Badge>
                        </td>
                        <td>
                          <Stack gap="none">
                            <Text weight="medium" className="line-clamp-1">
                              {brief.title}
                            </Text>
                            <Text size="xs" variant="muted" className="line-clamp-1">
                              {brief.filename}
                            </Text>
                          </Stack>
                        </td>
                        <td>
                          {brief.assignee ? (
                            <Text size="sm">{brief.assignee}</Text>
                          ) : (
                            <Text size="sm" variant="muted">—</Text>
                          )}
                        </td>
                        <td>
                          {brief.stage ? (
                            <Badge variant="secondary" size="sm">
                              {getStageLabel(brief.stage)}
                            </Badge>
                          ) : (
                            <Text size="sm" variant="muted">—</Text>
                          )}
                        </td>
                        <td>
                          <Text size="sm" variant="muted">
                            {formatBriefDate(brief.date) ?? "—"}
                          </Text>
                        </td>
                        <td>
                          {briefsBaseUrl && (
                            <a
                              href={`${briefsBaseUrl}${brief.location === "main" ? "" : brief.location + "/"}${brief.filename}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Tags Summary (if any briefs have tags) */}
        {briefs.some((b) => b.tags && b.tags.length > 0) && (
          <Card>
            <CardHeader>
              <CardTitle>Tags</CardTitle>
              <CardDescription>
                All tags used across briefs.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Row gap="sm" wrap>
                {Array.from(
                  new Set(briefs.flatMap((b) => b.tags || []))
                )
                  .sort()
                  .map((tag) => (
                    <Badge key={tag} variant="outline" size="sm">
                      {tag}
                    </Badge>
                  ))}
              </Row>
            </CardContent>
          </Card>
        )}

        {/* Convention Help */}
        <Card>
          <CardHeader>
            <CardTitle>Brief Naming Convention</CardTitle>
            <CardDescription>
              How to name and organize briefs.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Stack gap="md">
              <Text>
                Briefs use a <code className="bg-muted px-1.5 py-0.5 rounded">{"state-date_name.md"}</code> format:
              </Text>
              <div className="bg-muted/50 rounded-lg p-4 font-mono text-sm">
                <Stack gap="xs">
                  <Text size="sm">_blocked-20260104_payment.md</Text>
                  <Text size="sm">_review-20260107_auth-flow.md</Text>
                  <Text size="sm">active-20260107_api-work.md</Text>
                  <Text size="sm">approved-20260106_new-feature.md</Text>
                  <Text size="sm">backlog-20260105_future-idea.md</Text>
                </Stack>
              </div>
              <Text size="sm" variant="muted">
                To change state, rename the file or ask AI. Completed briefs go to <code className="bg-muted px-1 py-0.5 rounded">complete/</code>, 
                canned briefs go to <code className="bg-muted px-1 py-0.5 rounded">archive/</code>.
              </Text>
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    </article>
  )
}
