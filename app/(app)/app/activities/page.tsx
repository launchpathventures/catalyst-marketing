/**
 * CATALYST - Activities Page
 *
 * Paginated activity list with filters, bulk actions, and add-activity dialog.
 */

"use client"

import * as React from "react"
import { Container, Stack, Row, Grid, Text, Title } from "@/components/core"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { toast } from "@/components/ui/toast"
import { UsersSelect, DevCard } from "@/components/shared"
import type { Activity, ActivityRecord } from "@/modules/activity/types"
import { ActivityType } from "@/modules/activity/constants"
import { createClient } from "@/lib/supabase/client"
import { createActivityService } from "@/modules/activity/services/activity-service"
import { mapActivityRecord } from "@/modules/activity/lib/mappers"
import { cn } from "@/lib/utils"
import { formatDateLabel, formatRelativeTime } from "@/lib/dates"
import {
  CalendarIcon,
  CheckIcon,
  ChevronRightIcon,
  LinkIcon,
  MoreHorizontalIcon,
  PaperclipIcon,
  PlusIcon,
  TrashIcon,
  UserIcon,
} from "lucide-react"

const VISIBILITY_FILTERS = [
  { value: "all", label: "All" },
  { value: "unread", label: "Unread" },
  { value: "unseen", label: "Unseen" },
] as const

type VisibilityFilter = (typeof VISIBILITY_FILTERS)[number]["value"]

type ActivityAssignmentRow = {
  activity: ActivityRecord | null
}

type ActivityAttachment = {
  name?: string
  url?: string
  size?: number
  type?: string
  path?: string
}

function formatTypeLabel(value: string) {
  if (!value) return "Activity"
  return value
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (match) => match.toUpperCase())
}

function formatFileSize(bytes?: number) {
  if (!bytes || Number.isNaN(bytes)) return ""
  const units = ["B", "KB", "MB", "GB"]
  let size = bytes
  let unitIndex = 0
  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024
    unitIndex += 1
  }
  return `${size.toFixed(size >= 10 || unitIndex === 0 ? 0 : 1)}${units[unitIndex]}`
}

function getActivityUrls(activity: Activity) {
  const urls = activity.data?.urls
  if (!Array.isArray(urls)) return []
  return urls.filter((url) => typeof url === "string" && url.trim().length > 0) as string[]
}

function getActivityAttachments(activity: Activity): ActivityAttachment[] {
  if (!Array.isArray(activity.attachments)) return []
  return activity.attachments.filter((item) => item && typeof item === "object") as ActivityAttachment[]
}

function formatUrlLabel(url: string) {
  try {
    const parsed = new URL(url)
    return parsed.hostname
  } catch {
    return url
  }
}

