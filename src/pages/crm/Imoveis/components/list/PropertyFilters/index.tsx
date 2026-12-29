import { useState } from 'react'
import { usePropertyCategoryControllerFind } from '@/api/generated/api'
import type { PropertyFiltersValues } from '@/pages/crm/Imoveis/hooks/usePropertyList'
import { useCityOptions } from '@/shared/hooks/city/useCityOptions'
import PropertyFiltersCategoryPurposeStatus from '@/pages/crm/Imoveis/components/list/PropertyFilters/components/PropertyFiltersCategoryPurposeStatus'
import PropertyFiltersPriceRangeToggle from '@/pages/crm/Imoveis/components/list/PropertyFilters/components/PropertyFiltersPriceRangeToggle'
import PropertyFiltersOwnerOrderBy from '@/pages/crm/Imoveis/components/list/PropertyFilters/components/PropertyFiltersOwnerOrderBy'
import PropertyFiltersRoomsRange from '@/pages/crm/Imoveis/components/list/PropertyFilters/components/PropertyFiltersRoomsRange'
import PropertyFiltersAreaCity from '@/pages/crm/Imoveis/components/list/PropertyFilters/components/PropertyFiltersAreaCity'
import PropertyFiltersBroker from '@/pages/crm/Imoveis/components/list/PropertyFilters/components/PropertyFiltersBroker'
import PropertyFiltersCheckboxes from '@/pages/crm/Imoveis/components/list/PropertyFilters/components/PropertyFiltersCheckboxes'
import { cn } from '@/shared/lib/utils'
import { STABLE_DATA } from '@/shared/constants/ui/queryOptions'
import { categoryKindIcons } from '@/pages/crm/Imoveis/utils/categoryKindIcons'

type PropertyFiltersProps = {
  filters: PropertyFiltersValues
  onChange: (filters: PropertyFiltersValues) => void
}

function PropertyFilters({ filters, onChange }: PropertyFiltersProps) {
  const [showAdvanced, setShowAdvanced] = useState(false)
  const { data: categories } = usePropertyCategoryControllerFind({ filter: { order: ['name ASC'] } }, STABLE_DATA)
  const cities = useCityOptions()

  const categoryOptions = (categories ?? []).map((category) => ({
    value: category.id ?? '',
    label: category.name,
    icon: category.kind ? categoryKindIcons[category.kind] : undefined,
  }))

  function update(patch: Partial<PropertyFiltersValues>) {
    onChange({ ...filters, ...patch })
  }

  return (
    <div className="@container grid w-full">
      <div className="grid grid-cols-2 items-end gap-2 @lg:grid-cols-3 @4xl:grid-cols-6">
        <PropertyFiltersCategoryPurposeStatus filters={filters} categoryOptions={categoryOptions} update={update} />
        <PropertyFiltersPriceRangeToggle
          filters={filters}
          update={update}
          onToggleAdvanced={() => setShowAdvanced((v) => !v)}
        />
      </div>

      <div
        inert={!showAdvanced}
        aria-hidden={!showAdvanced}
        className={cn(
          'grid transition-[grid-template-rows,opacity] duration-300 ease-out',
          showAdvanced ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="mt-2 grid grid-cols-2 items-end gap-2 rounded-lg border border-border p-3 @lg:grid-cols-3 @4xl:grid-cols-6">
            <PropertyFiltersOwnerOrderBy filters={filters} update={update} />
            <PropertyFiltersRoomsRange filters={filters} update={update} />
            <PropertyFiltersAreaCity filters={filters} cities={cities} update={update} />
            <PropertyFiltersBroker filters={filters} update={update} />
            <PropertyFiltersCheckboxes filters={filters} update={update} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default PropertyFilters
