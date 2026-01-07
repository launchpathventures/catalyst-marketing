/**
 * CATALYST - User Notifications Component
 *
 * Bell icon with activity count badge and activity list popover.
 */

"use client"

import * as React from "react"
import { BellIcon, CheckIcon, ChevronRightIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Skeleton } from "@/components/ui/skeleton"
import { toast } from "@/components/ui/toast"
import { Center } from "@/components/core/center"
import { Stack } from "@/components/core/stack"
import { Row } from "@/components/core/row"
import { Text } from "@/components/core/text"
import { DevCard } from "@/components/shared/dev-card"
import { useHeaderPopover } from "@/components/shared/header-popover-context"
import { cn } from "@/lib/utils"
import { createClient } from "@/lib/supabase/client"
import { isSupabaseRealtimeEnabled } from "@/lib/supabase/config"
import { ActivityType, activityTypeConfigs } from "@/modules/activity/constants"
import { getActivityIcon } from "@/modules/activity/lib/activity-icons"
import { mapActivityRecord } from "@/modules/activity/lib/mappers"
import { createActivityService } from "@/modules/activity/services/activity-service"
import type { Activity, ActivityRecord } from "@/modules/activity/types"
import type { RealtimeChannel } from "@supabase/supabase-js"

interface UserNotificationsProps {
  userId?: string
  maxCount?: number
  className?: string
}

type ActivityAssignmentRow = {
  activity: ActivityRecord | null
}

type NotificationScope = "none" | "private" | "public"

const PUBLIC_BROADCAST_CHANNEL = "app.public"
const BROADCAST_EVENT = "activity.notification"