export default function ActivitiesPage() {
  const client = React.useMemo(() => createClient(), [])
  const activityService = React.useMemo(() => createActivityService(), [])

  const [userId, setUserId] = React.useState<string | null>(null)
  const [activities, setActivities] = React.useState<Activity[]>([])
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [page, setPage] = React.useState(1)
  const [hasMore, setHasMore] = React.useState(true)

  const [myOnly, setMyOnly] = React.useState(false)
  const [pendingOnly, setPendingOnly] = React.useState(true)
  const [visibilityFilter, setVisibilityFilter] = React.useState<VisibilityFilter>("all")

  React.useEffect(() => {
    let isMounted = true

    client.auth
      .getUser()
      .then(({ data }) => {
        if (!isMounted) return
        setUserId(data.user?.id ?? null)
      })
      .catch(() => {
        if (!isMounted) return
        setUserId(null)
      })

    return () => {
      isMounted = false
    }
  }, [client])

  const fetchActivities = React.useCallback(
    async (nextPage = 1) => {
      setLoading(true)
      setError(null)

      try {
        const pageSize = 20
        let data: Activity[] = []

        if (myOnly && userId) {
          const from = (nextPage - 1) * pageSize
          const to = from + pageSize - 1

          const response = await client
            .from("activity_assignments")
            .select("activity:activities(*)")
            .eq("user_id", userId)
            .order("created_at", { ascending: false })
            .range(from, to)

          if (response.error) throw response.error

          const rows = (response.data ?? []) as unknown as ActivityAssignmentRow[]
          data = rows
            .map((row) => row.activity)
            .filter(Boolean)
            .map((record) => mapActivityRecord(record as ActivityRecord))
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        } else {
          data = await activityService.listPage({ page: nextPage, pageSize })
        }

        setActivities((prev) => (nextPage === 1 ? data : [...prev, ...data]))
        setPage(nextPage)
        setHasMore(data.length === pageSize)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to load activities.")
      } finally {
        setLoading(false)
      }
    },
    [activityService, client, myOnly, userId]
  )

  React.useEffect(() => {
    void fetchActivities(1)
  }, [fetchActivities])

  const filteredActivities = React.useMemo(() => {
    let next = activities
    if (pendingOnly) {
      next = next.filter((activity) => !activity.doneAt)
    }
    if (visibilityFilter === "unread") {
      next = next.filter((activity) => !activity.readAt)
    }
    if (visibilityFilter === "unseen") {
      next = next.filter((activity) => !activity.seenAt)
    }
    return next
  }, [activities, pendingOnly, visibilityFilter])

  const totalCount = activities.length
  const unreadCount = activities.filter((activity) => !activity.readAt).length
  const unseenCount = activities.filter((activity) => !activity.seenAt).length
  const pendingCount = activities.filter((activity) => !activity.doneAt).length

  const handleRefresh = React.useCallback(() => fetchActivities(1), [fetchActivities])

  const updateActivities = React.useCallback(
    async (ids: number[], payload: Record<string, string | null>, successMessage: string) => {
      if (ids.length === 0) return
      setLoading(true)
      try {
        const response = await client
          .from("activities")
          .update(payload)
          .in("id", ids)

        if (response.error) throw response.error
        await fetchActivities(1)
        toast.success(successMessage)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to update activities.")
      } finally {
        setLoading(false)
      }
    },
    [client, fetchActivities]
  )

  const handleMarkAllRead = React.useCallback(() => {
    const ids = filteredActivities.filter((activity) => !activity.readAt).map((activity) => activity.id)
    return updateActivities(ids, { read_at: new Date().toISOString() }, "Marked all as read.")
  }, [filteredActivities, updateActivities])

  const handleMarkAllSeen = React.useCallback(() => {
    const ids = filteredActivities.filter((activity) => !activity.seenAt).map((activity) => activity.id)
    return updateActivities(ids, { seen_at: new Date().toISOString() }, "Marked all as seen.")
  }, [filteredActivities, updateActivities])

  const handleMarkAllDone = React.useCallback(() => {
    const ids = filteredActivities.filter((activity) => !activity.doneAt).map((activity) => activity.id)
    return updateActivities(ids, { done_at: new Date().toISOString() }, "Marked all as done.")
  }, [filteredActivities, updateActivities])

  const handleToggleDone = React.useCallback(
    async (activity: Activity) => {
      setLoading(true)
      try {
        const response = await client
          .from("activities")
          .update({ done_at: activity.doneAt ? null : new Date().toISOString() })
          .eq("id", activity.id)

        if (response.error) throw response.error
        await fetchActivities(1)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to update activity.")
      } finally {
        setLoading(false)
      }
    },
    [client, fetchActivities]
  )

  return (
    <Container size="lg" className="py-6">
      <Stack gap="xl" className="manage-activities">
        <Row align="center" className="justify-between gap-4">
          <Stack gap="xs">
            <Title size="h3">Activities</Title>
            <Text variant="muted">Track, filter, and action all activity across your workspace.</Text>
          </Stack>
        </Row>
        <DevCard title="Activity">
          <Stack gap="sm">
            <Text size="sm" weight="medium">
              Testing actions for activity creation and assignments.
            </Text>
            <Row gap="sm" align="center" wrap>
              <AddActivityDialog
                userId={userId}
                onActivityCreated={handleRefresh}
              />
            </Row>
          </Stack>
        </DevCard>

        <Card>
          <CardHeader>
            <CardTitle>Filters</CardTitle>
            <CardDescription>Control scope, status, and visibility.</CardDescription>
          </CardHeader>
          <CardContent>
            <Stack gap="md">
              <Row align="center" className="flex-wrap gap-6">
                <Row align="center" gap="sm">
                  <Switch
                    id="filter-my-activity"
                    checked={myOnly}
                    onCheckedChange={setMyOnly}
                    disabled={!userId}
                  />
                  <FieldLabel htmlFor="filter-my-activity">My Activity Only</FieldLabel>
                </Row>
                <Row align="center" gap="sm">
                  <Switch
                    id="filter-pending-activity"
                    checked={pendingOnly}
                    onCheckedChange={setPendingOnly}
                  />
                  <FieldLabel htmlFor="filter-pending-activity">Pending Only</FieldLabel>
                </Row>
                <Row align="center" gap="sm" className="flex-wrap">
                  {VISIBILITY_FILTERS.map((option) => (
                    <Button
                      key={option.value}
                      variant="outline"
                      size="sm"
                      onClick={() => setVisibilityFilter(option.value)}
                      className={cn(
                        "h-8",
                        visibilityFilter === option.value && "border-foreground/40 bg-muted text-foreground"
                      )}
                    >
                      {option.label}
                    </Button>
                  ))}
                </Row>
              </Row>
              <Text size="xs" variant="muted">
                Total {totalCount} · Unread {unreadCount} · Unseen {unseenCount} · Pending {pendingCount}
              </Text>
            </Stack>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Row align="center" className="justify-between gap-4">
              <Stack gap="xs">
                <CardTitle>Activity Feed</CardTitle>
                <CardDescription>Paginated list of activity across the workspace.</CardDescription>
              </Stack>
              <Row align="center" gap="sm" className="flex-wrap">
                <Button variant="outline" size="sm" onClick={handleMarkAllRead} disabled={loading}>
                  Mark all read
                </Button>
                <Button variant="outline" size="sm" onClick={handleMarkAllSeen} disabled={loading}>
                  Mark all seen
                </Button>
                <Button variant="outline" size="sm" onClick={handleMarkAllDone} disabled={loading}>
                  Mark all done
                </Button>
                <Button variant="ghost" size="sm" onClick={handleRefresh} disabled={loading}>
                  Refresh
                </Button>
              </Row>
            </Row>
          </CardHeader>
          <CardContent>
            <Stack gap="md">
              {error ? (
                <Text size="sm" variant="muted">{error}</Text>
              ) : null}
              {loading && activities.length === 0 ? (
                <Text size="sm" variant="muted">Loading activities...</Text>
              ) : null}
              {!loading && filteredActivities.length === 0 ? (
                <Text size="sm" variant="muted">No activity matches these filters.</Text>
              ) : null}
              <Stack
                gap="none"
                className="rounded-xl border border-border/60 bg-card/40 divide-y divide-border/60"
              >
                {filteredActivities.map((activity) => (
                  <ActivityListItem
                    key={activity.id}
                    activity={activity}
                    onToggleDone={() => void handleToggleDone(activity)}
                    isUpdating={loading}
                  />
                ))}
              </Stack>
              {hasMore ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => void fetchActivities(page + 1)}
                  disabled={loading}
                  className="self-start"
                >
                  {loading ? "Loading..." : "Load more"}
                </Button>
              ) : null}
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    </Container>
  )
}

