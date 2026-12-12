import { NavLink } from 'react-router'
import { useTranslation } from 'react-i18next'
import { cn } from '@/shared/lib/utils'
import type { NavItem } from '@/components/layout/utils/nav-items'

type SidebarNavGroupProps = {
  item: NavItem
  onNavigate?: () => void
}

function SidebarNavChildren({ item, onNavigate }: SidebarNavGroupProps) {
  const { t } = useTranslation('common')

  return (
    <div className="mt-1 grid gap-1 pl-8">
      {item.children?.map((child) => (
        <NavLink
          key={child.path}
          to={child.path}
          end
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              'relative z-10 flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
              isActive
                ? 'text-primary-foreground'
                : 'text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
            )
          }
        >
          <child.icon className="size-4 shrink-0" />
          {t(child.label)}
        </NavLink>
      ))}
    </div>
  )
}

// Grupo com submenu (Clientes, Operações, Administração): sempre aberto, rola com o menu
function SidebarNavGroup({ item, onNavigate }: SidebarNavGroupProps) {
  const { t } = useTranslation('common')

  return (
    <div className="w-full">
      <div className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-sidebar-foreground/70">
        <item.icon className="size-4.5 shrink-0" />
        <span className="whitespace-nowrap">{t(item.label)}</span>
      </div>

      <SidebarNavChildren item={item} onNavigate={onNavigate} />
    </div>
  )
}

export default SidebarNavGroup
