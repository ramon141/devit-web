import { toggleBoxEndClass } from '@/shared/lib/toggleBox'
import { useTranslation } from 'react-i18next'
import { cn } from '@/shared/lib/utils'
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

// Colunas pela largura do conteúdo, porque o menu lateral reduz o espaço
const GRID_CLASS = '@md:grid-cols-2 @xl:grid-cols-3'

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
    <div className="@container w-full">
      <div className={cn('grid w-full grid-cols-1 items-end gap-3', GRID_CLASS)}>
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
        className="@md:col-span-2 @xl:col-span-1"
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

      <div id="leads-property-filter" className="@md:col-span-2">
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
        className={cn(toggleBoxEndClass, '@md:col-span-2 @xl:col-span-1')}
      >
        <Checkbox
          checked={filters.onlyMine}
          onCheckedChange={(checked) => update({ onlyMine: checked === true, assignedToId: '' })}
        />
        {t('leads.filters.onlyMine')}
      </label>
      </div>
    </div>
  )
}

export default LeadFilters
