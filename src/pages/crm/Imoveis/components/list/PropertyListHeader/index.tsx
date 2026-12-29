import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import ListHeader from '@/components/list/ListHeader'
import PropertyAdvancedToggle from '@/pages/crm/Imoveis/components/list/PropertyAdvancedToggle'
import PropertyFilters from '@/pages/crm/Imoveis/components/list/PropertyFilters'
import PropertyKindTabs from '@/pages/crm/Imoveis/components/list/PropertyKindTabs'
import PropertyNewButton from '@/pages/crm/Imoveis/components/list/PropertyNewButton'
import type { PropertyListState } from '@/pages/crm/Imoveis/hooks/usePropertyList'

type PropertyListHeaderProps = Pick<PropertyListState, 'search' | 'onSearchChange' | 'filters' | 'setFilters'>

// Cabeçalho da lista de imóveis, com as abas de tipo e os filtros avançados
function PropertyListHeader({ search, onSearchChange, filters, setFilters }: PropertyListHeaderProps) {
  const { t } = useTranslation('imoveis')
  const [showAdvanced, setShowAdvanced] = useState(false)

  return (
    <ListHeader
      search={search}
      onSearchChange={onSearchChange}
      searchPlaceholder={t('list.searchPlaceholder')}
      searchWrapperId="proprieta-search-filter"
      searchExtra={
        <PropertyAdvancedToggle active={showAdvanced} onClick={() => setShowAdvanced((value) => !value)} />
      }
      actions={<PropertyNewButton />}
      tabs={<PropertyKindTabs activeKind={filters.kind} onChange={(kind) => setFilters({ ...filters, kind })} />}
      filters={
        <div className="w-full">
          <PropertyFilters filters={filters} onChange={setFilters} showAdvanced={showAdvanced} />
        </div>
      }
    />
  )
}

export default PropertyListHeader
