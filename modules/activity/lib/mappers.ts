/**
 * CATALYST - Activity Record Mappers
 */

import type {
  Activity,
  ActivityEntity,
  ActivityRecord,
  Notification,
  NotificationRecord,
} from "@/modules/activity/types"
import { ActivityType } from "@/modules/activity/constants"
import { formatDateLabel, formatRelativeTime } from "@/lib/dates"

function getEntityFromData(
  data: Record<string, unknown> | null,
  key: "owner" | "on"
): Partial<ActivityEntity> | null {
  if (!data) return null
  const maybe = data[key]
  if (!maybe || typeof maybe !== "object") return null
  return maybe as Partial<ActivityEntity>
}

function getEntityLabel(entityType: string, entityId: string | number) {
  return `${entityType} ${entityId}`
}

export function mapActivityRecord(record: ActivityRecord): Activity {
  const data = record.data ?? null
  const onOverrides = getEntityFromData(data, "on")
  const ownerOverrides = getEntityFromData(data, "owner")

  const on = record.on_type && record.on_id !== null
    ? {
        id: record.on_id,
        type: record.on_type,
        name:
          (typeof onOverrides?.name === "string" && onOverrides.name) ||
          getEntityLabel(record.on_type, record.on_id),
        avatar: typeof onOverrides?.avatar === "string" ? onOverrides.avatar : null,
        url: typeof onOverrides?.url === "string" ? onOverrides.url : null,
      }
    : null

  const owner = record.owner_type && record.owner_id !== null
    ? {
        id: record.owner_id,
        type: record.owner_type,
        name:
          (typeof ownerOverrides?.name === "string" && ownerOverrides.name) ||
          getEntityLabel(record.owner_type, record.owner_id),
        avatar: typeof ownerOverrides?.avatar === "string" ? ownerOverrides.avatar : null,
        url: typeof ownerOverrides?.url === "string" ? ownerOverrides.url : null,
      }
    : null

  const resolvedActivity = Object.values(ActivityType).includes(record.activity as ActivityType)
    ? (record.activity as ActivityType)
    : ActivityType.CUSTOM

  return {
    id: record.id,
    thread: record.thread,
    title: record.title,
    content: record.content,
    type: record.type,
    activity: resolvedActivity,
    owner,
    on,
    link: record.link,
    priority: record.priority,
    attachments: record.attachments ?? null,
    theme: record.theme,
    date: record.date,
    isProtected: record.is_protected,
    isPinned: record.is_pinned,
    isImportant: record.is_important,
    seenAt: record.seen_at,
    readAt: record.read_at,
    doneAt: record.done_at,
    data,
    createdAt: record.created_at,
    createdAtLabel: formatDateLabel(record.created_at),
    createdAtDiffLabel: formatRelativeTime(record.created_at),
    updatedAt: record.updated_at,
    deletedAt: record.deleted_at,
  }
}

export function mapNotificationRecord(record: NotificationRecord): Notification {
  return {
    id: record.id,
    thread: record.thread,
    title: record.title,
    content: record.content,
    type: record.type,
    owner:
      record.owner_type && record.owner_id !== null
        ? {
            id: record.owner_id,
            type: record.owner_type,
            name: getEntityLabel(record.owner_type, record.owner_id),
          }
        : null,
    receiver: {
      id: record.receiver_id,
      type: record.receiver_type,
      name: getEntityLabel(record.receiver_type, record.receiver_id),
    },
    on:
      record.on_type && record.on_id !== null
        ? {
            id: record.on_id,
            type: record.on_type,
            name: getEntityLabel(record.on_type, record.on_id),
          }
        : null,
    link: record.link,
    theme: record.theme,
    date: record.date,
    isProtected: record.is_protected,
    isPinned: record.is_pinned,
    isImportant: record.is_important,
    seenAt: record.seen_at ?? null,
    readAt: record.read_at ?? null,
    data: record.data ?? null,
    createdAt: record.created_at,
    createdAtDiffLabel: formatRelativeTime(record.created_at),
    updatedAt: record.updated_at,
    deletedAt: record.deleted_at,
  }
}
