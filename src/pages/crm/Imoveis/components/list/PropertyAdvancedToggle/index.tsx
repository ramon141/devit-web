import { SlidersHorizontalIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/display/button'

type PropertyAdvancedToggleProps = {
  active: boolean
  onClick: () => void
}

// Abre e fecha os filtros avançados; no celular mostra só o ícone
function PropertyAdvancedToggle({ active, onClick }: PropertyAdvancedToggleProps) {
  const { t } = useTranslation('imoveis')

  return (
    <Button
      id="proprieta-advanced-filters-btn"
      type="button"
      variant={active ? 'default' : 'secondary'}
      aria-expanded={active}
      className="h-11 shrink-0 gap-1.5 px-3 sm:px-4"
      onClick={onClick}
    >
      <SlidersHorizontalIcon className="size-4" />
      <span className="max-sm:sr-only">{t('filters.advancedFilters')}</span>
    </Button>
  )
}

export default PropertyAdvancedToggle
