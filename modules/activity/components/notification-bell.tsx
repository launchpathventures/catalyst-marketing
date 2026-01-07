/**
 * CATALYST - Notification Bell
 */

"use client"

import * as React from "react"
import { BellIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface NotificationBellProps {
  count?: number
  maxCount?: number
  isActive?: boolean
  onClick?: () => void
  className?: string
}

export function NotificationBell({
  count = 0,
  maxCount = 9,
  isActive = false,
  onClick,
  className,
}: NotificationBellProps) {
  const displayCount = count > maxCount ? `${maxCount}+` : count.toString()
  const hasNotifications = count > 0

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={onClick}
      className={cn(
        "activity-notification-bell",
        "relative rounded-full text-muted-foreground",
        isActive && "text-foreground",
        className
      )}
      aria-label={`Notifications${hasNotifications ? ` (${count} unread)` : ""}`}
    >
      <BellIcon className={cn("h-4 w-4", hasNotifications && "animate-pulse")} />
      {hasNotifications && (
        <span
          className={cn(
            "absolute -top-0.5 -right-0.5 flex items-center justify-center",
            "min-w-[18px] h-[18px] rounded-full px-1",
            "bg-primary text-primary-foreground",
            "text-[10px] font-medium leading-none"
          )}
        >
          {displayCount}
        </span>
      )}
    </Button>
  )
}
