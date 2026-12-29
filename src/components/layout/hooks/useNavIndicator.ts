import { useCallback, useEffect, useRef } from 'react'

const ACTIVE_SELECTOR = '[aria-current="page"]'
const TRACK_DURATION_MS = 700

function moveIndicator(nav: HTMLElement, indicator: HTMLElement) {
  const target = nav.querySelector<HTMLElement>(ACTIVE_SELECTOR)

  // Item dentro de um grupo fechado (inert) não recebe destaque
  if (!target || target.closest('[inert]')) {
    indicator.style.opacity = '0'

    return
  }

  const navRect = nav.getBoundingClientRect()
  const rect = target.getBoundingClientRect()
  const firstPlacement = indicator.dataset.ready !== '1'

  // Na primeira vez posiciona sem animar, para o destaque não "voar" do topo
  if (firstPlacement) indicator.style.transition = 'none'

  indicator.style.top = `${rect.top - navRect.top}px`
  indicator.style.left = `${rect.left - navRect.left}px`
  indicator.style.width = `${rect.width}px`
  indicator.style.height = `${rect.height}px`
  indicator.style.opacity = '1'

  if (firstPlacement) {
    void indicator.offsetHeight
    indicator.style.transition = ''
    indicator.dataset.ready = '1'
  }
}

// Destaque amarelo que desliza até o item ativo do menu
export function useNavIndicator(trackKey: string) {
  const navRef = useRef<HTMLElement>(null)
  const indicatorRef = useRef<HTMLDivElement>(null)

  const update = useCallback(() => {
    if (navRef.current && indicatorRef.current) {
      moveIndicator(navRef.current, indicatorRef.current)
    }
  }, [])

  // Acompanha a posição durante as animações de abrir/fechar a sidebar
  useEffect(() => {
    const start = performance.now()
    let frame = 0

    function tick() {
      update()

      if (performance.now() - start < TRACK_DURATION_MS) {
        frame = requestAnimationFrame(tick)
      }
    }

    frame = requestAnimationFrame(tick)

    return () => cancelAnimationFrame(frame)
  }, [trackKey, update])

  useEffect(() => {
    const nav = navRef.current

    if (!nav) return

    const observer = new ResizeObserver(update)
    observer.observe(nav)

    return () => observer.disconnect()
  }, [update])

  return { navRef, indicatorRef }
}
