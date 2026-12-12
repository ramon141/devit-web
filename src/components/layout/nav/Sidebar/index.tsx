import SidebarNav from '@/components/layout/nav/Sidebar/components/SidebarNav'
import SidebarBrand from '@/components/layout/nav/Sidebar/components/SidebarBrand'
import { useSidebar } from '@/components/layout/context/sidebarContext'
import { RAIL_WIDTH } from '@/components/layout/hooks/useSidebarState'
import { cn } from '@/shared/lib/utils'

function Sidebar() {
  const {
    open,
    width,
    expanded,
    isResizing,
    toggleOpen,
    handleResizeMouseDown,
  } = useSidebar()

  // Fechada, a sidebar mostra só a largura dos ícones
  const asideWidth = expanded ? width : RAIL_WIDTH

  return (
    <aside
      style={{ width: asideWidth }}
      className={cn(
        'relative hidden shrink-0 flex-col overflow-hidden px-3 py-5 lg:flex',
        'bg-linear-to-b from-sidebar-accent to-sidebar',
        !isResizing && 'transition-[width] duration-300'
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
  )
}

export default Sidebar
