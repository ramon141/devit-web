import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { SidebarContext } from '@/components/layout/context/sidebarContext'
import { useSidebarState } from '@/components/layout/hooks/useSidebarState'

type SidebarProviderProps = {
  children: ReactNode
}

// Compartilha o estado da sidebar entre ela e o botão do header (Ctrl+B também alterna)
function SidebarProvider({ children }: SidebarProviderProps) {
  const state = useSidebarState()
  const { toggleOpen } = state

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const isShortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'b'

      if (!isShortcut) return

      event.preventDefault()
      toggleOpen()
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [toggleOpen])

  return <SidebarContext.Provider value={state}>{children}</SidebarContext.Provider>
}

export default SidebarProvider
