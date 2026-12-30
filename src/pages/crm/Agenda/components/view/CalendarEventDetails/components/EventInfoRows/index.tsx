import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { KeyRound, MapPin, Megaphone, UserRound } from 'lucide-react'
import type { CalendarEventWithRelations } from '@/api/generated/models'
import DetailRow from '@/pages/crm/Agenda/components/view/CalendarEventDetails/components/DetailRow'
import { linkClass } from '@/pages/crm/Agenda/components/view/CalendarEventDetails/linkClass'
import { getEventOriginOptions } from '@/pages/crm/Agenda/schemas/calendarEventSchema'
import { getOptionLabel } from '@/shared/utils/convert/getOptionLabel'
import { CRM_BASE_PATH } from '@/shared/lib/crmBasePath'

function EventInfoRows({ event }: { event: CalendarEventWithRelations }) {
  const { t } = useTranslation('agenda')
  const { lead, place, origin, owner } = event

  return (
    <>
      <DetailRow icon={UserRound} label={t('agenda:hoverCard.clientLabel')}>
        {lead?.id ? (
          <Link to={`${CRM_BASE_PATH}/clienti/${lead.id}`} className={linkClass}>
            {lead.externalId ? `${lead.externalId} - ` : ''}
            {lead.name}
          </Link>
        ) : (
          '—'
        )}
      </DetailRow>

      {owner?.name && (
        <DetailRow icon={KeyRound} label={t('agenda:formFields.owner')}>
          {owner.name}
        </DetailRow>
      )}

      {place && (
        <DetailRow icon={MapPin} label={t('agenda:formFields.place')}>
          {place}
        </DetailRow>
      )}

      {origin && (
        <DetailRow icon={Megaphone} label={t('agenda:formFields.origin')}>
          {getOptionLabel(getEventOriginOptions(t), origin)}
        </DetailRow>
      )}
    </>
  )
}

export default EventInfoRows
