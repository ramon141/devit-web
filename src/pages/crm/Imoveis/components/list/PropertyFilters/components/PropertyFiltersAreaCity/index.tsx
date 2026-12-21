import { useTranslation } from 'react-i18next'
import { Input } from '@/components/ui/form/input'
import SearchableSelect from '@/components/fields/SearchableSelect'
import type { SearchableSelectOption } from '@/components/fields/SearchableSelect'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import type { PropertyFiltersValues } from '@/pages/crm/Imoveis/hooks/usePropertyList'

type PropertyFiltersAreaCityProps = {
  filters: PropertyFiltersValues
  cities: SearchableSelectOption[]
  update: (patch: Partial<PropertyFiltersValues>) => void
}

function PropertyFiltersAreaCity({ filters, cities, update }: PropertyFiltersAreaCityProps) {
  const { t } = useTranslation('imoveis')

  return (
    <>
      <FormFieldWrapper label={t('filters.areaFromLabel')}>
        <Input
          value={filters.areaMin}
          onChange={(event) => update({ areaMin: event.target.value })}
          type="number"
          placeholder={t('filters.areaFromPlaceholder')}
        />
      </FormFieldWrapper>

      <FormFieldWrapper label={t('filters.areaToLabel')}>
        <Input
          value={filters.areaMax}
          onChange={(event) => update({ areaMax: event.target.value })}
          type="number"
          placeholder={t('filters.areaToPlaceholder')}
        />
      </FormFieldWrapper>

      <SearchableSelect
        label={t('filters.cityLabel')}
        value={filters.cityId}
        onValueChange={(value) => update({ cityId: value })}
        options={cities}
        placeholder={t('filters.cityPlaceholder')}
      />
    </>
  )
}

export default PropertyFiltersAreaCity
