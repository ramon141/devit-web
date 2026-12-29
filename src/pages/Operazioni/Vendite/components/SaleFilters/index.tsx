import { cn } from '@/shared/lib/utils'
import DateRangeTextPicker from '@/components/fields/DateRangePicker/DateRangeTextPicker'
import { toggleBoxEndClass } from '@/shared/lib/toggleBox'
import type { TFunction } from 'i18next'
import { useTranslation } from 'react-i18next'
import { Checkbox } from '@/components/ui/form/checkbox'
import { Label } from '@/components/ui/form/label'
import SelectField from '@/components/fields/SelectField'
import { PersonSelect } from '@/components/fields/RemoteSelects'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import BrokerCodeFilter from '@/components/fields/BrokerCodeFilter'
import { getSaleStatusOptions } from '@/pages/Operazioni/Vendite/schemas/saleSchema'
import { getRecordOrderOptions } from '@/shared/utils/record/recordOrderOptions'
import type { SaleFiltersValues } from '@/pages/Operazioni/Vendite/hooks/useSaleList'

type SaleFiltersProps = {
  filters: SaleFiltersValues
  onChange: (filters: SaleFiltersValues) => void
}

function SaleFilters({ filters, onChange }: SaleFiltersProps) {
  const { t } = useTranslation('operazioni')
  const { t: tCommon } = useTranslation('common')

  function update(patch: Partial<SaleFiltersValues>) {
    onChange({ ...filters, ...patch })
  }

  return (
    <div className="@container w-full">
      <div className="grid grid-cols-2 items-end gap-2 @lg:grid-cols-3 @4xl:grid-cols-4">
        <FormFieldWrapper id="vendite-status-filter" label={t('vendite.filters.statusLabel')}>
          <SelectField
            value={filters.status}
            onValueChange={(value) => update({ status: value })}
            options={getSaleStatusOptions(t as TFunction)}
            placeholder={t('vendite.filters.all')}
          />
        </FormFieldWrapper>

        <FormFieldWrapper id="vendite-seller-filter" label={t('vendite.filters.sellerLabel')}>
          <PersonSelect
            value={filters.sellerId}
            onValueChange={(value) => update({ sellerId: value })}
            placeholder={t('vendite.filters.all')}
          />
        </FormFieldWrapper>

        <FormFieldWrapper id="vendite-buyer-filter" label={t('vendite.filters.buyerLabel')}>
          <PersonSelect
            value={filters.buyerId}
            onValueChange={(value) => update({ buyerId: value })}
            placeholder={t('vendite.filters.all')}
          />
        </FormFieldWrapper>

        <BrokerCodeFilter
          id="vendite-broker-filter"
          value={filters.brokerCode}
          onChange={(value) => update({ brokerCode: value })}
        />

        <div className="col-span-2">
          <DateRangeTextPicker
            id="vendite-saleDate-filter"
            label={t('vendite.filters.saleDateFromLabel')}
            from={filters.saleDateFrom}
            to={filters.saleDateTo}
            onChange={(from, to) => update({ saleDateFrom: from, saleDateTo: to })}
          />
        </div>

        <FormFieldWrapper id="vendite-order-filter" label={tCommon('recordOrderBy.label')}>
          <SelectField
            value={filters.orderBy}
            onValueChange={(value) => update({ orderBy: value as SaleFiltersValues['orderBy'] })}
            options={getRecordOrderOptions(tCommon)}
            placeholder={tCommon('recordOrderBy.default')}
          />
        </FormFieldWrapper>

        <Label id="vendite-onlyMine-filter" className={cn(toggleBoxEndClass, 'col-span-2')}>
          <Checkbox
            checked={filters.onlyMine}
            onCheckedChange={(checked) => update({ onlyMine: checked === true })}
          />
          {t('vendite.filters.onlyMine')}
        </Label>
      </div>
    </div>
  )
}

export default SaleFilters
