/**
 * CATALYST - useActivities Hook
 */

"use client"

import * as React from "react"
import type { RealtimeChannel } from "@supabase/supabase-js"
import type { Activity, ActivityQueryOptions, ActivityRecord } from "@/modules/activity/types"
import { createClient } from "@/lib/supabase/client"
import { mapActivityRecord } from "@/modules/activity/lib/mappers"
import { createActivityService } from "@/modules/activity/services/activity-service"

export type UseActivitiesOptions = ActivityQueryOptions & {
  autoFetch?: boolean
  enableRealtime?: boolean
}

export function useActivities(options: UseActivitiesOptions = {}) {
  const {
    autoFetch = true,
    enableRealtime = false,
    pageSize = 20,
    onType,
    onId,
    ownerId,
    ownerType,
    types,
    activities: activityFilter,
    thread,
    dateFrom,
    dateTo,
  } = options

  const service = React.useMemo(() => createActivityService(), [])
  const clientRef = React.useRef(createClient())
  const channelRef = React.useRef<RealtimeChannel | null>(null)

  const [activities, setActivities] = React.useState<Activity[]>([])
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<Error | null>(null)
  const [page, setPage] = React.useState(1)
  const [hasMore, setHasMore] = React.useState(true)

  const filters = React.useMemo(
    () => ({
      thread,
      onType,
      onId,
      ownerId,
      ownerType,
      types,
      activities: activityFilter,
      dateFrom,
      dateTo,
    }),
    [thread, onType, onId, ownerId, ownerType, types, activityFilter, dateFrom, dateTo]
  )

  const fetch = React.useCallback(async () => {
    setLoading(true)
    try {
      const data = await service.listPage({
        ...filters,
        page: 1,
        pageSize,
      })
      setActivities(data)
      setPage(1)
      setHasMore(data.length === pageSize)
      setError(null)
    } catch (err) {
      setError(err as Error)
    } finally {
      setLoading(false)
    }
  }, [filters, pageSize, service])

  const loadMore = React.useCallback(async () => {
    if (loading || !hasMore) return
    const nextPage = page + 1
    setLoading(true)
    try {
      const data = await service.listPage({
        ...filters,
        page: nextPage,
        pageSize,
      })
      setActivities((prev) => [...prev, ...data])
      setPage(nextPage)
      setHasMore(data.length === pageSize)
      setError(null)
    } catch (err) {
      setError(err as Error)
    } finally {
      setLoading(false)
    }
  }, [filters, hasMore, loading, page, pageSize, service])

  const refresh = React.useCallback(async () => {
    await fetch()
  }, [fetch])

  const matchesFilters = React.useCallback(
    (record: ActivityRecord) => {
      if (filters.thread && record.thread !== filters.thread) return false
      if (filters.types?.length && !filters.types.includes(record.type)) return false
      if (filters.activities?.length && !filters.activities.includes(record.activity as any)) return false
      if (filters.onType && record.on_type !== filters.onType) return false
      if (filters.onId !== undefined && String(record.on_id) !== String(filters.onId)) return false
      if (filters.ownerType && record.owner_type !== filters.ownerType) return false
      if (filters.ownerId !== undefined && String(record.owner_id) !== String(filters.ownerId)) return false
      return true
    },
    [filters]
  )

  const subscribe = React.useCallback(() => {
    if (channelRef.current) return
    const channel = clientRef.current
      .channel("activities-realtime")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "activities" },
        (payload) => {
          const record = payload.new as ActivityRecord
          if (!matchesFilters(record)) return
          const next = mapActivityRecord(record)
          setActivities((prev) => {
            if (prev.some((item) => item.id === next.id)) return prev
            return [next, ...prev]
          })
        }
      )
      .subscribe()

    channelRef.current = channel
  }, [matchesFilters])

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
    activities,
    loading,
    error,
    hasMore,
    fetch,
    loadMore,
    refresh,
    subscribe,
    unsubscribe,
  }
}
