/**
 * CATALYST - Notification Service (Client)
 */

import { createClient } from "@/lib/supabase/client"
import type { Notification, NotificationQueryOptions, NotificationRecord } from "@/modules/activity/types"
import { mapNotificationRecord } from "@/modules/activity/lib/mappers"
import {
  applyNotificationFilters,
  createNotificationQuery,
} from "@/modules/activity/queries/notification-queries"

const DEFAULT_PAGE_SIZE = 20

export type NotificationService = {
  list: (options?: NotificationQueryOptions) => Promise<Notification[]>
  listPage: (options?: NotificationQueryOptions) => Promise<Notification[]>
  unreadCount: (options?: NotificationQueryOptions) => Promise<number>
  markAsRead: (ids: number[]) => Promise<void>
  markAllAsRead: (options?: NotificationQueryOptions) => Promise<void>
}

export function createNotificationService(): NotificationService {
  const client = createClient()
  const query = createNotificationQuery(client)

  async function list(options: NotificationQueryOptions = {}) {
    const response = await query.list({
      query: (builder: any) =>
        applyNotificationFilters(builder, options).order("created_at", { ascending: false }),
    })

    if (response.error) throw response.error
    return ((response.data ?? []) as unknown as NotificationRecord[]).map(mapNotificationRecord)
  }

  async function listPage(options: NotificationQueryOptions = {}) {
    const page = options.page ?? 1
    const pageSize = options.pageSize ?? DEFAULT_PAGE_SIZE

    const response = await query.listPage(
      { page, pageSize },
      {
        query: (builder: any) =>
          applyNotificationFilters(builder, options).order("created_at", { ascending: false }),
      }
    )

    if (response.error) throw response.error
    return ((response.data ?? []) as unknown as NotificationRecord[]).map(mapNotificationRecord)
  }

  async function unreadCount(options: NotificationQueryOptions = {}) {
    let query = client
      .from("notifications")
      .select("id", { count: "exact", head: true })

    query = applyNotificationFilters(query, { ...options, unreadOnly: true })
    const response = await query

    if (response.error) throw response.error
    return response.count ?? 0
  }

  async function markAsRead(ids: number[]) {
    if (ids.length === 0) return
    const response = await client
      .from("notifications")
      .update({ read_at: new Date().toISOString() })
      .in("id", ids)

    if (response.error) throw response.error
  }

  async function markAllAsRead(options: NotificationQueryOptions = {}) {
    let query = client
      .from("notifications")
      .update({ read_at: new Date().toISOString() })
      .is("read_at", null)

    query = applyNotificationFilters(query, options)
    const response = await query

    if (response.error) throw response.error
  }

  return {
    list,
    listPage,
    unreadCount,
    markAsRead,
    markAllAsRead,
  }
}