type ActivityListItemProps = {
  activity: Activity
  onToggleDone: () => void
  isUpdating?: boolean
}

function ActivityListItem({ activity, onToggleDone, isUpdating }: ActivityListItemProps) {
  const attachments = getActivityAttachments(activity)
  const urls = getActivityUrls(activity)
  const ownerLabel = activity.owner?.name ?? "System"
  const ownerId = activity.owner?.id ? `#${String(activity.owner.id).slice(0, 6)}` : null
  const typeLabel = formatTypeLabel(activity.type)
  const title = activity.title ?? typeLabel
  const content = activity.content ?? "No additional details."
  const dueLabel = activity.date ? formatDateLabel(activity.date) : null
  const dueRelative = activity.date ? formatRelativeTime(activity.date) : null
  const done = Boolean(activity.doneAt)

  return (
    <Row gap="md" align="center" className={cn("px-4 py-4", done && "opacity-70")}>
      <Stack gap="sm" className="flex-1 min-w-0">
        <Row gap="sm" align="center" wrap className="text-xs">
          <Text size="xs" weight="semibold" className="uppercase tracking-wide text-muted-foreground">
            {typeLabel}
          </Text>
          <Text size="xs" variant="muted">
            {activity.createdAtDiffLabel}
          </Text>
        </Row>
        <Stack gap="xs">
          <Text size="sm" weight="semibold" className="truncate">
            {title}
          </Text>
          <Text size="sm" variant="muted" className="truncate">
            {content}
          </Text>
        </Stack>
        <Row gap="xs" align="center" wrap className="flex-wrap">
          <Badge variant="outline" size="sm" className="inline-flex items-center gap-1 text-xs">
            <UserIcon className="h-3 w-3" />
            <Text as="span" inline size="xs">
              {ownerLabel}
              {ownerId ? ` ${ownerId}` : ""}
            </Text>
          </Badge>
          {dueLabel ? (
            <Badge variant="outline" size="sm" className="inline-flex items-center gap-1 text-xs">
              <CalendarIcon className="h-3 w-3" />
              <Text as="span" inline size="xs">
                {dueLabel}
              </Text>
              <Text as="span" inline size="xs" variant="muted">
                {dueRelative}
              </Text>
            </Badge>
          ) : null}
          {attachments.map((attachment, index) => {
            const sizeLabel = formatFileSize(attachment.size)
            const label = [attachment.name ?? "Attachment", sizeLabel].filter(Boolean).join(" ")

            return (
              <Badge
                key={`${attachment.url ?? attachment.path ?? "attachment"}-${index}`}
                variant="outline"
                size="sm"
                className="inline-flex items-center gap-1 text-xs"
              >
                <PaperclipIcon className="h-3 w-3" />
                <Text as="span" inline size="xs">
                  {label}
                </Text>
              </Badge>
            )
          })}
          {urls.map((url, index) => (
            <Badge
              key={`${url}-${index}`}
              variant="outline"
              size="sm"
              className="inline-flex items-center gap-1 text-xs"
            >
              <LinkIcon className="h-3 w-3" />
              <Text as="span" inline size="xs">
                {formatUrlLabel(url)}
              </Text>
            </Badge>
          ))}
        </Row>
        <Text size="xs" variant="muted">
          - {ownerLabel}
          {ownerId ? ` ${ownerId}` : ""}, {activity.createdAtLabel}
        </Text>
      </Stack>
      <Row gap="xs" align="center" className="shrink-0">
        <Separator orientation="vertical" className="h-7 bg-border/70" />
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleDone}
          disabled={isUpdating}
          aria-pressed={done}
          className={cn(
            "h-8 w-8 rounded-full border border-border/60",
            done
              ? "text-primary border-primary/40 bg-primary/10"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <CheckIcon className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 rounded-full text-muted-foreground hover:text-foreground"
          aria-label="More options"
        >
          <MoreHorizontalIcon className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 rounded-full text-muted-foreground hover:text-foreground"
          aria-label="Open activity"
        >
          <ChevronRightIcon className="h-4 w-4" />
        </Button>
      </Row>
    </Row>
  )
}

// =============================================================================
// Add Activity Dialog
// =============================================================================

type AddActivityDialogProps = {
  userId: string | null
  onActivityCreated?: () => void
}

type ActivityFormOption = { value: string; label: string }

const ACTIVITY_TYPE_OPTIONS: ActivityFormOption[] = [
  { value: "activity", label: "Activity" },
  { value: "task", label: "Task" },
  { value: "note", label: "Note" },
]

const PRIORITY_LEVELS = [
  { value: "low", label: "Low" },
  { value: "normal", label: "Normal" },
  { value: "elevated", label: "Elevated" },
  { value: "important", label: "Important" },
  { value: "urgent", label: "Urgent" },
] as const


function AddActivityDialog({ userId, onActivityCreated }: AddActivityDialogProps) {
  const client = React.useMemo(() => createClient(), [])
  const activityService = React.useMemo(() => createActivityService(), [])

  const [open, setOpen] = React.useState(false)
  const [isSaving, setIsSaving] = React.useState(false)
  const [titleError, setTitleError] = React.useState<string | null>(null)

  const [activityType, setActivityType] = React.useState("activity")
  const [title, setTitle] = React.useState("")
  const [description, setDescription] = React.useState("")
  const [dueDate, setDueDate] = React.useState("")
  const [priorityIndex, setPriorityIndex] = React.useState(1)
  const [assignees, setAssignees] = React.useState<string[]>(() => (userId ? [userId] : []))
  const [urls, setUrls] = React.useState<string[]>([""])
  const [attachments, setAttachments] = React.useState<File[]>([])
  const [attachmentInputKey, setAttachmentInputKey] = React.useState(0)
  const priority = PRIORITY_LEVELS[Math.min(Math.max(priorityIndex, 0), PRIORITY_LEVELS.length - 1)]

  React.useEffect(() => {
    if (!userId) return
    setAssignees((prev) => (prev.length === 0 ? [userId] : prev))
  }, [userId])

  const resetForm = React.useCallback(() => {
    setActivityType("activity")
    setTitle("")
    setDescription("")
    setDueDate("")
    setPriorityIndex(1)
    setAssignees(userId ? [userId] : [])
    setUrls([""])
    setAttachments([])
    setAttachmentInputKey((key) => key + 1)
    setTitleError(null)
  }, [userId])

  const handleUrlChange = React.useCallback((index: number, value: string) => {
    setUrls((prev) => prev.map((item, idx) => (idx === index ? value : item)))
  }, [])

  const handleAddUrl = React.useCallback(() => {
    setUrls((prev) => [...prev, ""])
  }, [])

  const handleRemoveUrl = React.useCallback((index: number) => {
    setUrls((prev) => prev.filter((_, idx) => idx !== index))
  }, [])

  const handleAttachmentChange = React.useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(event.target.files ?? [])
      if (files.length === 0) return
      setAttachments((prev) => [...prev, ...files])
      setAttachmentInputKey((key) => key + 1)
    },
    []
  )

  const handleRemoveAttachment = React.useCallback((index: number) => {
    setAttachments((prev) => prev.filter((_, idx) => idx !== index))
  }, [])

  const uploadAttachments = React.useCallback(
    async (files: File[]) => {
      if (files.length === 0) return []
      const bucket = client.storage.from("activity_attachments")

      const uploads = await Promise.all(
        files.map(async (file) => {
          const timestamp = Date.now()
          const safeName = file.name.replace(/\s+/g, "-")
          const path = `${userId ?? "anonymous"}/${timestamp}-${Math.random().toString(36).slice(2)}-${safeName}`
          const response = await bucket.upload(path, file, { upsert: false })
          if (response.error) throw response.error

          const publicUrl = bucket.getPublicUrl(path).data.publicUrl
          return {
            name: file.name,
            size: file.size,
            type: file.type,
            path,
            url: publicUrl,
          }
        })
      )

      return uploads
    },
    [client, userId]
  )

  const handleSubmit = React.useCallback(
    async (mode: "close" | "add") => {
      if (!title.trim()) {
        setTitleError("Title is required.")
        return
      }

      setIsSaving(true)
      try {
        const cleanedUrls = urls.map((url) => url.trim()).filter(Boolean)
        const uploadedAttachments = await uploadAttachments(attachments)

        const activity = await activityService.log({
          type: activityType,
          activity: ActivityType.CREATED,
          title: title.trim(),
          content: description || "New activity created.",
          owner: userId ? { id: userId, type: "user" } : undefined,
          date: dueDate ? new Date(dueDate).toISOString() : null,
          link: cleanedUrls[0] ?? null,
          priority: priority?.value ?? null,
          attachments: uploadedAttachments.length > 0 ? uploadedAttachments : null,
          data: {
            urls: cleanedUrls,
          },
        })

        if (activity && assignees.length > 0) {
          const assignmentRows = Array.from(new Set(assignees)).map((assigneeId) => ({
            activity_id: activity.id,
            user_id: assigneeId,
          }))
          const response = await client.from("activity_assignments").insert(assignmentRows)
          if (response.error) throw response.error
        }

        toast.success("Activity saved.")
        onActivityCreated?.()

        if (mode === "add") {
          resetForm()
        } else {
          setOpen(false)
          resetForm()
        }
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Unable to save activity.")
      } finally {
        setIsSaving(false)
      }
    },
    [
      assignees,
      title,
      activityService,
      activityType,
      attachments,
      description,
      dueDate,
      onActivityCreated,
      priority,
      resetForm,
      uploadAttachments,
      urls,
      userId,
    ]
  )

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="outline" />}>
        Add Activity
      </DialogTrigger>
      <DialogContent className="sm:max-w-5xl max-h-[85vh]">
        <DialogHeader>
          <DialogTitle>Add Activity</DialogTitle>
          <DialogDescription>Capture a new workflow activity with full scheduling context.</DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-[60vh] pr-3">
          <Stack gap="lg">
            <Grid cols={2} gap="md">
              <Field>
                <FieldLabel>Activity Type</FieldLabel>
                <Select items={ACTIVITY_TYPE_OPTIONS} value={activityType} onValueChange={(value) => value && setActivityType(value.toString())}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {ACTIVITY_TYPE_OPTIONS.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
              <Field>
                <FieldLabel>Due Date</FieldLabel>
                <Input
                  type="date"
                  value={dueDate}
                  onChange={(event) => setDueDate(event.target.value)}
                />
              </Field>
              <Field className="sm:col-span-2">
                <FieldLabel>Title</FieldLabel>
                <Input
                  placeholder="Define the activity title"
                  value={title}
                  onChange={(event) => {
                    setTitle(event.target.value)
                    if (titleError) setTitleError(null)
                  }}
                />
                {titleError ? <FieldError>{titleError}</FieldError> : null}
              </Field>
              <Field className="sm:col-span-2">
                <FieldLabel>Description</FieldLabel>
                <Textarea
                  placeholder="Describe the activity scope and expectations"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                />
              </Field>
              <Field className="sm:col-span-2">
                <Row align="center" className="justify-between">
                  <FieldLabel>Priority</FieldLabel>
                  <Text size="xs" variant="muted">
                    {priority?.label ?? "Low"}
                  </Text>
                </Row>
                <Slider
                  min={0}
                  max={PRIORITY_LEVELS.length - 1}
                  step={1}
                  value={[priorityIndex]}
                  onValueChange={(value) => {
                    const nextValue = Array.isArray(value) ? value[0] : value
                    setPriorityIndex(nextValue ?? 0)
                  }}
                />
                <FieldDescription>Low → Normal → Elevated → Important → Urgent</FieldDescription>
              </Field>
              <Field className="sm:col-span-2">
                <FieldLabel>Assignees</FieldLabel>
                <UsersSelect
                  value={assignees}
                  onValueChange={setAssignees}
                  placeholder="Assign users by email"
                  multiple
                />
                <FieldDescription>Select one or more assignees.</FieldDescription>
              </Field>
            </Grid>

            <Stack gap="md">
              <Text size="sm" weight="medium">Attachments</Text>
              <Field>
                <FieldLabel>Add Attachments</FieldLabel>
                <Input
                  key={attachmentInputKey}
                  type="file"
                  multiple
                  onChange={handleAttachmentChange}
                />
                <FieldDescription>Uploads to the activity_attachments bucket.</FieldDescription>
              </Field>
              <Stack gap="xs" className="rounded-lg border border-dashed border-border/70 p-3">
                {attachments.length === 0 ? (
                  <Text size="xs" variant="muted">No attachments selected.</Text>
                ) : (
                  attachments.map((file, index) => (
                    <Row key={`${file.name}-${index}`} align="center" className="justify-between gap-3">
                      <Row gap="sm" align="center" className="min-w-0">
                        <PaperclipIcon className="h-3.5 w-3.5 text-muted-foreground" />
                        <Text size="xs" className="truncate">
                          {file.name}
                        </Text>
                        <Text size="xs" variant="muted">
                          {formatFileSize(file.size)}
                        </Text>
                      </Row>
                      <Button
                        variant="ghost"
                        size="icon-xs"
                        onClick={() => handleRemoveAttachment(index)}
                        aria-label="Remove attachment"
                      >
                        <TrashIcon className="h-3.5 w-3.5" />
                      </Button>
                    </Row>
                  ))
                )}
              </Stack>
              <Field>
                <FieldLabel>URL</FieldLabel>
                <Stack gap="sm">
                  {urls.map((url, index) => (
                    <Row key={`url-${index}`} gap="sm" align="center">
                      <Input
                        placeholder="https://"
                        value={url}
                        onChange={(event) => handleUrlChange(index, event.target.value)}
                      />
                      {urls.length > 1 ? (
                        <Button
                          variant="ghost"
                          size="icon-xs"
                          onClick={() => handleRemoveUrl(index)}
                          aria-label="Remove URL"
                        >
                          <TrashIcon className="h-3.5 w-3.5" />
                        </Button>
                      ) : null}
                    </Row>
                  ))}
                  <Button variant="outline" size="sm" onClick={handleAddUrl} className="self-start">
                    <PlusIcon className="h-4 w-4" />
                    Add URL
                  </Button>
                </Stack>
              </Field>
            </Stack>
          </Stack>
        </ScrollArea>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)} disabled={isSaving}>
            Cancel
          </Button>
          <Button variant="outline" onClick={() => void handleSubmit("add")} disabled={isSaving}>
            Save & Add Another
          </Button>
          <Button onClick={() => void handleSubmit("close")} disabled={isSaving}>
            {isSaving ? "Saving..." : "Save"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
