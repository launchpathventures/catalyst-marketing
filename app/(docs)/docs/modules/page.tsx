/**
 * CATALYST - Modules
 *
 * Overview of the module architecture and rules.
 * Source content is loaded from modules/MODULES.md.
 */

import { readFileSync } from "fs"
import { join } from "path"
import { Grid, List, Row, Stack, Text, Title } from "@/components/core"
import { MarkdownViewer } from "@/components/shared"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LayersIcon } from "lucide-react"

const modulesContent = readFileSync(
  join(process.cwd(), "modules", "MODULES.md"),
  "utf-8"
)

const goals = [
  "Feature modules are self-contained and removable",
  "Clear separation between app routing, domain logic, and infrastructure",
  "Consistent structure across all modules",
  "Supabase migrations and seeders live inside each module",
]

const coreRules = [
  {
    title: "Module isolation",
    description:
      "All feature code lives in modules/<module>. A module cannot import from another module.",
  },
  {
    title: "Thin routes",
    description:
      "app/** is for routing and composition only. Business logic stays in modules.",
  },
  {
    title: "Public module API",
    description:
      "Import via the module index.ts. Do not reach into internal files.",
  },
  {
    title: "Server-only code",
    description:
      "Server logic lives in modules/<module>/server or lib/supabase/admin.ts.",
  },
]

const allowedImports = [
  "modules/* -> components/*",
  "modules/* -> lib/*",
  "modules/* -> same module",
  "app/* -> modules/* (via public API)",
]

const forbiddenImports = [
  "modules/* -> other modules/*",
  "client components -> server/*",
  "external -> module internals",
]

const folderStructure = `modules/
├── MODULES.md
├── <module>/
│   ├── MODULE.md
│   ├── components/
│   ├── lib/
│   ├── server/
│   ├── queries/
│   ├── services/
│   ├── supabase/
│   │   ├── migrations/
│   │   ├── seeders/
│   │   └── cleanup.sql
│   ├── validators/
│   ├── types/
│   ├── constants.ts
│   └── index.ts`

const removalSteps = [
  "Run modules/<module>/supabase/cleanup.sql",
  "Remove the module directory",
  "Delete any app routes that import the module",
]

export default function ModulesPage() {
  return (
    <article className="mx-auto max-w-4xl">
      <Stack gap="xl">
        <header className="space-y-3">
          <Row gap="sm" className="items-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100">
              <LayersIcon className="h-5 w-5 text-amber-700" />
            </div>
            <Title size="h1">Modules</Title>
          </Row>
          <Text size="lg" variant="muted" className="leading-relaxed">
            Feature modules keep domain logic isolated and removable. This page
            summarizes the rules and structure from modules/MODULES.md.
          </Text>
        </header>

        <Tabs defaultValue="summary">
          <TabsList className="mb-6">
            <TabsTrigger value="summary">Summary</TabsTrigger>
            <TabsTrigger value="source">Source</TabsTrigger>
          </TabsList>

          <TabsContent value="summary">
            <Stack gap="xl">
              <Stack as="section" gap="sm">
                <Title size="h3">Goals</Title>
                <List size="sm" gap="sm" className="pl-4">
                  {goals.map((goal) => (
                    <li key={goal}>{goal}</li>
                  ))}
                </List>
              </Stack>

              <Stack as="section" gap="sm">
                <Title size="h3">Core rules</Title>
                <List size="sm" gap="md" className="pl-4">
                  {coreRules.map((rule) => (
                    <li key={rule.title}>
                      <Text as="span" weight="semibold" className="text-foreground">
                        {rule.title}.
                      </Text>{" "}
                      <Text as="span" variant="muted">
                        {rule.description}
                      </Text>
                    </li>
                  ))}
                </List>
              </Stack>

              <Stack as="section" gap="sm">
                <Title size="h3">Folder structure</Title>
                <Text size="sm" variant="muted">
                  Standard layout for every module. Keep module folders
                  self-contained and consistent.
                </Text>
                <pre className="bg-muted overflow-x-auto rounded-lg p-4 text-sm">
                  {folderStructure}
                </pre>
              </Stack>

              <Stack as="section" gap="sm">
                <Title size="h3">Import rules</Title>
                <Grid cols={2} gap="lg" className="items-start">
                  <Stack className="rounded-lg border p-4" gap="sm">
                    <Text weight="semibold">Allowed</Text>
                    <List size="sm" gap="sm" variant="muted" className="pl-4">
                      {allowedImports.map((rule) => (
                        <li key={rule}>{rule}</li>
                      ))}
                    </List>
                  </Stack>
                  <Stack className="rounded-lg border p-4" gap="sm">
                    <Text weight="semibold">Forbidden</Text>
                    <List size="sm" gap="sm" variant="muted" className="pl-4">
                      {forbiddenImports.map((rule) => (
                        <li key={rule}>{rule}</li>
                      ))}
                    </List>
                  </Stack>
                </Grid>
              </Stack>

              <Stack as="section" gap="sm">
                <Title size="h3">Removal checklist</Title>
                <List size="sm" gap="sm" variant="muted" className="pl-4">
                  {removalSteps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </List>
              </Stack>
            </Stack>
          </TabsContent>

          <TabsContent value="source">
            <MarkdownViewer
              title="Modules"
              filename="modules/MODULES.md"
              content={modulesContent}
              maxHeight={640}
            />
          </TabsContent>
        </Tabs>
      </Stack>
    </article>
  )
}
