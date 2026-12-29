import { useEffect } from 'react'
import type { RefObject } from 'react'
import type FullCalendar from '@fullcalendar/react'

// O FullCalendar só recalcula o tamanho quando a janela muda: recolher o menu
// lateral altera apenas o container
export function useCalendarAutoResize(
  calendarRef: RefObject<FullCalendar | null>,
  containerRef: RefObject<HTMLDivElement | null>
) {
  useEffect(() => {
    const container = containerRef.current

    if (!container) return

    const observer = new ResizeObserver(() => calendarRef.current?.getApi().updateSize())
    observer.observe(container)

    return () => observer.disconnect()
  }, [calendarRef, containerRef])
}
