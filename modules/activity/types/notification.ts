/**
 * CATALYST - Notification Types
 */

import type { ActivityType } from "@/modules/activity/constants"

export type Notification = {
  id: number
  thread: string | null
  title: string | null
  content: string | null
  type: string
  owner: NotificationEntity | null
  receiver: NotificationEntity
  on: NotificationEntity | null
  link: string | null
  theme: string | null
  date: string | null
  isProtected: boolean
  isPinned: boolean
  isImportant: boolean
  seenAt: string | null
  data: Record<string, unknown> | null
  readAt: string | null
  createdAt: string
  createdAtDiffLabel: string
  updatedAt: string
  deletedAt: string | null
}

export type NotificationQueryOptions = {
  receiverType?: string
  receiverId?: string | number
  unreadOnly?: boolean
  page?: number
  pageSize?: number
}

export type NotificationRecord = {
  id: number
  thread: string | null
  title: string | null
  content: string | null
  type: string
  owner_type: string | null
  owner_id: string | number | null
  receiver_type: string
  receiver_id: string | number
  on_type: string | null
  on_id: string | number | null
  link: string | null
  theme: string | null
  date: string | null
  is_protected: boolean
  is_pinned: boolean
  is_important: boolean
  seen_at: string | null
  read_at: string | null
  data: Record<string, unknown> | null
  created_at: string
  updated_at: string
  deleted_at: string | null
}

export type NotificationType = ActivityType | string

export type NotificationEntity = {
  id: string | number
  type: string
  name?: string
}
