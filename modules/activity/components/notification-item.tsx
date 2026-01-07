/**
 * CATALYST - Notification Item
 */

"use client"

import * as React from "react"
import { Center } from "@/components/core/center"
import { Dot } from "@/components/core/dot"
import { Row } from "@/components/core/row"
import { Stack } from "@/components/core/stack"
import { Text } from "@/components/core/text"
import { cn } from "@/lib/utils"
import { ActivityType, activityTypeConfigs } from "@/modules/activity/constants"
import { getActivityIcon } from "@/modules/activity/lib/activity-icons"
import type { Notification } from "@/modules/activity/types"

interface NotificationItemProps {
  notification: Notification
  compact?: boolean
  onClick?: (notification: Notification) => void
  className?: string
}

export function NotificationItem({
  notification,
  compact = false,
  onClick,
  className,
}: NotificationItemProps) {
  const config = activityTypeConfigs[notification.type as ActivityType] ?? activityTypeConfigs[ActivityType.CUSTOM]
  const Icon = getActivityIcon(config.icon)
  const isUnread = !notification.readAt

  return (
    <Row
      gap="sm"
      align="start"
      className={cn(
        "activity-notification-item",
        "rounded-lg px-3 py-2 transition-colors",
        isUnread ? "bg-muted/40" : "hover:bg-muted/30",
        onClick && "cursor-pointer",
        className
      )}
      onClick={onClick ? () => onClick(notification) : undefined}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(event) => {
        if (!onClick) return
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          onClick(notification)
        }
      }}
    >
      <Center className={cn("h-8 w-8 rounded-md bg-muted", config.color)}>
        <Icon className="h-4 w-4" />
      </Center>

      <Stack gap={compact ? "xs" : "sm"} className="flex-1 min-w-0">
        <Text size="sm" weight={isUnread ? "semibold" : "normal"} className="truncate">
          {notification.title ?? "Notification"}
        </Text>
        {notification.content && !compact && (
          <Text size="xs" variant="muted" className="line-clamp-2">
            {notification.content}
          </Text>
        )}
        <Row gap="xs" align="center">
          {isUnread && <Dot size="xs" color="primary" />}
          <Text size="xs" variant="muted">
            {notification.createdAtDiffLabel}
          </Text>
        </Row>
      </Stack>
    </Row>
  )
}
