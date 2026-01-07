/**
 * CATALYST - Activity Service (Client)
 */

import { createClient } from "@/lib/supabase/client"
import type { Activity, ActivityLogParams, ActivityQueryOptions, ActivityRecord } from "@/modules/activity/types"
import { mapActivityRecord } from "@/modules/activity/lib/mappers"
import { applyActivityFilters, createActivityQuery } from "@/modules/activity/queries/activity-queries"

const DEFAULT_PAGE_SIZE = 20

export type ActivityService = {
  list: (options?: ActivityQueryOptions) => Promise<Activity[]>
  listPage: (options?: ActivityQueryOptions) => Promise<Activity[]>
  log: (params: ActivityLogParams) => Promise<Activity | null>
}

export function createActivityService(): ActivityService {
  const client = createClient()
  const query = createActivityQuery(client)

  async function list(options: ActivityQueryOptions = {}) {
    const response = await query.list({
      query: (builder: any) => applyActivityFilters(builder, options).order("created_at", { ascending: false }),
    })

    if (response.error) throw response.error
    return ((response.data ?? []) as unknown as ActivityRecord[]).map(mapActivityRecord)
  }

  async function listPage(options: ActivityQueryOptions = {}) {
    const page = options.page ?? 1
    const pageSize = options.pageSize ?? DEFAULT_PAGE_SIZE

    const response = await query.listPage(
      { page, pageSize },
      {
        query: (builder: any) => applyActivityFilters(builder, options).order("created_at", { ascending: false }),
      }
    )

    if (response.error) throw response.error
    return ((response.data ?? []) as unknown as ActivityRecord[]).map(mapActivityRecord)
  }

  async function log(params: ActivityLogParams) {
    const payload = {
      thread: params.thread ?? null,
      title: params.title ?? null,
      content: params.content ?? null,
      type: params.type,
      activity: params.activity,
      owner_type: params.owner?.type ?? null,
      owner_id: params.owner?.id ?? null,
      on_type: params.on?.type ?? null,
      on_id: params.on?.id ?? null,
      link: params.link ?? null,
      priority: params.priority ?? null,
      attachments: params.attachments ?? null,
      theme: params.theme ?? null,
      date: params.date ?? null,
      is_protected: params.isProtected ?? true,
      is_pinned: params.isPinned ?? false,
      is_important: params.isImportant ?? false,
      seen_at: params.seenAt ?? null,
      read_at: params.readAt ?? null,
      done_at: params.doneAt ?? null,
      data: {
        ...(params.data ?? {}),
        owner: params.owner ?? undefined,
        on: params.on ?? undefined,
      },
    }

    const response = await query.create(payload, {
      select: "*",
    })

    if (response.error) throw response.error
    const record = response.data?.[0] as unknown as ActivityRecord | undefined
    return record ? mapActivityRecord(record) : null
  }

  return {
    list,
    listPage,
    log,
  }
}
