import type { ReactNode } from 'react'

// Dados extras para exibir o resultado de imóvel em formato de card
export type SearchPropertyData = {
  code: string
  title?: string | null
  status?: string | null
  location: string
  owners: string[]
  photoId?: string | null
}

export type SearchRow = {
  id: string
  label: string
  sublabel?: string
  chip?: string
  icon?: ReactNode
  property?: SearchPropertyData
  onSelect: () => void
}

export type SearchGroup = {
  key: string
  title: string
  items: SearchRow[]
}
