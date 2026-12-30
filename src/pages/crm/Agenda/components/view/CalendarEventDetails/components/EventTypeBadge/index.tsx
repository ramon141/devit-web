import { useTranslation } from 'react-i18next'
import type { CalendarEventWithRelations } from '@/api/generated/models'
import { getEventTypeOptions } from '@/pages/crm/Agenda/schemas/calendarEventSchema'
import { getEventColor } from '@/pages/crm/Agenda/utils/eventColors'
import { getOptionLabel } from '@/shared/utils/convert/getOptionLabel'

function EventTypeBadge({ event }: { event: CalendarEventWithRelations }) {
  const { t } = useTranslation('agenda')
  const color = getEventColor(event)

  return (
    <span
      className="inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold text-foreground"
      style={{ backgroundColor: `color-mix(in srgb, ${color} 18%, white)` }}
    >
      <span className="size-2.5 rounded-full" style={{ backgroundColor: color }} />

      {getOptionLabel(getEventTypeOptions(t), event.type)}
    </span>
  )
}

export default EventTypeBadge
