import type { NotificationWithRelations } from '@/api/generated/models'
import { formatDate, toItalyTime } from '@/shared/utils/format/formatDate'

export type NotificationDayGroup = {
  day: string
  relative: 'today' | 'yesterday' | null
  items: NotificationWithRelations[]
}

function getRelativeDay(day: string): NotificationDayGroup['relative'] {
  const now = toItalyTime(new Date())

  if (day === formatDate(now.format('YYYY-MM-DD'))) return 'today'
  if (day === formatDate(now.subtract(1, 'day').format('YYYY-MM-DD'))) return 'yesterday'

  return null
}

// A lista já chega ordenada por data, então basta quebrar quando o dia muda
export function groupByDay(notifications: NotificationWithRelations[]) {
  const groups: NotificationDayGroup[] = []

  for (const notification of notifications) {
    const day = notification.createdAt
      ? formatDate(toItalyTime(notification.createdAt).format('YYYY-MM-DD'))
      : formatDate(null)
    const current = groups.at(-1)

    if (current?.day === day) {
      current.items.push(notification)
    } else {
      groups.push({ day, relative: getRelativeDay(day), items: [notification] })
    }
  }

  return groups
}
