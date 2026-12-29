import { XIcon, type LucideIcon } from 'lucide-react'
import { cn } from '@/shared/lib/utils'
import { useTranslation } from 'react-i18next'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/form/select'

export type SelectFieldOption = {
  value: string
  label: string
  // Classe de fundo da bolinha colorida mostrada antes do texto (opcional)
  dotClassName?: string
  // Cor CSS da bolinha (ex.: cor do corretor), alternativa ao dotClassName
  color?: string
  // Ícone mostrado antes do texto (opcional)
  icon?: LucideIcon
}

function OptionLabel({ option }: { option: SelectFieldOption }) {
  const Icon = option.icon

  if (Icon) {
    return (
      <span className="flex items-center gap-2">
        <Icon className="size-4 shrink-0" />
        {option.label}
      </span>
    )
  }

  if (!option.dotClassName && !option.color) return <>{option.label}</>

  return (
    <span className="flex items-center gap-2">
      <span
        className={cn('size-2 shrink-0 rounded-full', option.dotClassName)}
        style={option.color ? { backgroundColor: option.color } : undefined}
      />
      {option.label}
    </span>
  )
}

type SelectFieldProps = {
  value?: string
  onValueChange: (value: string) => void
  options: SelectFieldOption[]
  placeholder?: string
  disabled?: boolean
  error?: string
  clearable?: boolean
}

// Select de enum com label italiano resolvido, usado em todo formulário do sistema
function SelectField({
  value,
  onValueChange,
  options,
  placeholder,
  disabled,
  error,
  clearable = true,
}: SelectFieldProps) {
  const { t } = useTranslation('common')
  const resolvedPlaceholder = placeholder ?? t('selectField.placeholder')
  const showClear = clearable && !!value && !disabled

  return (
    <div className="grid min-w-0 grid-cols-1 content-start gap-1.5">
      <div className="relative min-w-0">
        <Select
          value={value}
          onValueChange={(newValue) => onValueChange(newValue ?? '')}
          disabled={disabled}
        >
          <SelectTrigger
            className="w-full"
            aria-invalid={!!error}
            icon={showClear ? <span className="size-4" /> : undefined}
          >
            <SelectValue placeholder={resolvedPlaceholder}>
              {(selected: string) => {
                const option = options.find((item) => item.value === selected)

                return option ? <OptionLabel option={option} /> : resolvedPlaceholder
              }}
            </SelectValue>
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            {options.length === 0 && (
              <p className="px-2 py-1.5 text-sm text-muted-foreground">{t('selectField.empty')}</p>
            )}
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                <OptionLabel option={option} />
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {showClear && (
          <button
            type="button"
            tabIndex={-1}
            className="absolute top-1/2 right-2 flex size-4 -translate-y-1/2 items-center justify-center text-muted-foreground hover:text-foreground"
            onClick={() => onValueChange('')}
          >
            <XIcon className="size-4" />
          </button>
        )}
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  )
}

export default SelectField
