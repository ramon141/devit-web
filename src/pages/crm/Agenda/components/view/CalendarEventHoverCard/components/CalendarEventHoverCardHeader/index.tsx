import type { ReactNode } from 'react'
import dayjs from 'dayjs'
import { useTranslation } from 'react-i18next'
import type { CalendarEventWithRelations } from '@/api/generated/models'
import {
  getEventColor,
  getEventUser,
  getReadableTextColor,
} from '@/pages/crm/Agenda/utils/eventColors'
import { formatDate } from '@/shared/utils/format/formatDate'

const FALLBACK_COLOR = '#9ca3af'

type CalendarEventHoverCardHeaderProps = {
  event: CalendarEventWithRelations
  children: ReactNode
}

// Topo preenchido com a cor do usuário; sem cor cadastrada, usa a do compromisso
function CalendarEventHoverCardHeader({ event, children }: CalendarEventHoverCardHeaderProps) {
  const { t } = useTranslation('agenda')
  const user = getEventUser(event)
  const color = user?.calendarColor || getEventColor(event) || FALLBACK_COLOR

  return (
    <div
      className="grid gap-3 p-4 [print-color-adjust:exact]"
      style={{ backgroundColor: color, color: getReadableTextColor(color) }}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          {user?.fullName && (
            <>
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-sm font-bold text-foreground">
                {user.fullName.charAt(0).toUpperCase()}
              </span>

              <span className="truncate text-sm font-semibold">{user.fullName}</span>
            </>
          )}
        </div>

        {children}
      </div>

      <div className="min-w-0">
        <p className="truncate text-lg leading-tight font-semibold">{event.title}</p>

        <p className="text-sm">
          {t('agenda:hoverCard.timeRange', {
            date: formatDate(event.startAt),
            start: dayjs(event.startAt).format('HH:mm'),
            end: dayjs(event.endAt).format('HH:mm'),
          })}
        </p>
      </div>
    </div>
  )
}

export default CalendarEventHoverCardHeader
