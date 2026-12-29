import { useCallback, useSyncExternalStore } from 'react'

const DESKTOP_MIN_WIDTH = 1024

export function useIsDesktop(minWidth: number = DESKTOP_MIN_WIDTH) {
  const query = `(min-width: ${minWidth}px)`

  const subscribe = useCallback(
    (callback: () => void) => {
      const mediaQuery = window.matchMedia(query)
      mediaQuery.addEventListener('change', callback)

      return () => mediaQuery.removeEventListener('change', callback)
    },
    [query]
  )

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => true
  )
}
