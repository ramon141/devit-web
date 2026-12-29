import { cn } from '@/shared/lib/utils'
import DateRangeTextPicker from '@/components/fields/DateRangePicker/DateRangeTextPicker'
import { toggleBoxEndClass } from '@/shared/lib/toggleBox'
import { useTranslation } from 'react-i18next'
import type { TFunction } from 'i18next'
import { Checkbox } from '@/components/ui/form/checkbox'
import { Label } from '@/components/ui/form/label'
import SelectField from '@/components/fields/SelectField'
import { PersonSelect } from '@/components/fields/RemoteSelects'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import BrokerCodeFilter from '@/components/fields/BrokerCodeFilter'
import { getRentalSituationOptions } from '@/pages/Operazioni/Locazioni/schemas/rentalContractSchema'
import { getRecordOrderOptions } from '@/shared/utils/record/recordOrderOptions'
import type { RentalContractFiltersValues } from '@/pages/Operazioni/Locazioni/hooks/useRentalContractList'

type RentalFiltersProps = {
  filters: RentalContractFiltersValues
  onChange: (filters: RentalContractFiltersValues) => void
}

function RentalFilters({ filters, onChange }: RentalFiltersProps) {
  const { t } = useTranslation('operazioni')
  const { t: tCommon } = useTranslation('common')
  function update(patch: Partial<RentalContractFiltersValues>) {
    onChange({ ...filters, ...patch })
  }

  return (
    <div className="@container w-full">
      <div className="grid grid-cols-2 items-end gap-2 @lg:grid-cols-3 @4xl:grid-cols-4">
        <FormFieldWrapper id="locazioni-situation-filter" label={t('locazioni.filters.situationLabel')}>
          <SelectField
            value={filters.situation}
            onValueChange={(value) => update({ situation: value })}
            options={getRentalSituationOptions(t as TFunction)}
            placeholder={t('locazioni.filters.all')}
          />
        </FormFieldWrapper>

        <FormFieldWrapper id="locazioni-owner-filter" label={t('locazioni.filters.ownerLabel')}>
          <PersonSelect
            value={filters.ownerId}
            onValueChange={(value) => update({ ownerId: value })}
            placeholder={t('locazioni.filters.all')}
          />
        </FormFieldWrapper>

        <FormFieldWrapper id="locazioni-tenant-filter" label={t('locazioni.filters.tenantLabel')}>
          <PersonSelect
            value={filters.tenantId}
            onValueChange={(value) => update({ tenantId: value })}
            placeholder={t('locazioni.filters.all')}
          />
        </FormFieldWrapper>

        <BrokerCodeFilter
          id="locazioni-broker-filter"
          value={filters.brokerCode}
          onChange={(value) => update({ brokerCode: value })}
        />

        {/* Período ocupa a linha inteira: a máscara das datas não cabe em uma coluna */}
        <div className="col-span-2 grid grid-cols-2 gap-2 @lg:order-last @lg:col-span-3 @4xl:col-span-4">
          <DateRangeTextPicker
            id="locazioni-stipulaDate-filter"
            label={t('locazioni.filters.stipulaDateFromLabel')}
            from={filters.stipulaDateFrom}
            to={filters.stipulaDateTo}
            onChange={(from, to) => update({ stipulaDateFrom: from, stipulaDateTo: to })}
          />

          <DateRangeTextPicker
            id="locazioni-startDate-filter"
            label={t('locazioni.filters.startDateFromLabel')}
            from={filters.startDateFrom}
            to={filters.startDateTo}
            onChange={(from, to) => update({ startDateFrom: from, startDateTo: to })}
          />
        </div>

        <FormFieldWrapper id="locazioni-order-filter" label={tCommon('recordOrderBy.label')}>
          <SelectField
            value={filters.orderBy}
            onValueChange={(value) => update({ orderBy: value as RentalContractFiltersValues['orderBy'] })}
            options={getRecordOrderOptions(tCommon)}
            placeholder={tCommon('recordOrderBy.default')}
          />
        </FormFieldWrapper>

        <Label
          id="locazioni-onlyMine-filter"
          className={cn(toggleBoxEndClass, 'col-span-2 @lg:col-span-1 @4xl:col-span-3')}
        >
          <Checkbox
            checked={filters.onlyMine}
            onCheckedChange={(checked) => update({ onlyMine: checked === true })}
          />
          {t('locazioni.filters.onlyMine')}
        </Label>
      </div>
    </div>
  )
}

export default RentalFilters
