/**
 * CATALYST - Activity Module Constants
 */

export enum ActivityType {
  CREATED = "created",
  UPDATED = "updated",
  DELETED = "deleted",
  RESTORED = "restored",
  COMMENT = "comment",
  STATUS_CHANGE = "status_change",
  ASSIGNMENT = "assignment",
  ATTACHMENT = "attachment",
  MENTION = "mention",
  CUSTOM = "custom",
}

export type ActivityTypeConfig = {
  type: ActivityType
  label: string
  icon: string
  color: string
}

export const activityTypeConfigs: Record<ActivityType, ActivityTypeConfig> = {
  [ActivityType.CREATED]: {
    type: ActivityType.CREATED,
    label: "Created",
    icon: "plus",
    color: "text-emerald-600",
  },
  [ActivityType.UPDATED]: {
    type: ActivityType.UPDATED,
    label: "Updated",
    icon: "pencil",
    color: "text-blue-600",
  },
  [ActivityType.DELETED]: {
    type: ActivityType.DELETED,
    label: "Deleted",
    icon: "trash",
    color: "text-rose-600",
  },
  [ActivityType.RESTORED]: {
    type: ActivityType.RESTORED,
    label: "Restored",
    icon: "rotate-ccw",
    color: "text-amber-600",
  },
  [ActivityType.COMMENT]: {
    type: ActivityType.COMMENT,
    label: "Comment",
    icon: "message-square",
    color: "text-violet-600",
  },
  [ActivityType.STATUS_CHANGE]: {
    type: ActivityType.STATUS_CHANGE,
    label: "Status",
    icon: "toggle-right",
    color: "text-indigo-600",
  },
  [ActivityType.ASSIGNMENT]: {
    type: ActivityType.ASSIGNMENT,
    label: "Assigned",
    icon: "user-plus",
    color: "text-cyan-600",
  },
  [ActivityType.ATTACHMENT]: {
    type: ActivityType.ATTACHMENT,
    label: "Attachment",
    icon: "paperclip",
    color: "text-slate-600",
  },
  [ActivityType.MENTION]: {
    type: ActivityType.MENTION,
    label: "Mention",
    icon: "at-sign",
    color: "text-fuchsia-600",
  },
  [ActivityType.CUSTOM]: {
    type: ActivityType.CUSTOM,
    label: "Custom",
    icon: "sparkles",
    color: "text-slate-600",
  },
}
