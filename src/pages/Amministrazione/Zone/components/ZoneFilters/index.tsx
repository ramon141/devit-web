import { useTranslation } from 'react-i18next'
import SearchableSelect from '@/components/fields/SearchableSelect'
import SelectField from '@/components/fields/SelectField'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import type { ZoneFiltersValues } from '@/pages/Amministrazione/Zone/hooks/useZoneList'
import { useZoneRegionOptions } from '@/pages/Amministrazione/Zone/hooks/useZoneRegionOptions'
import { useCityOptions } from '@/shared/hooks/city/useCityOptions'

type ZoneFiltersProps = {
  filters: ZoneFiltersValues
  onChange: (filters: ZoneFiltersValues) => void
}

// Filtros de cidade e província da lista de zonas
function ZoneFilters({ filters, onChange }: ZoneFiltersProps) {
  const { t } = useTranslation('amministrazione')
  const cityOptions = useCityOptions()
  const regionOptions = useZoneRegionOptions()

  return (
    <div className="grid w-full grid-cols-1 items-end gap-3 sm:grid-cols-2">
      <div id="zone-city-filter">
        <SearchableSelect
          label={t('zoneTableColumns.city')}
          value={filters.cityId}
          onValueChange={(cityId) => onChange({ ...filters, cityId })}
          options={cityOptions}
          placeholder={t('listFilters.allFeminine')}
        />
      </div>

      <FormFieldWrapper id="zone-region-filter" label={t('zoneTableColumns.region')}>
        <SelectField
          value={filters.region}
          onValueChange={(region) => onChange({ ...filters, region })}
          options={regionOptions}
          placeholder={t('listFilters.allFeminine')}
        />
      </FormFieldWrapper>
    </div>
  )
}

export default ZoneFilters
