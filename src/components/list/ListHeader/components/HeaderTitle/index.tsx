import type { ReactNode } from 'react'
import { usePageHeader } from '@/app/hooks/usePageHeader'

type HeaderTitleProps = {
  actions?: ReactNode
}

// Título da tela (no celular ele já está na barra do topo) e ações da lista
function HeaderTitle({ actions }: HeaderTitleProps) {
  const { header, setBandSlot } = usePageHeader()

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div id="page-section-title" className="hidden min-w-0 lg:block">
        <h1 className="text-xl font-bold text-sidebar-foreground">{header.title}</h1>
        <p className="text-sm text-sidebar-foreground/70">{header.description}</p>
      </div>

      <div className="ml-auto flex items-center gap-2 max-sm:w-full max-sm:justify-end">
        <div ref={setBandSlot} className="contents [&_button]:border-primary [&_button]:bg-amber-50" />
        {actions}
      </div>
    </div>
  )
}

export default HeaderTitle
