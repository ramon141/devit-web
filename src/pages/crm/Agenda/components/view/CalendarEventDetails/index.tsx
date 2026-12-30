import { useTranslation } from 'react-i18next'
import dayjs from 'dayjs'
import type { CalendarEventWithRelations } from '@/api/generated/models'
import EventTypeBadge from '@/pages/crm/Agenda/components/view/CalendarEventDetails/components/EventTypeBadge'
import EventInfoRows from '@/pages/crm/Agenda/components/view/CalendarEventDetails/components/EventInfoRows'
import EventProperties from '@/pages/crm/Agenda/components/view/CalendarEventDetails/components/EventProperties'
import { formatDate, formatDateTime } from '@/shared/utils/format/formatDate'

type CalendarEventDetailsProps = {
  event: CalendarEventWithRelations
  // o card de hover já mostra o horário no topo
  hideTime?: boolean
}

function CalendarEventDetails({ event, hideTime }: CalendarEventDetailsProps) {
  const { t } = useTranslation('agenda')

  return (
    <div className="grid w-full gap-3">
      <EventTypeBadge event={event} />

      {!hideTime && (
        <p className="text-base font-semibold">
          {t('agenda:hoverCard.timeRange', {
            date: formatDate(event.startAt),
            start: dayjs(event.startAt).format('HH:mm'),
            end: dayjs(event.endAt).format('HH:mm'),
          })}
        </p>
      )}

      <EventInfoRows event={event} />

      <EventProperties eventId={event.id} />

      {event.description ? (
        <div className="rounded-xl bg-muted/50 p-3 text-sm whitespace-pre-wrap">
          {event.description}
        </div>
      ) : (
        <p className="text-sm italic text-muted-foreground">
          {t('agenda:hoverCard.noDescription')}
        </p>
      )}

      <p className="border-t pt-2 text-right text-xs text-muted-foreground">
        <span className="font-semibold">{t('agenda:hoverCard.createdByLabel')}</span>{' '}
        {event.createdBy?.fullName ?? '—'} {t('agenda:hoverCard.createdAtConnector')}{' '}
        {formatDateTime(event.createdAt)}
      </p>
    </div>
  )
}

export default CalendarEventDetails
