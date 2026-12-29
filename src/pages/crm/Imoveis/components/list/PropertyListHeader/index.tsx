import { useState } from 'react'
import PropertyFilters from '@/pages/crm/Imoveis/components/list/PropertyFilters'
import PropertyHeaderTitle from '@/pages/crm/Imoveis/components/list/PropertyHeaderTitle'
import PropertyHeaderSearch from '@/pages/crm/Imoveis/components/list/PropertyHeaderSearch'
import PropertyKindTabs from '@/pages/crm/Imoveis/components/list/PropertyKindTabs'
import type { PropertyListState } from '@/pages/crm/Imoveis/hooks/usePropertyList'
import { filterPanelClass } from '@/shared/lib/filterPanel'
import { cn } from '@/shared/lib/utils'

type PropertyListHeaderProps = Pick<
  PropertyListState,
  'search' | 'onSearchChange' | 'filters' | 'setFilters' | 'where'
>

// Cabeçalho da lista: faixa escura com título, ações e busca, e os filtros logo abaixo
function PropertyListHeader({ search, onSearchChange, filters, setFilters, where }: PropertyListHeaderProps) {
  const [showAdvanced, setShowAdvanced] = useState(false)

  return (
    <div className="mb-4 shrink-0">
      <div className="grid gap-4 rounded-2xl bg-linear-to-b from-sidebar-accent to-sidebar px-3 pt-5 lg:px-6">
        <PropertyHeaderTitle where={where} />

        <PropertyHeaderSearch
          search={search}
          onSearchChange={onSearchChange}
          showAdvanced={showAdvanced}
          onToggleAdvanced={() => setShowAdvanced((value) => !value)}
        />

        <PropertyKindTabs
          activeKind={filters.kind}
          onChange={(kind) => setFilters({ ...filters, kind })}
        />
      </div>

      <div className={cn(filterPanelClass, 'mx-3 rounded-t-none border-t-0 lg:mx-6')}>
        <PropertyFilters filters={filters} onChange={setFilters} showAdvanced={showAdvanced} />
      </div>
    </div>
  )
}

export default PropertyListHeader
