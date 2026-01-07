/**
 * CATALYST - Activity Item
 */

"use client"

import * as React from "react"
import Link from "next/link"
import { ChevronDownIcon } from "lucide-react"
import { Avatar as CoreAvatar } from "@/components/core/avatar"
import { Center } from "@/components/core/center"
import { Row } from "@/components/core/row"
import { Stack } from "@/components/core/stack"
import { Text } from "@/components/core/text"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import { ActivityType, activityTypeConfigs } from "@/modules/activity/constants"
import { getActivityIcon } from "@/modules/activity/lib/activity-icons"
import type { Activity } from "@/modules/activity/types"

interface ActivityItemProps {
  activity: Activity
  showSubjectLink?: boolean
  compact?: boolean
  showChanges?: boolean
  onClick?: (activity: Activity) => void
}

type ActivityChange = {
  field: string
  from?: string
  to?: string
}

function getActivityChanges(activity: Activity): ActivityChange[] {
  const data = activity.data
  if (!data || typeof data !== "object") return []
  const changes = data.changes
  if (!changes || typeof changes !== "object") return []

  return Object.entries(changes as Record<string, any>).map(([field, value]) => {
    if (value && typeof value === "object") {
      const fromValue = "from" in value ? value.from : value.old
      const toValue = "to" in value ? value.to : value.new
      return {
        field,
        from: typeof fromValue === "string" ? fromValue : fromValue?.toString(),
        to: typeof toValue === "string" ? toValue : toValue?.toString(),
      }
    }
    return {
      field,
      from: undefined,
      to: value?.toString(),
    }
  })
}

export function ActivityItem({
  activity,
  showSubjectLink = true,
  compact = false,
  showChanges = true,
  onClick,
}: ActivityItemProps) {
  const config = activityTypeConfigs[activity.activity] ?? activityTypeConfigs[ActivityType.CUSTOM]
  const Icon = getActivityIcon(config.icon)
  const changes = getActivityChanges(activity)
  const hasChanges = showChanges && changes.length > 0
  const clickable = Boolean(onClick)
  const detailText = activity.content || activity.title || activity.type

  const handleClick = React.useCallback(() => {
    if (onClick) onClick(activity)
  }, [activity, onClick])

  return (
    <Stack
      gap="sm"
      className={cn(
        "activity-item",
        "rounded-xl border border-border/70 bg-card px-4 py-3 transition-colors",
        clickable && "cursor-pointer hover:bg-muted/40"
      )}
      onClick={handleClick}
      role={clickable ? "button" : undefined}
      tabIndex={clickable ? 0 : undefined}
      onKeyDown={(event) => {
        if (!clickable) return
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          handleClick()
        }
      }}
    >
      <Row gap="md" align="start" className="w-full">
        <Center
          className={cn(
            "activity-item__icon",
            "h-9 w-9 shrink-0 rounded-lg bg-muted",
            config.color
          )}
        >
          <Icon className="h-4 w-4" />
        </Center>

        <Stack gap={compact ? "xs" : "sm"} className="flex-1 min-w-0">
          <Row gap="sm" align="center" wrap className="text-sm">
            {activity.owner ? (
              <Row gap="xs" align="center">
                {activity.owner.avatar ? (
                  <Avatar size="sm">
                    <AvatarImage src={activity.owner.avatar} alt={activity.owner.name ?? "Owner"} />
                    <AvatarFallback>{(activity.owner.name ?? "US").slice(0, 2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                ) : (
                  <CoreAvatar size="xs" name={activity.owner.name ?? "User"} />
                )}
                <Text size="sm" weight="medium">
                  {activity.owner.name ?? "Unknown"}
                </Text>
              </Row>
            ) : (
              <Text size="sm" weight="medium">System</Text>
            )}

            <Text size="sm" className="text-muted-foreground">
              {detailText}
            </Text>

            {activity.on && showSubjectLink && activity.on.url ? (
              <Link
                href={activity.on.url}
                onClick={(event) => event.stopPropagation()}
                className="text-sm font-medium text-primary hover:underline"
              >
                {activity.on.name ?? "View"}
              </Link>
            ) : activity.on ? (
              <Text size="sm" weight="medium">
                {activity.on.name ?? "Item"}
              </Text>
            ) : null}
          </Row>

          <Row gap="sm" align="center" className="text-xs">
            <Badge variant="outline" className="text-xs">
              {config.label}
            </Badge>
            <Text size="xs" variant="muted" title={activity.createdAtLabel}>
              {activity.createdAtDiffLabel}
            </Text>
          </Row>

          {hasChanges && (
            <Collapsible className="activity-item__changes">
              <CollapsibleTrigger
                render={
                  <Button
                    variant="ghost"
                    size="sm"
                    className="px-2 text-xs text-muted-foreground hover:text-foreground"
                    onClick={(event) => event.stopPropagation()}
                  />
                }
                nativeButton={false}
              >
                <Row gap="xs" align="center">
                  <Text size="xs">View changes</Text>
                  <ChevronDownIcon className="h-3.5 w-3.5" />
                </Row>
              </CollapsibleTrigger>
              <CollapsibleContent className="pt-2">
                <Stack gap="xs" className="rounded-lg bg-muted/40 p-3 text-xs">
                  {changes.map((change) => (
                    <Row key={change.field} gap="sm" align="center" className="text-muted-foreground">
                      <Text size="xs" weight="medium" className="min-w-[120px] capitalize">
                        {change.field.replace(/_/g, " ")}
                      </Text>
                      <Text size="xs" className="line-through">
                        {change.from ?? "—"}
                      </Text>
                      <Text size="xs" className="text-foreground">
                        {change.to ?? "—"}
                      </Text>
                    </Row>
                  ))}
                </Stack>
              </CollapsibleContent>
            </Collapsible>
          )}
        </Stack>
      </Row>
    </Stack>
  )
}
