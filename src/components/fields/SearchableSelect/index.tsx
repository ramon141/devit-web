import { useId, useState } from 'react'
import { ChevronsUpDown, PlusIcon, XIcon, type LucideIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/display/button'
import { Label } from '@/components/ui/form/label'
import SiteFieldBadge from '@/components/form/SiteFieldBadge'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/overlay/command'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/overlay/popover'
import { cn } from '@/shared/lib/utils'

export type SearchableSelectOption = {
  value: string
  label: string
  // Bolinha colorida antes do texto (ex.: cor do corretor)
  color?: string
  // Ícone antes do texto (opcional)
  icon?: LucideIcon
}

function OptionIcon({ icon: Icon }: { icon?: LucideIcon }) {
  if (!Icon) return null

  return <Icon className="size-4 shrink-0" />
}

function ColorDot({ color }: { color?: string }) {
  if (!color) return null

  return <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: color }} />
}

export type SearchableSelectProps = {
  options: SearchableSelectOption[]
  value: string | undefined
  onValueChange: (value: string) => void
  label?: string
  required?: boolean
  siteField?: string
  placeholder?: string
  searchPlaceholder?: string
  emptyText?: string
  disabled?: boolean
  error?: string
  creatable?: boolean
  onCreate?: (name: string) => void
  triggerVariant?: 'outline' | 'secondary'
  // Quando informado, a busca digitada é repassada pro consumidor (ex.:
  // pra buscar no servidor) em vez de só filtrar as `options` já carregadas.
  onSearchChange?: (search: string) => void
  isLoading?: boolean
}

function SearchableSelect({
  options,
  value,
  onValueChange,
  label,
  siteField,
  required = false,
  placeholder,
  searchPlaceholder,
  emptyText,
  disabled = false,
  error,
  creatable = false,
  onCreate,
  triggerVariant = 'outline',
  onSearchChange,
  isLoading = false,
}: SearchableSelectProps) {
  const { t } = useTranslation('common')
  const labelId = useId()
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const resolvedPlaceholder = placeholder ?? t('searchableSelect.placeholder')
  const resolvedSearchPlaceholder = searchPlaceholder ?? t('searchableSelect.searchPlaceholder')
  const resolvedEmptyText = emptyText ?? t('searchableSelect.emptyText')

  const selected = options.find((option) => option.value === value)
  const showClear = !!value && !disabled

  const trimmedSearch = search.trim()
  const normalizedSearch = trimmedSearch.toLowerCase()

  // Filtro próprio por trecho do texto — o fuzzy do cmdk aceita matches soltos
  // demais. Quando a busca é remota (`onSearchChange`), confia que `options`
  // já veio filtrada do servidor e não filtra de novo localmente.
  const filteredOptions = onSearchChange
    ? options
    : options.filter((option) => option.label.toLowerCase().includes(normalizedSearch))
  const hasExactMatch = options.some((option) => option.label.toLowerCase() === normalizedSearch)
  const showCreate = creatable && !!onCreate && !!trimmedSearch && !hasExactMatch

  function closePopover() {
    setOpen(false)
    setSearch('')
    onSearchChange?.('')
  }

  function handleSearchChange(value: string) {
    setSearch(value)
    onSearchChange?.(value)
  }

  function handleSelect(nextValue: string) {
    onValueChange(nextValue)
    closePopover()
  }

  function handleCreate() {
    onCreate?.(trimmedSearch)
    closePopover()
  }

  function handleClear() {
    onValueChange('')
  }

  return (
    <div className="grid min-w-0 content-start gap-2">
      {label && (
        <Label id={labelId}>
          {label}
          {required && <span className="text-destructive"> *</span>}
          {siteField && <SiteFieldBadge siteField={siteField} />}
        </Label>
      )}

      <Popover
        open={open}
        onOpenChange={(nextOpen) => (nextOpen ? setOpen(true) : closePopover())}
      >
        <div className="relative min-w-0">
          <PopoverTrigger
            render={
              <Button
                type="button"
                aria-labelledby={label ? labelId : undefined}
                variant={triggerVariant}
                disabled={disabled}
                aria-invalid={!!error}
                className={cn(
                  'h-10 w-full justify-between font-normal',
                  'aria-expanded:border-ring aria-expanded:ring-3',
                  'aria-expanded:ring-ring/50',
                  triggerVariant === 'outline' &&
                    'hover:bg-card aria-expanded:bg-card',
                  triggerVariant === 'outline' &&
                    (selected
                      ? 'hover:text-foreground aria-expanded:text-foreground'
                      : 'hover:text-muted-foreground aria-expanded:text-muted-foreground'),
                  showClear && 'pr-8',
                  !selected &&
                    (triggerVariant === 'secondary'
                      ? 'text-secondary-foreground/70'
                      : 'text-muted-foreground')
                )}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <ColorDot color={selected?.color} />
                  <OptionIcon icon={selected?.icon} />
                  <span className="truncate">{selected ? selected.label : resolvedPlaceholder}</span>
                </span>
                {showClear ? (
                  <span className="size-4 shrink-0" />
                ) : (
                  <ChevronsUpDown
                    className={cn(
                      'shrink-0',
                      triggerVariant === 'secondary' ? 'text-secondary-foreground/70' : 'text-muted-foreground'
                    )}
                  />
                )}
              </Button>
            }
          />

          {showClear && (
            <button
              type="button"
              tabIndex={-1}
              className="absolute top-1/2 right-2 flex size-4 -translate-y-1/2 items-center justify-center text-muted-foreground hover:text-foreground"
              onClick={handleClear}
            >
              <XIcon className="size-4" />
            </button>
          )}
        </div>

        <PopoverContent
          className={cn(
            'w-(--anchor-width) p-0 duration-200 ease-out',
            'data-[side=bottom]:slide-in-from-top-4 data-open:zoom-in-90',
          )}
          align="start"
        >
          <Command shouldFilter={false}>
            <CommandInput
              value={search}
              onValueChange={handleSearchChange}
              placeholder={resolvedSearchPlaceholder}
            />
            <CommandList>
              {isLoading && (
                <div className="py-6 text-center text-sm text-muted-foreground">
                  {t('searchableSelect.loading')}
                </div>
              )}
              {!isLoading && !showCreate && filteredOptions.length === 0 && (
                <CommandEmpty>{resolvedEmptyText}</CommandEmpty>
              )}

              <CommandGroup>
                {filteredOptions.map((option) => (
                  <CommandItem
                    key={option.value}
                    value={option.value}
                    data-checked={option.value === value}
                    onSelect={() => handleSelect(option.value)}
                  >
                    <ColorDot color={option.color} />
                    <OptionIcon icon={option.icon} />
                    {option.label}
                  </CommandItem>
                ))}
              </CommandGroup>

              {showCreate && (
                <CommandGroup>
                  <CommandItem value={trimmedSearch} onSelect={handleCreate}>
                    <PlusIcon className="size-4" />
                    {t('searchableSelect.createOption', { name: trimmedSearch })}
                  </CommandItem>
                </CommandGroup>
              )}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  )
}

export default SearchableSelect
