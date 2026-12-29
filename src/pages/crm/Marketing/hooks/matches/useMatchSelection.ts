import { useState } from 'react'
import type { LeadPropertyWithRelations } from '@/api/generated/models'

// Junta os ids à seleção ou, se todos já estiverem marcados, remove todos
function toggleIds(current: string[], ids: string[]) {
  return ids.every((id) => current.includes(id))
    ? current.filter((id) => !ids.includes(id))
    : [...new Set([...current, ...ids])]
}

// Sem e-mail (ou telefone, no WhatsApp) o cliente não pode ser marcado
export function useMatchSelection(matches: LeadPropertyWithRelations[], isEmail: boolean) {
  const [selected, setSelected] = useState<string[]>([])

  const isReachable = (match: LeadPropertyWithRelations) =>
    Boolean(isEmail ? match.lead?.email : match.lead?.phone)

  const selectable = matches.filter(isReachable)
  const picked = selectable.filter((match) => selected.includes(match.id ?? ''))
  const allSelected = selectable.length > 0 && picked.length === selectable.length

  function toggle(id: string) {
    setSelected((current) => toggleIds(current, [id]))
  }

  function toggleGroup(items: LeadPropertyWithRelations[]) {
    const ids = items.filter(isReachable).map((match) => match.id ?? '')

    setSelected((current) => toggleIds(current, ids))
  }

  function toggleAll() {
    setSelected(allSelected ? [] : selectable.map((match) => match.id ?? ''))
  }

  return {
    selected,
    picked,
    selectable,
    allSelected,
    isReachable,
    toggle,
    toggleGroup,
    toggleAll,
    clear: () => setSelected([]),
  }
}
