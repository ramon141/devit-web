import { PlusIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/display/button'
import { PropertySelect } from '@/components/fields/RemoteSelects'
import RemovableRow from '@/components/list/RemovableRow'
import { useCalendarEventProperties } from '@/pages/crm/Agenda/hooks/form/useCalendarEventProperties'
import { PropertyBrokerChip } from '@/components/fields/BrokerChip'

type CalendarEventPropertiesManagerProps = {
  calendarEventId: string
}

function CalendarEventPropertiesManager({ calendarEventId }: CalendarEventPropertiesManagerProps) {
  const { t } = useTranslation('agenda')
  const { links, propertyId, setPropertyId, addProperty, removeProperty } =
    useCalendarEventProperties(calendarEventId)

  return (
    <div className="grid gap-3">
      <p className="text-sm font-medium">{t('agenda:propertiesManager.title')}</p>

      {links.map((link) => (
        <RemovableRow key={link.id} onRemove={() => link.id && removeProperty(link.id)}>
          <span className="text-sm">
            {link.property?.code} · {link.property?.title} · <PropertyBrokerChip property={link.property} />
          </span>
        </RemovableRow>
      ))}

      <div className="flex flex-wrap items-end gap-2">
        <div className="min-w-52 flex-1">
          <PropertySelect
            value={propertyId}
            onValueChange={setPropertyId}
            placeholder={t('agenda:propertiesManager.placeholder')}
            searchPlaceholder={t('agenda:propertiesManager.searchPlaceholder')}
          />
        </div>
        <Button type="button" className="h-10" onClick={addProperty}>
          <PlusIcon data-icon="inline-start" />
          {t('agenda:propertiesManager.add')}
        </Button>
      </div>
    </div>
  )
}

export default CalendarEventPropertiesManager
