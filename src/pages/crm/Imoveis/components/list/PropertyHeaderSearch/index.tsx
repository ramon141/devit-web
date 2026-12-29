import { SearchIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Input } from '@/components/ui/form/input'
import { Label } from '@/components/ui/form/label'
import PropertyAdvancedToggle from '@/pages/crm/Imoveis/components/list/PropertyAdvancedToggle'

type PropertyHeaderSearchProps = {
  search: string
  onSearchChange: (value: string) => void
  showAdvanced: boolean
  onToggleAdvanced: () => void
}

// Busca grande do cabeçalho, com o botão dos filtros avançados dentro do campo
function PropertyHeaderSearch({
  search,
  onSearchChange,
  showAdvanced,
  onToggleAdvanced,
}: PropertyHeaderSearchProps) {
  const { t } = useTranslation(['imoveis', 'common'])

  return (
    <div id="proprieta-search-filter" className="grid gap-1.5">
      <Label htmlFor="proprieta-search" className="text-sidebar-foreground">
        {t('common:listToolbar.searchLabel')}
      </Label>

      <div className="flex h-14 items-center gap-2 rounded-xl bg-card pr-1.5 pl-3 has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/50">
        <SearchIcon className="size-4 shrink-0 text-muted-foreground" />

        <Input
          id="proprieta-search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={t('imoveis:list.searchPlaceholder')}
          className="border-0 px-0 focus-visible:ring-0"
        />

        <PropertyAdvancedToggle active={showAdvanced} onClick={onToggleAdvanced} />
      </div>
    </div>
  )
}

export default PropertyHeaderSearch
