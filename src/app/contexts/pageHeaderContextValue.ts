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
}

export const emptyHeader: PageHeader = { title: '' }

export const PageHeaderContext = createContext<PageHeaderContextValue | undefined>(undefined)
