import { useState } from 'react'

const STORAGE_KEY = 'property.floatingMenu'

function readPreference(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

export function useFloatingMenuPreference() {
  const [floating, setValue] = useState(readPreference)

  function setFloating(next: boolean) {
    setValue(next)

    try {
      localStorage.setItem(STORAGE_KEY, String(next))
    } catch {
      // localStorage indisponível: mantém só em memória
    }
  }

  return { floating, setFloating }
}
