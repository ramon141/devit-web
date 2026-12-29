import { SearchIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Input } from '@/components/ui/form/input'
import { cn } from '@/shared/lib/utils'
import CheckboxListRow from './CheckboxListRow'

export type CheckboxListItem = {
  id: string
  label: string
  sublabel?: string
  disabled?: boolean
}

type CheckboxListPickerProps = {
  items: CheckboxListItem[]
  selectedIds: string[]
  onToggle: (id: string) => void
  search: string
  onSearchChange: (value: string) => void
  searchPlaceholder: string
  emptyMessage: string
  withAvatar?: boolean
  listClassName?: string
}

// Picker genérico com checkbox + busca, usado pra destinatários e imóveis
// da campanha de marketing. Sem paginação server-side — lista curta o bastante
// pra caber em memória (limit já aplicado na query que alimenta `items`).
function CheckboxListPicker({
  items,
  selectedIds,
  onToggle,
  search,
  onSearchChange,
  searchPlaceholder,
  emptyMessage,
  withAvatar = false,
  listClassName = 'max-h-56',
}: CheckboxListPickerProps) {
  const { t } = useTranslation('common')

  return (
    <div className="grid grid-cols-1 gap-2">
      <div className="relative">
        <SearchIcon
          className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          aria-label={t('listToolbar.searchLabel')}
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={searchPlaceholder}
          className="pl-9"
        />
      </div>

      <div
        className={cn(
          'flex flex-col gap-1 overflow-x-hidden overflow-y-auto rounded-lg border p-2',
          listClassName
        )}
      >
        {items.length === 0 && (
          <p className="py-4 text-center text-sm text-muted-foreground">{emptyMessage}</p>
        )}

        {items.map((item) => (
          <CheckboxListRow
            key={item.id}
            item={item}
            checked={selectedIds.includes(item.id)}
            withAvatar={withAvatar}
            onToggle={() => onToggle(item.id)}
          />
        ))}
      </div>
    </div>
  )
}

export default CheckboxListPicker
