import SidebarNav from '@/components/layout/nav/Sidebar/components/SidebarNav'
import SidebarBrand from '@/components/layout/nav/Sidebar/components/SidebarBrand'
import { useSidebar } from '@/components/layout/context/sidebarContext'
import { RAIL_WIDTH } from '@/components/layout/hooks/useSidebarState'
import { cn } from '@/shared/lib/utils'

// Espaço lateral reservado ao redor da sidebar flutuante (16px à esquerda + 4px à direita)
const LAYOUT_GAP = 20

function Sidebar() {
  const {
    open,
    width,
    expanded,
    isResizing,
    setHovered,
    toggleOpen,
    handleResizeMouseDown,
  } = useSidebar()

  // Fechada, a sidebar só reserva a largura dos ícones; ao passar o mouse expande por cima
  const layoutWidth = (open ? width : RAIL_WIDTH) + LAYOUT_GAP
  const asideWidth = expanded ? width : RAIL_WIDTH

  return (
    <div
      style={{ width: layoutWidth }}
      className={cn(
        'relative hidden shrink-0 self-stretch lg:block',
        !isResizing && 'transition-[width] duration-300'
      )}
    >
      <aside
        style={{ width: asideWidth }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={cn(
          'absolute top-4 bottom-4 left-4 z-30 flex flex-col overflow-hidden rounded-2xl px-3 py-5',
          'bg-linear-to-b from-sidebar-accent to-sidebar ring-1 ring-sidebar-border',
          !isResizing && 'transition-[width,box-shadow] duration-300',
          expanded && !open && 'shadow-2xl'
        )}
      >
        <SidebarBrand expanded={expanded} open={open} onToggle={toggleOpen} />

        <div className="thin-scrollbar w-full flex-1 overflow-y-auto overflow-x-hidden">
          <SidebarNav expanded={expanded} width={asideWidth} />
        </div>

        {expanded && (
          <div
            onMouseDown={handleResizeMouseDown}
            className="absolute top-0 right-0 h-full w-2.5 cursor-col-resize hover:bg-primary/30"
          />
        )}
      </aside>
    </div>
  )
}

export default Sidebar
