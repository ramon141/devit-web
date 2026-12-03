import { PlusIcon } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/display/button'
import SearchableSelect from '@/components/fields/SearchableSelect'
import RemovableRow from '@/components/list/RemovableRow'
import { usePropertySearchOptions } from '@/shared/hooks/search/usePropertySearchOptions'
import type { DraftProperty } from '@/pages/crm/Agenda/hooks/form/useCalendarEventDraft'

type CalendarEventPropertiesDraftManagerProps = {
  properties: DraftProperty[]
  onAdd: (property: DraftProperty) => void
  onRemove: (propertyId: string) => void
}

function CalendarEventPropertiesDraftManager({
  properties,
  onAdd,
  onRemove,
}: CalendarEventPropertiesDraftManagerProps) {
  const { t } = useTranslation('agenda')
  const [propertyId, setPropertyId] = useState('')
  const { options, properties: knownProperties, isLoading, setSearch } = usePropertySearchOptions(propertyId)

  function handleAdd() {
    const property = knownProperties.find((item) => item.id === propertyId)
    if (!property?.id) return

    onAdd({ propertyId: property.id, code: property.code, title: property.title })
    setPropertyId('')
  }

  return (
    <div className="grid gap-3">
      <p className="text-sm font-medium">{t('agenda:propertiesManager.title')}</p>

      {properties.map((property) => (
        <RemovableRow key={property.propertyId} onRemove={() => onRemove(property.propertyId)}>
          <span className="text-sm">
            {property.code} · {property.title}
          </span>
        </RemovableRow>
      ))}

      <div className="flex flex-wrap items-end gap-2">
        <div className="min-w-52 flex-1">
          <SearchableSelect
            label={t('agenda:propertiesManager.label')}
            value={propertyId}
            onValueChange={setPropertyId}
            options={options}
            isLoading={isLoading}
            onSearchChange={setSearch}
            placeholder={t('agenda:propertiesManager.placeholder')}
            searchPlaceholder={t('agenda:propertiesManager.searchPlaceholder')}
          />
        </div>
        <Button type="button" className="h-10" onClick={handleAdd}>
          <PlusIcon data-icon="inline-start" />
          {t('agenda:propertiesManager.add')}
        </Button>
      </div>
    </div>
  )
}

export default CalendarEventPropertiesDraftManager
