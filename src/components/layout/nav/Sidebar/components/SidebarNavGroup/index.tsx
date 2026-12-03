import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { NavLink } from 'react-router'
import { useTranslation } from 'react-i18next'
import { cn } from '@/shared/lib/utils'
import type { NavItem } from '@/components/layout/utils/nav-items'

type SidebarNavGroupProps = {
  item: NavItem
  isChildActive: boolean
  onNavigate?: () => void
}

type SidebarNavChildrenProps = {
  item: NavItem
  onNavigate?: () => void
}

function SidebarNavChildren({ item, onNavigate }: SidebarNavChildrenProps) {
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

// Grupo com submenu (Clientes, Operações, Administração) na sidebar expandida
function SidebarNavGroup({ item, isChildActive, onNavigate }: SidebarNavGroupProps) {
  const { t } = useTranslation('common')
  const [open, setOpen] = useState(isChildActive)
  const [prevChildActive, setPrevChildActive] = useState(isChildActive)

  // Abre o grupo quando uma rota filha passa a ficar ativa
  if (prevChildActive !== isChildActive) {
    setPrevChildActive(isChildActive)
    if (isChildActive) setOpen(true)
  }

  // Grupo fechado com filho ativo: o destaque amarelo fica no item pai
  const parentActive = isChildActive && !open

  return (
    <div className="w-full" data-nav-group data-open={open}>
      <button
        type="button"
        data-nav-parent
        onClick={() => setOpen((value) => !value)}
        className={cn(
          'relative z-10 flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
          parentActive
            ? 'text-primary-foreground'
            : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
        )}
      >
        <span className="flex items-center gap-3">
          <item.icon className="size-4.5 shrink-0" />
          <span className="whitespace-nowrap">{t(item.label)}</span>
        </span>
        <ChevronDown className={cn('size-4 shrink-0 transition-transform', open && 'rotate-180')} />
      </button>

      <div
        className={cn(
          'grid transition-[grid-template-rows] duration-300 ease-in-out',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        )}
      >
        <div className="overflow-hidden">
          <SidebarNavChildren item={item} onNavigate={onNavigate} />
        </div>
      </div>
    </div>
  )
}

export default SidebarNavGroup
