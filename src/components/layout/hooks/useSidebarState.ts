import { useCallback, useEffect, useRef, useState } from 'react'
import type { MouseEvent as ReactMouseEvent } from 'react'

const WIDTH_KEY = 'sidebar_width_expanded'
const OPEN_KEY = 'sidebar_open'

export const DEFAULT_WIDTH = 256
export const RAIL_WIDTH = 72
const MIN_WIDTH = 200
const MAX_WIDTH = 420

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

  // Sem preferência salva o menu começa aberto
  return true
}

function readInitialWidth(): number {
  const stored = readNumber(WIDTH_KEY)

  return stored === null ? DEFAULT_WIDTH : clamp(stored)
}

// Estado da sidebar: aberta (fixa) ou fechada (só ícones)
export function useSidebarState() {
  const [open, setOpen] = useState<boolean>(readInitialOpen)
  const [width, setWidth] = useState<number>(readInitialWidth)
  const [isResizing, setIsResizing] = useState(false)
  const widthRef = useRef(width)

  useEffect(() => {
    localStorage.setItem(OPEN_KEY, open ? '1' : '0')
  }, [open])

  const toggleOpen = useCallback(() => {
    setOpen((value) => !value)
  }, [])

  const handleResizeMouseDown = useCallback((event: ReactMouseEvent) => {
    event.preventDefault()
    setIsResizing(true)
    document.body.style.userSelect = 'none'

    const onMove = (moveEvent: MouseEvent) => {
      widthRef.current = clamp(moveEvent.clientX)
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

  const expanded = open || isResizing

  return {
    open,
    width,
    expanded,
    isResizing,
    toggleOpen,
    handleResizeMouseDown,
  }
}
