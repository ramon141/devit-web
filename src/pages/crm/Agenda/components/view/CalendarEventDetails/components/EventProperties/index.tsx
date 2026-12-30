import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { Building2 } from 'lucide-react'
import { useCalendarEventPropertyControllerFind } from '@/api/generated/api'
import { PropertyBrokerChip } from '@/components/fields/BrokerChip'
import DetailRow from '@/pages/crm/Agenda/components/view/CalendarEventDetails/components/DetailRow'
import { linkClass } from '@/pages/crm/Agenda/components/view/CalendarEventDetails/linkClass'
import { CRM_BASE_PATH } from '@/shared/lib/crmBasePath'

function EventProperties({ eventId }: { eventId?: string }) {
  const { t } = useTranslation('agenda')

  const { data: links } = useCalendarEventPropertyControllerFind(
    {
      filter: {
        where: { calendarEventId: eventId ?? '' },
        include: [{ relation: 'property', scope: { include: [{ relation: 'responsibleBroker' }] } }],
      },
    },
    { query: { enabled: !!eventId } }
  )

  return (
    <DetailRow icon={Building2} label={t('agenda:hoverCard.propertiesLabel')}>
      {!links?.length && '—'}

      {links?.map((link) => (
        <div key={link.id} className="grid justify-items-start gap-1">
          <Link to={`${CRM_BASE_PATH}/proprieta/${link.propertyId}`} className={linkClass}>
            {t('agenda:hoverCard.refLabel')} {link.property?.code} - {link.property?.title}
          </Link>

          <PropertyBrokerChip property={link.property} />
        </div>
      ))}
    </DetailRow>
  )
}

export default EventProperties
