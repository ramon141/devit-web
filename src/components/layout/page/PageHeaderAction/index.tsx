import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { usePageHeader } from '@/app/hooks/usePageHeader'

type PageHeaderActionProps = {
  children: ReactNode
}

// A ação vai para a faixa da lista ou para o título da seção.
// Sem nenhum dos dois (celular), aparece inline na página.
function PageHeaderAction({ children }: PageHeaderActionProps) {
  const { actionSlot, bandSlot } = usePageHeader()
  const slot = bandSlot ?? actionSlot

  if (slot) return createPortal(children, slot)

  return <div className="mb-3 flex justify-end lg:hidden">{children}</div>
}

export default PageHeaderAction
