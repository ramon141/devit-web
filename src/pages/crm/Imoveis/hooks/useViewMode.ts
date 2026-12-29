import { useState } from 'react'

const STORAGE_KEY = 'proprieta-view-mode'
const VIEW_MODES = ['table', 'cards', 'map'] as const

export type ViewMode = (typeof VIEW_MODES)[number]

export function useViewMode() {
  const [viewMode, setViewMode] = useState<ViewMode>(() => {
    const stored = localStorage.getItem(STORAGE_KEY)

    return VIEW_MODES.find((mode) => mode === stored) ?? 'table'
  })

  const changeViewMode = (mode: ViewMode) => {
    localStorage.setItem(STORAGE_KEY, mode)
    setViewMode(mode)
  }

  return [viewMode, changeViewMode] as const
}
