import { NavLink, useLocation } from 'react-router'
import { useTranslation } from 'react-i18next'
import { cn } from '@/shared/lib/utils'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/overlay/tooltip'
import SidebarNavCollapsedGroup from '@/components/layout/nav/Sidebar/components/SidebarNavCollapsedGroup'
import SidebarNavGroup from '@/components/layout/nav/Sidebar/components/SidebarNavGroup'
import type { NavItem } from '@/components/layout/utils/nav-items'

type SidebarNavItemProps = {
  item: NavItem
  index: number
  expanded: boolean
  onNavigate?: () => void
}

// Entrada escalonada dos itens do menu
const ENTRANCE_CLASS =
  'w-full animate-in fade-in slide-in-from-bottom-3 duration-500 fill-mode-backwards'

function SidebarNavItem({ item, index, expanded, onNavigate }: SidebarNavItemProps) {
  const { t } = useTranslation('common')
  const location = useLocation()
  const hasChildren = !!item.children?.length
  const isChildActive = item.children?.some((child) => location.pathname === child.path) ?? false
  const style = { animationDelay: `${index * 50}ms` }

  const linkClassName = ({ isActive }: { isActive: boolean }) =>
    cn(
      'relative z-10 flex items-center gap-3 rounded-xl text-sm font-medium transition-colors',
      expanded ? 'w-full px-3 py-2.5' : 'mx-auto size-11 justify-center',
      isActive || (hasChildren && isChildActive)
        ? 'text-primary-foreground'
        : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
    )

  if (hasChildren && expanded) {
    return (
      <div className={ENTRANCE_CLASS} style={style}>
        <SidebarNavGroup item={item} isChildActive={isChildActive} onNavigate={onNavigate} />
      </div>
    )
  }

  const link = (
    <NavLink
      to={hasChildren ? (item.children?.[0]?.path ?? item.path) : item.path}
      end
      onClick={onNavigate}
      data-nav-active={hasChildren && isChildActive ? 'true' : undefined}
      className={linkClassName}
    >
      <item.icon className="size-4.5 shrink-0" />
      {expanded && (
        <span className="animate-in fade-in slide-in-from-left-2 whitespace-nowrap duration-300">
          {t(item.label)}
        </span>
      )}
    </NavLink>
  )

  let content = link

  if (!expanded && hasChildren) {
    content = <SidebarNavCollapsedGroup item={item} trigger={link} onNavigate={onNavigate} />
  }

  if (!expanded && !hasChildren) {
    content = (
      <Tooltip>
        <TooltipTrigger render={link} />
        <TooltipContent side="right">{t(item.label)}</TooltipContent>
      </Tooltip>
    )
  }

  return (
    <div className={ENTRANCE_CLASS} style={style}>
      {content}
    </div>
  )
}

export default SidebarNavItem
