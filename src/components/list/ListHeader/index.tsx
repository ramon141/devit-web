import type { ReactNode } from 'react'
import HeaderSearch, { type HeaderSearchProps } from '@/components/list/ListHeader/components/HeaderSearch'
import HeaderTitle from '@/components/list/ListHeader/components/HeaderTitle'
import { filterPanelClass } from '@/shared/lib/filterPanel'
import { cn } from '@/shared/lib/utils'

type ListHeaderProps = HeaderSearchProps & {
  actions?: ReactNode
  // Abas encaixadas no quadro de filtros
  tabs?: ReactNode
  filters?: ReactNode
  // Dentro de uma ficha a lista não repete o título da tela
  embedded?: boolean
}

const BAND_CLASS = 'grid gap-4 rounded-2xl bg-linear-to-b from-sidebar-accent to-sidebar px-3 pt-5 lg:px-6'

// Cabeçalho padrão das listas: faixa escura com título e busca, e os filtros logo abaixo
function ListHeader({ actions, tabs, filters, embedded = false, ...searchProps }: ListHeaderProps) {
  const overlap = !tabs && Boolean(filters)

  return (
    <div className="mb-4 shrink-0">
      <div className={cn(BAND_CLASS, !tabs && (overlap ? 'pb-10' : 'pb-5'))}>
        {embedded ? <div className="flex justify-end">{actions}</div> : <HeaderTitle actions={actions} />}

        <HeaderSearch {...searchProps} />

        {tabs}
      </div>

      {filters && (
        <div
          className={cn(
            filterPanelClass,
            'relative mx-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end lg:mx-6',
            tabs ? 'rounded-t-none border-t-0' : '-mt-6',
          )}
        >
          {filters}
        </div>
      )}
    </div>
  )
}

export default ListHeader
