import { useId, type ReactNode } from 'react'
import { useIsFetching } from '@tanstack/react-query'
import { Loader2Icon, SearchIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Input } from '@/components/ui/form/input'
import { Label } from '@/components/ui/form/label'
import LoadingBar from '@/components/list/ListHeader/components/LoadingBar'

export type HeaderSearchProps = {
  search: string
  onSearchChange: (value: string) => void
  searchPlaceholder?: string
  searchWrapperId?: string
  // Botão que fica dentro do campo (ex.: filtros avançados)
  searchExtra?: ReactNode
}

// Busca grande da faixa
function HeaderSearch({ search, onSearchChange, searchPlaceholder, searchWrapperId, searchExtra }: HeaderSearchProps) {
  const { t } = useTranslation('common')
  const inputId = useId()
  const isFetching = useIsFetching({ predicate: (query) => query.meta?.isList === true }) > 0

  return (
    <div id={searchWrapperId} className="grid gap-1.5">
      <Label htmlFor={inputId} className="text-sidebar-foreground">
        {t('listToolbar.searchLabel')}
      </Label>

      <div className="relative flex h-14 items-center overflow-hidden gap-2 rounded-xl bg-card pr-1.5 pl-3 has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/50">
        {isFetching ? (
          <Loader2Icon className="size-4 shrink-0 animate-spin text-amber-700" />
        ) : (
          <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
        )}

        <Input
          id={inputId}
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={searchPlaceholder ?? t('listToolbar.searchPlaceholder')}
          className="border-0 px-0 focus-visible:ring-0"
        />

        {searchExtra}

        {isFetching && <LoadingBar />}
      </div>
    </div>
  )
}

export default HeaderSearch
