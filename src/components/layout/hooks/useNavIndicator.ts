import { useCallback, useEffect, useRef } from 'react'

const ACTIVE_SELECTOR = '[aria-current="page"], [data-nav-active="true"]'
const TRACK_DURATION_MS = 700

// Quando o item ativo está dentro de um grupo fechado, o destaque vai para o item pai
function findTarget(nav: HTMLElement): HTMLElement | null {
  const active = nav.querySelector<HTMLElement>(ACTIVE_SELECTOR)
  const group = active?.closest<HTMLElement>('[data-nav-group]')

  if (group && group.dataset.open === 'false') {
    return group.querySelector<HTMLElement>('[data-nav-parent]')
  }

  return active
}

function moveIndicator(nav: HTMLElement, indicator: HTMLElement) {
  const target = findTarget(nav)

  if (!target) {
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

  // Acompanha a posição durante as animações de abrir/fechar a sidebar e os grupos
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
