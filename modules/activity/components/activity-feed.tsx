/**
 * CATALYST - Activity Feed
 */

"use client"

import * as React from "react"
import { Stack } from "@/components/core/stack"
import { Text } from "@/components/core/text"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"
import { getDateGroupLabel } from "@/lib/dates"
import { useActivities } from "@/modules/activity/hooks/use-activities"
import type { Activity } from "@/modules/activity/types"
import { ActivityType } from "@/modules/activity/constants"
import { ActivityItem } from "@/modules/activity/components/activity-item"

interface ActivityFeedProps {
  thread?: string
  types?: string[]
  activityTypes?: ActivityType[]
  ownerType?: string
  ownerId?: string | number
  onType?: string
  onId?: string | number
  pageSize?: number
  enableRealtime?: boolean
  onActivityClick?: (activity: Activity) => void
  onLoadMore?: () => void
  onError?: (error: Error) => void
  className?: string
}

function groupActivities(activities: Activity[]) {
  return activities.reduce<Record<string, Activity[]>>((acc, activity) => {
    const label = getDateGroupLabel(activity.createdAt)
    if (!acc[label]) acc[label] = []
    acc[label].push(activity)
    return acc
  }, {})
}

export function ActivityFeed({
  thread,
  types,
  activityTypes,
  ownerType,
  ownerId,
  onType,
  onId,
  pageSize = 20,
  enableRealtime = false,
  onActivityClick,
  onLoadMore,
  onError,
  className,
}: ActivityFeedProps) {
  const {
    activities,
    loading,
    error,
    hasMore,
    fetch,
    loadMore,
  } = useActivities({
    thread,
    types,
    activities: activityTypes,
    ownerType,
    ownerId,
    onType,
    onId,
    pageSize,
    enableRealtime,
  })

  React.useEffect(() => {
    if (error && onError) onError(error)
  }, [error, onError])

  const grouped = groupActivities(activities)
  const groupEntries = Object.entries(grouped)

  return (
    <Stack gap="md" className={cn("activity-feed", className)}>
      {loading && activities.length === 0 ? (
        <Stack gap="sm">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-20 w-full rounded-xl" />
          ))}
        </Stack>
      ) : error ? (
        <Stack gap="xs">
          <Text size="sm" weight="medium">
            Unable to load activity.
          </Text>
          <Button variant="outline" size="sm" onClick={() => void fetch()}>
            Retry
          </Button>
        </Stack>
      ) : activities.length === 0 ? (
        <Text size="sm" variant="muted">
          No activity yet.
        </Text>
      ) : (
        <Stack gap="lg">
          {groupEntries.map(([label, items]) => (
            <Stack key={label} gap="sm">
              <Text size="xs" weight="medium" className="uppercase tracking-[0.2em] text-muted-foreground">
                {label}
              </Text>
              <Stack gap="sm">
                {items.map((activity) => (
                  <ActivityItem
                    key={activity.id}
                    activity={activity}
                    onClick={onActivityClick}
                  />
                ))}
              </Stack>
            </Stack>
          ))}
        </Stack>
      )}

      {hasMore && !loading && (
        <Button
          variant="outline"
          onClick={async () => {
            await loadMore()
            if (onLoadMore) onLoadMore()
          }}
          className="self-start"
        >
          Load more
        </Button>
      )}
    </Stack>
  )
}
