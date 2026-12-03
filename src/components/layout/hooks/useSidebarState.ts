import { useCallback, useEffect, useRef, useState } from 'react'
import type { MouseEvent as ReactMouseEvent } from 'react'

const WIDTH_KEY = 'sidebar_width_expanded'
const OPEN_KEY = 'sidebar_open'
const LEGACY_WIDTH_KEY = 'sidebar_width'
const LEGACY_COLLAPSE_THRESHOLD = 150

export const DEFAULT_WIDTH = 256
export const RAIL_WIDTH = 72
const MIN_WIDTH = 200
const MAX_WIDTH = 420
// Margem esquerda da sidebar flutuante, descontada ao calcular a largura pelo mouse
const OUTER_MARGIN = 16

function readNumber(key: string): number | null {
  const value = Number(localStorage.getItem(key))

  return value > 0 ? value : null
}

function clamp(value: number): number {
  return Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, value))
}

function readInitialOpen(): boolean {
  const stored = localStorage.getItem(OPEN_KEY)

  if (stored !== null) return stored === '1'

  // Migra a preferência antiga: largura maior que o limite significava "aberta"
  const legacyWidth = readNumber(LEGACY_WIDTH_KEY)

  return legacyWidth !== null && legacyWidth > LEGACY_COLLAPSE_THRESHOLD
}

function readInitialWidth(): number {
  const stored = readNumber(WIDTH_KEY)

  return stored === null ? DEFAULT_WIDTH : clamp(stored)
}

// Estado da sidebar: aberta (fixa) ou fechada (só ícones, abre ao passar o mouse)
export function useSidebarState() {
  const [open, setOpen] = useState<boolean>(readInitialOpen)
  const [width, setWidth] = useState<number>(readInitialWidth)
  const [hovered, setHovered] = useState(false)
  const [isResizing, setIsResizing] = useState(false)
  const widthRef = useRef(width)

  useEffect(() => {
    localStorage.setItem(OPEN_KEY, open ? '1' : '0')
  }, [open])

  const toggleOpen = useCallback(() => {
    setOpen((value) => !value)
    // Sem isso a sidebar continuaria expandida pelo hover até o mouse sair
    setHovered(false)
  }, [])

  const handleResizeMouseDown = useCallback((event: ReactMouseEvent) => {
    event.preventDefault()
    setIsResizing(true)
    document.body.style.userSelect = 'none'

    const onMove = (moveEvent: MouseEvent) => {
      widthRef.current = clamp(moveEvent.clientX - OUTER_MARGIN)
      setWidth(widthRef.current)
    }

    const onUp = () => {
      localStorage.setItem(WIDTH_KEY, String(widthRef.current))
      setIsResizing(false)
      document.body.style.userSelect = ''
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseup', onUp)
    }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseup', onUp)
  }, [])

  const expanded = open || hovered || isResizing

  return {
    open,
    width,
    expanded,
    isResizing,
    setHovered,
    toggleOpen,
    handleResizeMouseDown,
  }
}
