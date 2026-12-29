import { useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import { ChevronRight } from 'lucide-react'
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
    <div className="my-0.5 ml-[25px] grid gap-1 border-l-2 border-sidebar-foreground/20 pl-2.5">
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
                ? 'text-sidebar-primary-foreground'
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

// Grupo da página atual abre sozinho; os demais ficam como o usuário deixou
function useGroupOpen(path: string) {
  const { pathname } = useLocation()
  const isActive = pathname.startsWith(path)
  const [isOpen, setIsOpen] = useState(isActive)
  const [wasActive, setWasActive] = useState(isActive)

  if (isActive !== wasActive) {
    setWasActive(isActive)

    if (isActive) setIsOpen(true)
  }

  return { isOpen, toggle: () => setIsOpen((open) => !open) }
}

type SidebarNavHeaderProps = {
  item: NavItem
  isOpen: boolean
  onToggle: () => void
}

function SidebarNavHeader({ item, isOpen, onToggle }: SidebarNavHeaderProps) {
  const { t } = useTranslation('common')

  return (
    <button
      type="button"
      aria-expanded={isOpen}
      onClick={onToggle}
      className={cn(
        'flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5',
        'text-sm font-medium text-sidebar-foreground/70 transition-colors',
        'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
      )}
    >
      <item.icon className="size-4.5 shrink-0" />
      <span className="whitespace-nowrap">{t(item.label)}</span>
      <ChevronRight
        className={cn(
          'ml-auto size-4.5 shrink-0 transition-transform duration-200',
          isOpen && 'rotate-90'
        )}
      />
    </button>
  )
}

// Grupo com submenu (Clientes, Operações, Administração): a setinha mostra e esconde
function SidebarNavGroup({ item, onNavigate }: SidebarNavGroupProps) {
  const { isOpen, toggle } = useGroupOpen(item.path)

  return (
    <div className="w-full">
      <SidebarNavHeader item={item} isOpen={isOpen} onToggle={toggle} />

      {/* A altura anima pela linha do grid; fechado, os links saem do foco com inert */}
      <div
        inert={!isOpen}
        className={cn(
          'grid transition-[grid-template-rows] duration-300',
          'ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none',
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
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
