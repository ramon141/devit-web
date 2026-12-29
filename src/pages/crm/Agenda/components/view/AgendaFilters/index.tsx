import { filterPanelClass } from '@/shared/lib/filterPanel'
import { toggleBoxClass } from '@/shared/lib/toggleBox'
import { cn } from '@/shared/lib/utils'
import { useTranslation } from 'react-i18next'
import { Input } from '@/components/ui/form/input'
import { Checkbox } from '@/components/ui/form/checkbox'
import SearchableSelect from '@/components/fields/SearchableSelect'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import MultiSelectField from '@/components/fields/MultiSelectField'
import GoToDateField from '@/pages/crm/Agenda/components/view/GoToDateField'
import { useUserControllerFind } from '@/api/generated/api'
import { getEventTypeOptions } from '@/pages/crm/Agenda/schemas/calendarEventSchema'
import type { CalendarEventFilters } from '@/pages/crm/Agenda/hooks/useCalendarEventList'

type AgendaFiltersProps = {
  filters: CalendarEventFilters
  onChange: (filters: CalendarEventFilters) => void
  onGoToDate: (date: string) => void
  onClearDate: () => void
}

function AgendaFilters({
  filters,
  onChange,
  onGoToDate,
  onClearDate,
}: AgendaFiltersProps) {
  const { t } = useTranslation('agenda')
  const { data: users } = useUserControllerFind()
  const userOptions = (users ?? []).map((user) => ({ value: user.id ?? '', label: user.fullName }))

  function update(patch: Partial<CalendarEventFilters>) {
    onChange({ ...filters, ...patch })
  }

  return (
    <div
      className={cn('mb-3 grid grid-cols-1 items-end gap-3 sm:grid-cols-2 xl:grid-cols-4', filterPanelClass)}
    >
      <FormFieldWrapper label={t('agenda:filters.search')} htmlFor="agenda-search-filter">
        <Input
          id="agenda-search-filter"
          placeholder={t('agenda:filters.searchPlaceholder')}
          value={filters.search}
          onChange={(event) => update({ search: event.target.value })}
        />
      </FormFieldWrapper>

      <GoToDateField onGoToDate={onGoToDate} onClear={onClearDate} />

      <FormFieldWrapper
        id="agenda-type-filter"
        label={t('agenda:filters.type')}
        disabledReason={filters.onlyCalls ? t('agenda:filters.typeDisabledReason') : undefined}
      >
        <SearchableSelect
          value={filters.type}
          onValueChange={(value) => update({ type: value })}
          options={getEventTypeOptions(t)}
          placeholder={t('agenda:filters.typePlaceholder')}
          disabled={filters.onlyCalls}
        />
      </FormFieldWrapper>

      <FormFieldWrapper id="agenda-onlyCalls-filter" label={t('agenda:filters.calls')}>
        <label className={cn(toggleBoxClass, 'h-10')}>
          <Checkbox
            checked={filters.onlyCalls}
            onCheckedChange={(checked) => update({ onlyCalls: checked === true, type: '' })}
          />
          {t('agenda:filters.onlyCalls')}
        </label>
      </FormFieldWrapper>

      <div id="agenda-visibleUsers-filter" className="sm:col-span-2 xl:col-span-4">
        <MultiSelectField
          label={t('agenda:filters.visibleUsers')}
          placeholder={t('agenda:filters.visibleUsersPlaceholder')}
          options={userOptions}
          values={filters.visibleUserIds}
          onChange={(visibleUserIds) => update({ visibleUserIds })}
        />
      </div>
    </div>
  )
}

export default AgendaFilters
