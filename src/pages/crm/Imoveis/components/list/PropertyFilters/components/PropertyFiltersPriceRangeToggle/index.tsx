import { useTranslation } from 'react-i18next'
import { SlidersHorizontalIcon } from 'lucide-react'
import { Input } from '@/components/ui/form/input'
import { Button } from '@/components/ui/display/button'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import type { PropertyFiltersValues } from '@/pages/crm/Imoveis/hooks/usePropertyList'

type PropertyFiltersPriceRangeToggleProps = {
  filters: PropertyFiltersValues
  update: (patch: Partial<PropertyFiltersValues>) => void
  onToggleAdvanced: () => void
}

function PropertyFiltersPriceRangeToggle({
  filters,
  update,
  onToggleAdvanced,
}: PropertyFiltersPriceRangeToggleProps) {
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

      <FormFieldWrapper id="proprieta-priceMax-filter" label={t('filters.priceToLabel')}>
        <Input
          value={filters.priceMax}
          onChange={(event) => update({ priceMax: event.target.value })}
          type="number"
          placeholder={t('filters.priceToPlaceholder')}
        />
      </FormFieldWrapper>

      <Button
        id="proprieta-advanced-filters-btn"
        type="button"
        variant="secondary"
        className="h-10 gap-1.5 px-2 max-sm:text-xs"
        onClick={onToggleAdvanced}
      >
        <SlidersHorizontalIcon className="size-4" />
        {t('filters.advancedFilters')}
      </Button>
    </>
  )
}

export default PropertyFiltersPriceRangeToggle
