import { useTranslation } from 'react-i18next'
import { LayoutGridIcon, MapIcon, TableIcon } from 'lucide-react'
import { Button } from '@/components/ui/display/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/overlay/tooltip'
import type { ViewMode } from '@/pages/crm/Imoveis/hooks/useViewMode'

const VIEW_OPTIONS = [
  { mode: 'table', icon: TableIcon, labelKey: 'list.viewTable' },
  { mode: 'cards', icon: LayoutGridIcon, labelKey: 'list.viewCards' },
  { mode: 'map', icon: MapIcon, labelKey: 'list.viewMap' },
] as const satisfies ReadonlyArray<{
  mode: ViewMode
  icon: typeof TableIcon
  labelKey: string
}>

type PropertyViewToolbarProps = {
  totalItems: number
  viewMode: ViewMode
  onViewModeChange: (mode: ViewMode) => void
}

// Total de imóveis encontrados e escolha do modo de exibição
function PropertyViewToolbar({ totalItems, viewMode, onViewModeChange }: PropertyViewToolbarProps) {
  const { t } = useTranslation('imoveis')

  return (
    <div className="mb-3 flex items-center justify-between gap-2">
      <p className="text-sm text-muted-foreground">{t('list.resultsCount', { count: totalItems })}</p>

      <div id="proprieta-view-toggle" className="flex gap-1">
        {VIEW_OPTIONS.map(({ mode, icon: Icon, labelKey }) => (
          <Tooltip key={mode}>
            <TooltipTrigger
              render={
                <Button
                  variant={viewMode === mode ? 'secondary' : 'ghost'}
                  size="icon-sm"
                  aria-label={t(labelKey)}
                  onClick={() => onViewModeChange(mode)}
                >
                  <Icon className="size-4" />
                </Button>
              }
            />
            <TooltipContent>{t(labelKey)}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </div>
  )
}

export default PropertyViewToolbar
