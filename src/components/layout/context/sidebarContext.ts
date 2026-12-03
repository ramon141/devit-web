import { createContext, useContext } from 'react'
import type { useSidebarState } from '@/components/layout/hooks/useSidebarState'

export type SidebarContextValue = ReturnType<typeof useSidebarState>

export const SidebarContext = createContext<SidebarContextValue | null>(null)

export function useSidebar(): SidebarContextValue {
  const context = useContext(SidebarContext)

  if (!context) {
    throw new Error('useSidebar must be used inside SidebarProvider')
  }

  return context
}
