import { cn } from '@/shared/lib/utils'
import { getNavItems } from '@/components/layout/utils/nav-items'
import { useNavIndicator } from '@/components/layout/hooks/useNavIndicator'
import { useLocation } from 'react-router'
import SidebarNavItem from '@/components/layout/nav/Sidebar/components/SidebarNavItem'

type SidebarNavProps = {
  expanded: boolean
  width?: number
  onNavigate?: () => void
}

function SidebarNav({ expanded, width, onNavigate }: SidebarNavProps) {
  const { pathname } = useLocation()
  const { navRef, indicatorRef } = useNavIndicator(`${pathname}|${expanded}|${width}`)

  return (
    <nav ref={navRef} className={cn('relative flex w-full flex-col gap-1')}>
      <div
        ref={indicatorRef}
        aria-hidden
        className="pointer-events-none absolute rounded-xl bg-primary opacity-0 shadow-lg shadow-primary/30 transition-[top,left,width,height,opacity] duration-400 ease-[cubic-bezier(0.3,1.2,0.4,1)]"
      />

      {getNavItems().map((item, index) => (
        <SidebarNavItem
          key={item.path}
          item={item}
          index={index}
          expanded={expanded}
          onNavigate={onNavigate}
        />
      ))}
    </nav>
  )
}

export default SidebarNav
