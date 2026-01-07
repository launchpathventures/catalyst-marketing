/**
 * CATALYST - Activity Queries
 */

import type { SupabaseClient } from "@supabase/supabase-js"
import type { ActivityQueryOptions, ActivityRecord } from "@/modules/activity/types"
import { createCrudClient } from "@/lib/supabase/crud"

export const ACTIVITIES_TABLE = "activities"

export function createActivityQuery(client: SupabaseClient) {
  return createCrudClient<ActivityRecord>(client, {
    table: ACTIVITIES_TABLE,
    primaryKey: "id",
  })
}

export function applyActivityFilters(
  query: any,
  options: ActivityQueryOptions = {}
) {
  let next = query
  if (options.thread) {
    next = next.eq("thread", options.thread)
  }
  if (options.types && options.types.length > 0) {
    next = next.in("type", options.types)
  }
  if (options.activities && options.activities.length > 0) {
    next = next.in("activity", options.activities)
  }
  if (options.ownerType) {
    next = next.eq("owner_type", options.ownerType)
  }
  if (options.ownerId !== undefined) {
    next = next.eq("owner_id", options.ownerId)
  }
  if (options.onType) {
    next = next.eq("on_type", options.onType)
  }
  if (options.onId !== undefined) {
    next = next.eq("on_id", options.onId)
  }
  if (options.dateFrom) {
    next = next.gte("created_at", options.dateFrom)
  }
  if (options.dateTo) {
    next = next.lte("created_at", options.dateTo)
  }

  return next
}
