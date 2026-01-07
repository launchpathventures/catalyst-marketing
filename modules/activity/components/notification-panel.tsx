/**
 * CATALYST - Notification Panel
 */

"use client"

import * as React from "react"
import { Stack } from "@/components/core/stack"
import { Text } from "@/components/core/text"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"
import type { Notification } from "@/modules/activity/types"
import { NotificationItem } from "@/modules/activity/components/notification-item"

interface NotificationPanelProps {
  notifications: Notification[]
  loading?: boolean
  maxItems?: number
  onNotificationClick?: (notification: Notification) => void
  onMarkAsRead?: (notificationIds: number[]) => void
  onMarkAllAsRead?: () => void
  onViewAll?: () => void
  className?: string
}

export function NotificationPanel({
  notifications,
  loading = false,
  maxItems = 10,
  onNotificationClick,
  onMarkAsRead,
  onMarkAllAsRead,
  onViewAll,
  className,
}: NotificationPanelProps) {
  const items = notifications.slice(0, maxItems)
  const hasNotifications = items.length > 0
  const hasUnread = items.some((item) => !item.readAt)

  return (
    <Card className={cn("activity-notification-panel", "w-[320px] p-3", className)}>
      <Stack gap="sm">
        <Stack gap="xs">
          <Text size="sm" weight="semibold">
            Notifications
          </Text>
          {hasUnread && onMarkAllAsRead && (
            <Button variant="ghost" size="sm" className="h-7 justify-start px-2 text-xs" onClick={onMarkAllAsRead}>
              Mark all as read
            </Button>
          )}
        </Stack>

        <ScrollArea className="max-h-[320px] pr-2">
          <Stack gap="xs">
            {loading ? (
              <Stack gap="sm">
                {Array.from({ length: 3 }).map((_, index) => (
                  <Skeleton key={index} className="h-14 w-full rounded-lg" />
                ))}
              </Stack>
            ) : hasNotifications ? (
              items.map((notification) => (
                <NotificationItem
                  key={notification.id}
                  notification={notification}
                  onClick={(item) => {
                    if (onMarkAsRead && !item.readAt) {
                      onMarkAsRead([item.id])
                    }
                    if (onNotificationClick) {
                      onNotificationClick(item)
                    }
                  }}
                />
              ))
            ) : (
              <Text size="sm" variant="muted">
                You're all caught up.
              </Text>
            )}
          </Stack>
        </ScrollArea>

        {onViewAll && (
          <Button variant="outline" size="sm" className="w-full" onClick={onViewAll}>
            View all
          </Button>
        )}
      </Stack>
    </Card>
  )
}
