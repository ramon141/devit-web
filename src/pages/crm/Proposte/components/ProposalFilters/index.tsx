import { cn } from '@/shared/lib/utils'
import DateRangeTextPicker from '@/components/fields/DateRangePicker/DateRangeTextPicker'
import { toggleBoxEndClass } from '@/shared/lib/toggleBox'
import { useTranslation } from 'react-i18next'
import { Checkbox } from '@/components/ui/form/checkbox'
import { Label } from '@/components/ui/form/label'
import SelectField from '@/components/fields/SelectField'
import { PersonSelect, PropertySelect } from '@/components/fields/RemoteSelects'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import BrokerCodeFilter from '@/components/fields/BrokerCodeFilter'
import { getProposalStatusOptions } from '@/pages/crm/Proposte/schemas/proposalSchema'
import { getRecordOrderOptions } from '@/shared/utils/record/recordOrderOptions'
import type { ProposalFiltersValues } from '@/pages/crm/Proposte/hooks/useProposalList'

type ProposalFiltersProps = {
  filters: ProposalFiltersValues
  onChange: (filters: ProposalFiltersValues) => void
}

function ProposalFilters({ filters, onChange }: ProposalFiltersProps) {
  const { t } = useTranslation('proposte')
  const { t: tCommon } = useTranslation('common')
  const financedOptions = [
    { value: 'true', label: t('filters.financedYes') },
    { value: 'false', label: t('filters.financedNo') },
  ]

  function update(patch: Partial<ProposalFiltersValues>) {
    onChange({ ...filters, ...patch })
  }

  return (
    <div className="grid w-full grid-cols-2 items-end gap-2 sm:grid-cols-4">
      <FormFieldWrapper id="proposte-status-filter" label={t('filters.statusLabel')}>
        <SelectField
          value={filters.status}
          onValueChange={(value) => update({ status: value })}
          options={getProposalStatusOptions(t)}
          placeholder={t('filters.all')}
        />
      </FormFieldWrapper>

      <FormFieldWrapper id="proposte-financed-filter" label={t('filters.financedLabel')}>
        <SelectField
          value={filters.financed}
          onValueChange={(value) => update({ financed: value })}
          options={financedOptions}
          placeholder={t('filters.all')}
        />
      </FormFieldWrapper>

      <FormFieldWrapper id="proposte-property-filter" label={t('filters.propertyLabel')}>
        <PropertySelect
          value={filters.propertyId}
          onValueChange={(value) => update({ propertyId: value })}
          placeholder={t('filters.all')}
        />
      </FormFieldWrapper>

      <FormFieldWrapper id="proposte-buyer-filter" label={t('filters.buyerLabel')}>
        <PersonSelect
          value={filters.buyerId}
          onValueChange={(value) => update({ buyerId: value })}
          placeholder={t('filters.all')}
        />
      </FormFieldWrapper>

      <BrokerCodeFilter
        id="proposte-broker-filter"
        value={filters.brokerCode}
        onChange={(value) => update({ brokerCode: value })}
      />

      <DateRangeTextPicker
        id="proposte-date-filter"
        label={t('filters.proposalDateFromLabel')}
        from={filters.proposalDateFrom}
        to={filters.proposalDateTo}
        onChange={(from, to) => update({ proposalDateFrom: from, proposalDateTo: to })}
      />

      <FormFieldWrapper id="proposte-order-filter" label={tCommon('recordOrderBy.label')}>
        <SelectField
          value={filters.orderBy}
          onValueChange={(value) => update({ orderBy: value as ProposalFiltersValues['orderBy'] })}
          options={getRecordOrderOptions(tCommon)}
          placeholder={tCommon('recordOrderBy.default')}
        />
      </FormFieldWrapper>

      <Label id="proposte-onlyMine-filter" className={cn(toggleBoxEndClass, 'col-span-2')}>
        <Checkbox
          checked={filters.onlyMine}
          onCheckedChange={(checked) => update({ onlyMine: checked === true })}
        />
        {t('filters.onlyMine')}
      </Label>
    </div>
  )
}

export default ProposalFilters
