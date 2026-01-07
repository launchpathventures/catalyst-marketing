/**
 * CATALYST - Notification Queries
 */

import type { SupabaseClient } from "@supabase/supabase-js"
import type { NotificationQueryOptions, NotificationRecord } from "@/modules/activity/types"
import { createCrudClient } from "@/lib/supabase/crud"

export const NOTIFICATIONS_TABLE = "notifications"

export function createNotificationQuery(client: SupabaseClient) {
  return createCrudClient<NotificationRecord>(client, {
    table: NOTIFICATIONS_TABLE,
    primaryKey: "id",
  })
}

export function applyNotificationFilters(
  query: any,
  options: NotificationQueryOptions = {}
) {
  let next = query
  if (options.receiverType) {
    next = next.eq("receiver_type", options.receiverType)
  }
  if (options.receiverId !== undefined) {
    next = next.eq("receiver_id", options.receiverId)
  }
  if (options.unreadOnly) {
    next = next.is("read_at", null)
  }
  return next
}
