import { cn } from '@/shared/lib/utils'
import { toggleBoxEndClass } from '@/shared/lib/toggleBox'
import { useTranslation } from 'react-i18next'
import { Checkbox } from '@/components/ui/form/checkbox'
import type { PropertyFiltersValues } from '@/pages/crm/Imoveis/hooks/usePropertyList'

type PropertyFiltersCheckboxesProps = {
  filters: PropertyFiltersValues
  update: (patch: Partial<PropertyFiltersValues>) => void
}

function PropertyFiltersCheckboxes({ filters, update }: PropertyFiltersCheckboxesProps) {
  const { t } = useTranslation('imoveis')

  return (
    <>
      <label className={toggleBoxEndClass}>
        <Checkbox
          checked={filters.onlyMine}
          onCheckedChange={(checked) => update({ onlyMine: checked === true })}
        />
        {t('filters.onlyMine')}
      </label>

      <label className={cn(toggleBoxEndClass, '@4xl:col-span-3')}>
        <Checkbox
          checked={filters.onlyPrestige}
          onCheckedChange={(checked) => update({ onlyPrestige: checked === true })}
        />
        {t('filters.onlyPrestige')}
      </label>

      <label className={cn(toggleBoxEndClass, '@max-lg:col-span-2 @lg:col-span-2 @4xl:col-span-3')}>
        <Checkbox
          checked={filters.onlyAuction}
          onCheckedChange={(checked) => update({ onlyAuction: checked === true })}
        />
        {t('filters.onlyAuction')}
      </label>
    </>
  )
}

export default PropertyFiltersCheckboxes
