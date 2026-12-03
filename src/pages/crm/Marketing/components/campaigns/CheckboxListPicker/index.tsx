import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import { useTranslation } from 'react-i18next'
import { Input } from '@/components/ui/form/input'
import { Checkbox } from '@/components/ui/form/checkbox'
import { Label } from '@/components/ui/form/label'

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
}: CheckboxListPickerProps) {
  const { t } = useTranslation('common')

  return (
    <div className="grid grid-cols-1 gap-2">
      <FormFieldWrapper label={t('listToolbar.searchLabel')}>
        <Input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={searchPlaceholder}
        />
      </FormFieldWrapper>

      <div className="grid max-h-56 grid-cols-1 gap-1 overflow-y-auto overflow-x-hidden rounded-md border p-2">
        {items.length === 0 && <p className="py-4 text-center text-sm text-muted-foreground">{emptyMessage}</p>}

        {items.map((item) => (
          <Label
            key={item.id}
            className={
              item.disabled
                ? 'flex items-center gap-2 rounded-md px-2 py-1.5 text-sm opacity-50'
                : 'flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-accent'
            }
          >
            <Checkbox
              checked={selectedIds.includes(item.id)}
              disabled={item.disabled}
              onCheckedChange={() => onToggle(item.id)}
            />
            <span className="min-w-0 flex-1 truncate">{item.label}</span>
            {item.sublabel && <span className="shrink-0 text-xs text-muted-foreground">{item.sublabel}</span>}
          </Label>
        ))}
      </div>
    </div>
  )
}

export default CheckboxListPicker
