/**
 * CATALYST - Activity Icon Helpers
 */

import type { ComponentType } from "react"
import {
  ActivityIcon,
  AtSignIcon,
  MessageSquareIcon,
  PaperclipIcon,
  PencilIcon,
  PlusIcon,
  RotateCcwIcon,
  SparklesIcon,
  ToggleRightIcon,
  TrashIcon,
  UserPlusIcon,
} from "lucide-react"

const activityIconMap: Record<string, ComponentType<{ className?: string }>> = {
  plus: PlusIcon,
  pencil: PencilIcon,
  trash: TrashIcon,
  "rotate-ccw": RotateCcwIcon,
  "message-square": MessageSquareIcon,
  "toggle-right": ToggleRightIcon,
  "user-plus": UserPlusIcon,
  paperclip: PaperclipIcon,
  "at-sign": AtSignIcon,
  sparkles: SparklesIcon,
}

export function getActivityIcon(name?: string) {
  if (!name) return ActivityIcon
  return activityIconMap[name] ?? ActivityIcon
}
