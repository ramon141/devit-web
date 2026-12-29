import { useTranslation } from 'react-i18next'
import { Input } from '@/components/ui/form/input'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import type { PropertyFiltersValues } from '@/pages/crm/Imoveis/hooks/usePropertyList'

type PropertyFiltersPriceRangeProps = {
  filters: PropertyFiltersValues
  update: (patch: Partial<PropertyFiltersValues>) => void
}

function PropertyFiltersPriceRange({ filters, update }: PropertyFiltersPriceRangeProps) {
  const { t } = useTranslation('imoveis')

  return (
    <>
      <FormFieldWrapper id="proprieta-priceMin-filter" label={t('filters.priceFromLabel')}>
        <Input
          value={filters.priceMin}
          onChange={(event) => update({ priceMin: event.target.value })}
          type="number"
          placeholder={t('filters.priceFromPlaceholder')}
        />
      </FormFieldWrapper>

      <FormFieldWrapper
        id="proprieta-priceMax-filter"
        className="@lg:col-span-2 @4xl:col-span-1 @max-lg:col-span-1"
        label={t('filters.priceToLabel')}>
        <Input
          value={filters.priceMax}
          onChange={(event) => update({ priceMax: event.target.value })}
          type="number"
          placeholder={t('filters.priceToPlaceholder')}
        />
      </FormFieldWrapper>
    </>
  )
}

export default PropertyFiltersPriceRange
