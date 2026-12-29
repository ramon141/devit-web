import { createContext } from 'react'

export type PageHeader = {
  title: string
  description?: string
}

export type PageHeaderContextValue = {
  header: PageHeader
  setPageHeader: (header: PageHeader) => void
  actionSlot: HTMLElement | null
  setActionSlot: (slot: HTMLElement | null) => void
  // Espaço de ações da faixa de lista; quando existe, substitui o título padrão
  bandSlot: HTMLElement | null
  setBandSlot: (slot: HTMLElement | null) => void
}

export const emptyHeader: PageHeader = { title: '' }

export const PageHeaderContext = createContext<PageHeaderContextValue | undefined>(undefined)
