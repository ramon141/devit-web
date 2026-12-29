import type { CSSProperties, ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import ActionsMenu from '@/components/list/ActionsMenu'
import CollapsibleSection from '@/pages/dashboard/Home/components/widgets/CollapsibleSection'
import { useWidgetMenuItems } from '@/pages/dashboard/Home/hooks/useWidgetMenuItems'
import { useWidgetResize } from '@/pages/dashboard/Home/hooks/useWidgetResize'
import type { WidgetId, WidgetLayout } from '@/pages/dashboard/Home/hooks/useDashboardWidgets'

type DashboardWidgetProps = {
  widget: WidgetLayout
  widthPercent: number
  onResize: (id: WidgetId, percent: number) => void
  onRemove: (id: WidgetId) => void
  onChange: (id: WidgetId, changes: Partial<Omit<WidgetLayout, 'id'>>) => void
  children: ReactNode
}

// pr-12 no cabeçalho dos cards reserva o espaço do menu e não cobre o contador
const WIDGET_CLASS = [
  'relative w-full md:w-(--widget-width)',
  '[&_[data-slot=card-header]]:pr-12',
].join(' ')

const TITLE_BAR_CLASS = [
  'rounded-xl border bg-card px-4 py-3 pr-12 font-medium',
  "before:content-[attr(data-title)]",
].join(' ')

const RESIZE_HANDLE_CLASS = [
  'group absolute top-0 right-0 z-10 hidden h-full w-3 touch-none md:flex',
  'cursor-ew-resize items-center justify-center rounded-r-xl hover:bg-primary/25',
].join(' ')

// Envolve cada widget do painel com o menu de recolher/expandir e remover
function DashboardWidget({
  widget,
  widthPercent,
  onResize,
  onRemove,
  onChange,
  children,
}: DashboardWidgetProps) {
  const { t } = useTranslation('home')
  const { id, collapsed } = widget

  const resize = useWidgetResize(widthPercent, (next) => onResize(id, next))

  const { items, removing } = useWidgetMenuItems(widget, onChange, onRemove)

  const gap = `${1 - resize.percent / 100} * var(--widget-gap)`

  const widthStyle = {
    '--widget-width': `calc(${resize.percent}% - ${gap})`,
  } as CSSProperties

  return (
    <div
      id={`home-card-${id}`}
      className={`${WIDGET_CLASS} ${resize.isResizing ? 'select-none' : ''}`}
      style={widthStyle}
    >
      <div className="absolute top-2 right-2 z-10">
        <ActionsMenu items={items} ariaLabel={t('widgetMenu.label')} />
      </div>

      <CollapsibleSection open={!removing}>
        <CollapsibleSection open={collapsed}>
          {/* título via atributo: evita duplicar o texto do card no DOM */}
          <div
            data-title={t(`tour.${id}.title`)}
            className={TITLE_BAR_CLASS}
          />
        </CollapsibleSection>

        <CollapsibleSection open={!collapsed}>{children}</CollapsibleSection>
      </CollapsibleSection>

      <div
        role="separator"
        aria-orientation="vertical"
        aria-label={t('widgetMenu.resize')}
        className={RESIZE_HANDLE_CLASS}
        {...resize.handlers}
      >
        {/* alça sempre visível para indicar que o card é redimensionável */}
        <span className="h-10 w-1 rounded-full bg-muted-foreground/40 group-hover:bg-primary" />
      </div>
    </div>
  )
}

export default DashboardWidget
