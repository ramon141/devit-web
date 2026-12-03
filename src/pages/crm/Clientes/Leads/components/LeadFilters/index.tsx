import { filterPanelClass } from '@/shared/lib/filterPanel'
import { toggleBoxEndClass } from '@/shared/lib/toggleBox'
import { SearchIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Input } from '@/components/ui/form/input'
import { Checkbox } from '@/components/ui/form/checkbox'
import SelectField from '@/components/fields/SelectField'
import SearchableSelect from '@/components/fields/SearchableSelect'
import MultiSelectField from '@/components/fields/MultiSelectField'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import { useUserControllerFind } from '@/api/generated/api'
import {
  getLeadRequestTypeOptions,
  getLeadSourceOptions,
} from '@/pages/crm/Clientes/Leads/schemas/leadSchema'
import { useLeadPropertyInterestOptions } from '@/pages/crm/Clientes/Leads/hooks/useLeadPropertyInterestOptions'
import type { LeadBoardFilters } from '@/pages/crm/Clientes/Leads/hooks/useLeadBoard'

type LeadFiltersProps = {
  filters: LeadBoardFilters
  onChange: (filters: LeadBoardFilters) => void
}

function LeadFilters({ filters, onChange }: LeadFiltersProps) {
  const { t } = useTranslation('clientes')
  const { data: users } = useUserControllerFind({ filter: {order: ['fullName ASC']} })
  const propertyInterest = useLeadPropertyInterestOptions()
  const userOptions = (users ?? []).map((user) => ({ value: user.id ?? '', label: user.fullName }))

  function update(patch: Partial<LeadBoardFilters>) {
    onChange({ ...filters, ...patch })
  }

  return (
    <div className={`mb-4 grid w-full grid-cols-1 items-end gap-3 sm:grid-cols-2 lg:grid-cols-4 ${filterPanelClass}`}>
      <FormFieldWrapper id="leads-search-filter" label={t('common:listToolbar.searchLabel')}>
        <div className="relative">
          <SearchIcon className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder={t('leads.filters.searchPlaceholder')}
            value={filters.search}
            onChange={(event) => update({ search: event.target.value })}
          />
        </div>
      </FormFieldWrapper>

      <FormFieldWrapper id="leads-source-filter" label={t('leads.filters.sourcePlaceholder')}>
        <SelectField
          value={filters.source}
          onValueChange={(value) => update({ source: value })}
          options={getLeadSourceOptions(t)}
          placeholder={t('leads.filters.sourcePlaceholder')}
        />
      </FormFieldWrapper>

      <FormFieldWrapper id="leads-requestType-filter" label={t('leads.filters.requestTypePlaceholder')}>
        <SelectField
          value={filters.requestType}
          onValueChange={(value) => update({ requestType: value })}
          options={getLeadRequestTypeOptions(t)}
          placeholder={t('leads.filters.requestTypePlaceholder')}
        />
      </FormFieldWrapper>

      <FormFieldWrapper
        id="leads-assignedTo-filter"
        label={t('leads.filters.assignedToPlaceholder')}
        disabledReason={filters.onlyMine ? t('leads.filters.assignedToDisabledReason') : undefined}
      >
        <SearchableSelect
          value={filters.assignedToId}
          onValueChange={(value) => update({ assignedToId: value, onlyMine: false })}
          options={userOptions}
          placeholder={t('leads.filters.assignedToPlaceholder')}
          disabled={filters.onlyMine}
        />
      </FormFieldWrapper>

      <div id="leads-property-filter" className="sm:col-span-2 lg:col-span-3">
        <MultiSelectField
          label={t('leads.filters.propertyPlaceholder')}
          values={filters.propertyIds}
          onChange={(values) => update({ propertyIds: values })}
          options={propertyInterest.options}
          placeholder={t('leads.filters.propertyPlaceholder')}
          isLoading={propertyInterest.isLoading}
        />
      </div>

      <label
        id="leads-onlyMine-filter"
        className={toggleBoxEndClass}
      >
        <Checkbox
          checked={filters.onlyMine}
          onCheckedChange={(checked) => update({ onlyMine: checked === true, assignedToId: '' })}
        />
        {t('leads.filters.onlyMine')}
      </label>
    </div>
  )
}

export default LeadFilters
