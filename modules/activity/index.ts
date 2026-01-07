/**
 * CATALYST - Activity Module Public API
 */

export { ActivityFeed } from "@/modules/activity/components/activity-feed"
export { ActivityItem } from "@/modules/activity/components/activity-item"
export { NotificationBell } from "@/modules/activity/components/notification-bell"
export { NotificationItem } from "@/modules/activity/components/notification-item"
export { NotificationPanel } from "@/modules/activity/components/notification-panel"

export { ActivityType, activityTypeConfigs } from "@/modules/activity/constants"
export type { ActivityTypeConfig } from "@/modules/activity/constants"

export { useActivities } from "@/modules/activity/hooks/use-activities"
export { useNotifications } from "@/modules/activity/hooks/use-notifications"

export { createActivityService } from "@/modules/activity/services/activity-service"
export { createNotificationService } from "@/modules/activity/services/notification-service"

export type {
  Activity,
  ActivityEntity,
  ActivityEntityId,
  ActivityLogParams,
  ActivityQueryOptions,
  Notification,
  NotificationQueryOptions,
  NotificationType,
} from "@/modules/activity/types"