export function UserNotifications({
  userId,
  maxCount = 9,
  className,
}: UserNotificationsProps) {
  const { open, setOpen } = useHeaderPopover("notifications")
  const client = React.useMemo(() => createClient(), [])
  const activityService = React.useMemo(() => createActivityService(), [])
  const realtimeEnabled = isSupabaseRealtimeEnabled()
  const privateChannelRef = React.useRef<RealtimeChannel | null>(null)
  const publicChannelRef = React.useRef<RealtimeChannel | null>(null)

  const [activities, setActivities] = React.useState<Activity[]>([])
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  const fetchActivities = React.useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      if (userId) {
        const response = await client
          .from("activity_assignments")
          .select("activity:activities(*)")
          .eq("user_id", userId)

        if (response.error) throw response.error

        const rows = response.data ?? []
        const mapped = rows
          .map((row) => row.activity as unknown as ActivityRecord | null)
          .filter((activity): activity is ActivityRecord => activity !== null)
          .map((record) => mapActivityRecord(record))
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

        setActivities(mapped)
      } else {
        const response = await client
          .from("activities")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(20)

        if (response.error) throw response.error

        const mapped = (response.data ?? [])
          .map((record) => mapActivityRecord(record as ActivityRecord))
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

        setActivities(mapped)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load activity.")
    } finally {
      setLoading(false)
    }
  }, [client, userId])

  React.useEffect(() => {
    void fetchActivities()
  }, [fetchActivities])

  React.useEffect(() => {
    if (open) {
      void fetchActivities()
    }
  }, [fetchActivities, open])

  React.useEffect(() => {
    // Supabase broadcast demo (Realtime): shows how to receive in-app messages via channels.
    // DB-triggered broadcast for the "notifications" table is still Public Alpha in Supabase.
    // After it is approved, switch to DB-triggered broadcasts instead of manual channel.send().
    if (!realtimeEnabled) return undefined

    const channels: RealtimeChannel[] = []
    const publicChannel = client
      .channel(PUBLIC_BROADCAST_CHANNEL, {
        config: {
          broadcast: { self: true },
        },
      })
      .on("broadcast", { event: BROADCAST_EVENT }, (payload) => {
        const scope = payload?.payload?.scope
        toast.info(scope === "public" ? "Public message received" : "New message received")
      })
      .subscribe()

    publicChannelRef.current = publicChannel
    channels.push(publicChannel)

    if (userId) {
      const privateChannel = client
        .channel(`auth.${userId}`, {
          config: {
            broadcast: { self: true },
          },
        })
        .on("broadcast", { event: BROADCAST_EVENT }, (payload) => {
          const scope = payload?.payload?.scope
          toast.info(scope === "private" ? "Private message received" : "New message received")
        })
        .subscribe()

      privateChannelRef.current = privateChannel
      channels.push(privateChannel)
    }

    return () => {
      channels.forEach((channel) => channel.unsubscribe())
      privateChannelRef.current = null
      publicChannelRef.current = null
    }
  }, [client, realtimeEnabled, userId])

  const totalCount = activities.length
  const unreadCount = activities.filter((activity) => !activity.readAt).length
  const undoneCount = activities.filter((activity) => !activity.doneAt).length
  const displayCount = unreadCount > maxCount ? `${maxCount}+` : unreadCount.toString()
  const hasNotifications = unreadCount > 0

  const handleToggleDone = React.useCallback(async (activity: Activity) => {
    setLoading(true)
    try {
      const nextDoneAt = activity.doneAt ? null : new Date().toISOString()
      const response = await client
        .from("activities")
        .update({ done_at: nextDoneAt })
        .eq("id", activity.id)

      if (response.error) throw response.error
      await fetchActivities()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to update activity.")
    } finally {
      setLoading(false)
    }
  }, [client, fetchActivities])

  const handleMarkAllRead = React.useCallback(async () => {
    const ids = activities.filter((activity) => !activity.readAt).map((activity) => activity.id)
    if (ids.length === 0) return

    setLoading(true)
    try {
      const response = await client
        .from("activities")
        .update({ read_at: new Date().toISOString() })
        .in("id", ids)

      if (response.error) throw response.error
      await fetchActivities()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to mark activity as read.")
    } finally {
      setLoading(false)
    }
  }, [activities, client, fetchActivities])

  const handleMarkAllDone = React.useCallback(async () => {
    const ids = activities.filter((activity) => !activity.doneAt).map((activity) => activity.id)
    if (ids.length === 0) return

    setLoading(true)
    try {
      const response = await client
        .from("activities")
        .update({ done_at: new Date().toISOString() })
        .in("id", ids)

      if (response.error) throw response.error
      await fetchActivities()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to mark activity as done.")
    } finally {
      setLoading(false)
    }
  }, [activities, client, fetchActivities])

  const sendRealtimeMessage = React.useCallback(async (scope: "private" | "public", activityId: number) => {
    if (!realtimeEnabled) return
    const channel = scope === "private" ? privateChannelRef.current : publicChannelRef.current
    if (!channel) return
    await channel.send({
      type: "broadcast",
      event: BROADCAST_EVENT,
      payload: {
        scope,
        activityId,
      },
    })
  }, [realtimeEnabled])

  const handleAddActivity = React.useCallback(async (scope: NotificationScope) => {
    setLoading(true)
    try {
      const activity = await activityService.log({
        type: "note",
        activity: ActivityType.COMMENT,
        title: "Sample activity",
        content: "Dummy activity added from header",
        on: { id: 1, type: "task", name: "Sample task" },
        data: {
          changes: {
            status: { from: "pending", to: "done" },
          },
        },
      })

      if (!activity) {
        setError("Unable to create activity.")
        return
      }

      if (userId) {
        const response = await client
          .from("activity_assignments")
          .insert({ activity_id: activity.id, user_id: userId })

        if (response.error) throw response.error
      }
      if (scope === "private" && userId) {
        await sendRealtimeMessage("private", activity.id)
      }
      if (scope === "public") {
        await sendRealtimeMessage("public", activity.id)
      }
      await fetchActivities()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to create activity.")
    } finally {
      setLoading(false)
    }
  }, [activityService, client, fetchActivities, sendRealtimeMessage, userId])

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "shared-user-notifications",
              "relative rounded-full text-muted-foreground mt-1 mr-1",
              className
            )}
            aria-label={`Notifications${hasNotifications ? ` (${unreadCount} unread)` : ""}`}
          >
            <BellIcon className="h-4 w-4" />
            {hasNotifications && (
              <span
                className={cn(
                  "absolute top-0 -right-0.5 flex items-center justify-center",
                  "min-w-[18px] h-[18px] px-1 rounded-full",
                  "bg-primary text-primary-foreground",
                  "text-[10px] font-medium leading-none"
                )}
              >
                {displayCount}
              </span>
            )}
          </Button>
        }
      />
      <PopoverContent align="end" className="w-[360px] p-3" tabIndex={-1}>
        <Stack gap="sm">
          <Row align="center" className="justify-between">
            <Text size="sm" weight="semibold">Activity</Text>
            <Button variant="ghost" size="sm" onClick={() => void fetchActivities()} disabled={loading}>
              Refresh
            </Button>
          </Row>
          <Text size="xs" variant="muted">
            Total {totalCount} · Unread {unreadCount} · Undone {undoneCount}
          </Text>

          <Row gap="xs" wrap className="flex-wrap">
            <Button
              variant="outline"
              size="sm"
              onClick={handleMarkAllRead}
              disabled={loading || activities.every((activity) => activity.readAt)}
            >
              Mark all read
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleMarkAllDone}
              disabled={loading || activities.every((activity) => activity.doneAt)}
            >
              Mark all done
            </Button>
          </Row>

          <DevCard title="Activity">
            <Stack gap="sm">
              <Text size="xs" variant="muted">
                Test add-activity flows and realtime notifications.
              </Text>
              <Row gap="xs" wrap className="flex-wrap">
                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={
                      <Button variant="ghost" size="sm" disabled={loading}>
                        Add activity
                      </Button>
                    }
                  />
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => void handleAddActivity("none")}>
                      Add Activity (No notification)
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => void handleAddActivity("private")}
                      disabled={!userId || !realtimeEnabled}
                    >
                      Add Activity (Private Notification)
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => void handleAddActivity("public")}
                      disabled={!realtimeEnabled}
                    >
                      Add Activity (Public Notification)
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </Row>
            </Stack>
          </DevCard>

          <ScrollArea className="h-[360px] pr-2">
            <Stack gap="none" className="rounded-xl border border-border/60 bg-card/40 divide-y divide-border/60">
              {loading ? (
                <Stack gap="sm" className="p-3">
                  {Array.from({ length: 3 }).map((_, index) => (
                    <Skeleton key={index} className="h-20 w-full rounded-xl" />
                  ))}
                </Stack>
              ) : error ? (
                <Text size="sm" variant="muted" className="p-3">{error}</Text>
              ) : activities.length === 0 ? (
                <Text size="sm" variant="muted" className="p-3">No activity yet.</Text>
              ) : (
                activities.map((activity) => {
                  const config =
                    activityTypeConfigs[activity.activity] ?? activityTypeConfigs[ActivityType.CUSTOM]
                  const ActivityIcon = getActivityIcon(config.icon)

                  return (
                    <Row
                      key={activity.id}
                      gap="md"
                      align="center"
                      className={cn("px-3 py-3", activity.doneAt && "opacity-70")}
                    >
                      <Stack gap="xs" className="flex-1 min-w-0">
                        <Row gap="sm" align="center" wrap className="text-sm">
                          <Text size="sm" weight="semibold" className="truncate">
                            {activity.title ?? activity.on?.name ?? activity.type}
                          </Text>
                          <Text size="xs" variant="muted">
                            {activity.createdAtDiffLabel}
                          </Text>
                          <ActivityIcon className={cn("h-3.5 w-3.5", config.color, "opacity-80")} />
                        </Row>
                        <Text size="sm" variant="muted" className="truncate">
                          {activity.content ?? activity.type}
                        </Text>
                      </Stack>
                      <Row gap="sm" align="center" className="shrink-0">
                        <div className="h-6 w-px bg-border/70" />
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => void handleToggleDone(activity)}
                          disabled={loading}
                          aria-pressed={Boolean(activity.doneAt)}
                          className={cn(
                            "h-8 w-8 rounded-full border border-border/60",
                            activity.doneAt
                              ? "text-primary border-primary/40 bg-primary/10"
                              : "text-muted-foreground hover:text-foreground"
                          )}
                        >
                          <CheckIcon className="h-4 w-4" />
                        </Button>
                        <Center className="h-8 w-8 rounded-full text-muted-foreground">
                          <ChevronRightIcon className="h-4 w-4" />
                        </Center>
                      </Row>
                    </Row>
                  )
                })
              )}
            </Stack>
          </ScrollArea>
        </Stack>
      </PopoverContent>
    </Popover>
  )
}
