/**
 * CATALYST - Activity Date Helpers
 */

const shortDateFormatter = new Intl.DateTimeFormat("en-US", {
  day: "2-digit",
  month: "short",
  year: "2-digit",
})

const fullDateFormatter = new Intl.DateTimeFormat("en-US", {
  day: "2-digit",
  month: "short",
  year: "numeric",
})

const relativeFormatter = new Intl.RelativeTimeFormat("en-US", {
  numeric: "auto",
})

function toDate(value: string | Date) {
  return value instanceof Date ? value : new Date(value)
}

export function formatDateLabel(value: string | Date): string {
  return shortDateFormatter.format(toDate(value))
}

export function formatFullDate(value: string | Date): string {
  return fullDateFormatter.format(toDate(value))
}

export function formatRelativeTime(value: string | Date): string {
  const date = toDate(value)
  const diffMs = date.getTime() - Date.now()
  const diffSeconds = Math.round(diffMs / 1000)
  const diffMinutes = Math.round(diffSeconds / 60)
  const diffHours = Math.round(diffMinutes / 60)
  const diffDays = Math.round(diffHours / 24)
  const diffWeeks = Math.round(diffDays / 7)
  const diffMonths = Math.round(diffDays / 30)
  const diffYears = Math.round(diffDays / 365)

  if (Math.abs(diffSeconds) < 60) return relativeFormatter.format(diffSeconds, "second")
  if (Math.abs(diffMinutes) < 60) return relativeFormatter.format(diffMinutes, "minute")
  if (Math.abs(diffHours) < 24) return relativeFormatter.format(diffHours, "hour")
  if (Math.abs(diffDays) < 7) return relativeFormatter.format(diffDays, "day")
  if (Math.abs(diffWeeks) < 5) return relativeFormatter.format(diffWeeks, "week")
  if (Math.abs(diffMonths) < 12) return relativeFormatter.format(diffMonths, "month")
  return relativeFormatter.format(diffYears, "year")
}

export function getDateGroupLabel(value: string | Date): string {
  const date = toDate(value)
  const now = new Date()
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const startOfYesterday = new Date(startOfToday)
  startOfYesterday.setDate(startOfYesterday.getDate() - 1)

  if (date >= startOfToday) return "Today"
  if (date >= startOfYesterday) return "Yesterday"

  const weekStart = new Date(startOfToday)
  weekStart.setDate(weekStart.getDate() - 7)
  if (date >= weekStart) return "This Week"

  return "Older"
}
