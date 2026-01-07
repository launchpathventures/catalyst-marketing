/**
 * CATALYST - Activity Types
 */

import type { ActivityType } from "@/modules/activity/constants"

export type ActivityEntityId = string | number

export type ActivityEntity = {
  id: ActivityEntityId
  type: string
  name?: string
  avatar?: string | null
  url?: string | null
}

export type Activity = {
  id: number
  thread: string | null
  title: string | null
  content: string | null
  type: string
  activity: ActivityType
  owner: ActivityEntity | null
  on: ActivityEntity | null
  link: string | null
  priority: string | null
  attachments: unknown[] | null
  theme: string | null
  date: string | null
  isProtected: boolean
  isPinned: boolean
  isImportant: boolean
  seenAt: string | null
  readAt: string | null
  doneAt: string | null
  data: Record<string, unknown> | null
  createdAt: string
  createdAtLabel: string
  createdAtDiffLabel: string
  updatedAt: string
  deletedAt: string | null
}

export type ActivityQueryOptions = {
  thread?: string
  types?: string[]
  activities?: ActivityType[]
  ownerType?: string
  ownerId?: ActivityEntityId
  onType?: string
  onId?: ActivityEntityId
  dateFrom?: string
  dateTo?: string
  page?: number
  pageSize?: number
}

export type ActivityLogParams = {
  type: string
  activity: ActivityType
  title?: string | null
  content?: string | null
  thread?: string | null
  owner?: ActivityEntity | null
  on?: ActivityEntity | null
  link?: string | null
  priority?: string | null
  attachments?: unknown[] | null
  theme?: string | null
  date?: string | null
  isProtected?: boolean
  isPinned?: boolean
  isImportant?: boolean
  seenAt?: string | null
  readAt?: string | null
  doneAt?: string | null
  data?: Record<string, unknown> | null
}

export type ActivityRecord = {
  id: number
  thread: string | null
  title: string | null
  content: string | null
  type: string
  activity: string
  owner_type: string | null
  owner_id: ActivityEntityId | null
  on_type: string | null
  on_id: ActivityEntityId | null
  link: string | null
  priority: string | null
  attachments: unknown[] | null
  theme: string | null
  date: string | null
  is_protected: boolean
  is_pinned: boolean
  is_important: boolean
  seen_at: string | null
  read_at: string | null
  done_at: string | null
  data: Record<string, unknown> | null
  created_at: string
  updated_at: string
  deleted_at: string | null
}
