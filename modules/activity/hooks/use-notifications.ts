/**
 * CATALYST - useNotifications Hook
 */

"use client"

import * as React from "react"
import type { RealtimeChannel } from "@supabase/supabase-js"
import type { Notification, NotificationQueryOptions, NotificationRecord } from "@/modules/activity/types"
import { createClient } from "@/lib/supabase/client"
import { toast } from "@/components/ui/toast"
import { mapNotificationRecord } from "@/modules/activity/lib/mappers"
import { createNotificationService } from "@/modules/activity/services/notification-service"

export type UseNotificationsOptions = NotificationQueryOptions & {
  autoFetch?: boolean
  enableRealtime?: boolean
  toastOnNew?: boolean
}

export function useNotifications(options: UseNotificationsOptions = {}) {
  const {
    autoFetch = true,
    enableRealtime = false,
    toastOnNew = true,
    pageSize = 20,
    unreadOnly,
    receiverType,
    receiverId,
  } = options

  const service = React.useMemo(() => createNotificationService(), [])
  const clientRef = React.useRef(createClient())
  const channelRef = React.useRef<RealtimeChannel | null>(null)

  const [notifications, setNotifications] = React.useState<Notification[]>([])
  const [unreadCount, setUnreadCount] = React.useState(0)
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<Error | null>(null)

  const filters = React.useMemo(
    () => ({
      receiverType,
      receiverId,
      unreadOnly,
    }),
    [receiverType, receiverId, unreadOnly]
  )

  const fetch = React.useCallback(async () => {
    setLoading(true)
    try {
      const data = await service.listPage({
        ...filters,
        page: 1,
        pageSize,
      })
      setNotifications(data)
      const count = await service.unreadCount(filters)
      setUnreadCount(count)
      setError(null)
    } catch (err) {
      setError(err as Error)
    } finally {
      setLoading(false)
    }
  }, [filters, pageSize, service])

  const markAsRead = React.useCallback(async (ids: number[]) => {
    try {
      await service.markAsRead(ids)
      setNotifications((prev) =>
        prev.map((item) => (ids.includes(item.id) ? { ...item, readAt: item.readAt ?? new Date().toISOString() } : item))
      )
      setUnreadCount((prev) => Math.max(0, prev - ids.length))
    } catch (err) {
      setError(err as Error)
    }
  }, [service])

  const markAllAsRead = React.useCallback(async () => {
    try {
      await service.markAllAsRead(filters)
      setNotifications((prev) => prev.map((item) => ({ ...item, readAt: item.readAt ?? new Date().toISOString() })))
      setUnreadCount(0)
    } catch (err) {
      setError(err as Error)
    }
  }, [filters, service])

  const subscribe = React.useCallback(() => {
    if (channelRef.current) return
    const channel = clientRef.current
      .channel("notifications-realtime")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "notifications" },
        (payload) => {
          const record = payload.new as NotificationRecord
          if (filters.unreadOnly && record.read_at) return
          if (filters.receiverType && record.receiver_type !== filters.receiverType) return
          if (filters.receiverId !== undefined && String(record.receiver_id) !== String(filters.receiverId)) return
          const next = mapNotificationRecord(record)

          setNotifications((prev) => {
            if (prev.some((item) => item.id === next.id)) return prev
            return [next, ...prev]
          })
          if (!record.read_at) {
            setUnreadCount((prev) => prev + 1)
            if (toastOnNew) {
              toast.info(next.title || "New notification")
            }
          }
        }
      )
      .subscribe()

    channelRef.current = channel
  }, [filters.receiverId, filters.receiverType, filters.unreadOnly, toastOnNew])

  const unsubscribe = React.useCallback(() => {
    if (!channelRef.current) return
    channelRef.current.unsubscribe()
    channelRef.current = null
  }, [])

  React.useEffect(() => {
    if (autoFetch) {
      fetch()
    }
  }, [autoFetch, fetch])

  React.useEffect(() => {
    if (enableRealtime) {
      subscribe()
      return () => unsubscribe()
    }
    return undefined
  }, [enableRealtime, subscribe, unsubscribe])

  return {
    notifications,
    unreadCount,
    loading,
    error,
    fetch,
    markAsRead,
    markAllAsRead,
    subscribe,
    unsubscribe,
  }
}
