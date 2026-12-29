import { NavLink } from 'react-router'
import { useTranslation } from 'react-i18next'
import { cn } from '@/shared/lib/utils'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/overlay/tooltip'
import SidebarNavGroup from '@/components/layout/nav/Sidebar/components/SidebarNavGroup'
import type { NavChild, NavItem } from '@/components/layout/utils/nav-items'

type SidebarNavItemProps = {
  item: NavItem
  index: number
  expanded: boolean
  onNavigate?: () => void
}

type SidebarNavLinkProps = {
  item: NavChild
  expanded: boolean
  onNavigate?: () => void
}

// Entrada escalonada dos itens do menu
const ENTRANCE_CLASS =
  'w-full animate-in fade-in slide-in-from-bottom-3 duration-500 fill-mode-backwards'

function SidebarNavLink({ item, expanded, onNavigate }: SidebarNavLinkProps) {
  const { t } = useTranslation('common')

  const link = (
    <NavLink
      to={item.path}
      end
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          'relative z-10 flex items-center gap-3 rounded-xl text-sm font-medium transition-colors',
          expanded ? 'w-full px-3 py-2.5' : 'mx-auto size-10 justify-center',
          isActive
            ? 'text-sidebar-primary-foreground'
            : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
        )
      }
    >
      <item.icon className="size-4.5 shrink-0" />
      {expanded && (
        <span className="animate-in fade-in slide-in-from-left-2 whitespace-nowrap duration-300">
          {t(item.label)}
        </span>
      )}
    </NavLink>
  )

  if (expanded) return link

  return (
    <Tooltip>
      <TooltipTrigger render={link} />
      <TooltipContent side="right">{t(item.label)}</TooltipContent>
    </Tooltip>
  )
}

function SidebarNavItem({ item, index, expanded, onNavigate }: SidebarNavItemProps) {
  const style = { animationDelay: `${index * 50}ms` }

  if (item.children?.length && expanded) {
    return (
      <div className={ENTRANCE_CLASS} style={style}>
        <SidebarNavGroup item={item} onNavigate={onNavigate} />
      </div>
    )
  }

  // Recolhida: os subitens entram na própria coluna de ícones, sem submenu ao lado
  const links = item.children ?? [item]

  return (
    <div className={cn(ENTRANCE_CLASS, 'grid gap-1')} style={style}>
      {links.map((link) => (
        <SidebarNavLink
          key={link.path}
          item={link}
          expanded={expanded}
          onNavigate={onNavigate}
        />
      ))}
    </div>
  )
}

export default SidebarNavItem
