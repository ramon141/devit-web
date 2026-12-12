import { useState } from 'react'
import type { LeadWithRelations } from '@/api/generated/models'
import type { SenderOffice } from '@/shared/constants/domain/senderOffice'

// Sugere o escritório da richiesta pré-selecionada; a escolha manual prevalece
export function useSenderOffice(prefilledLeads: LeadWithRelations[]) {
  const [chosen, setSenderOffice] = useState<SenderOffice | '' | null>(null)
  const suggested = prefilledLeads.find((lead) => lead.assignedReception)?.assignedReception
  const senderOffice: SenderOffice | '' = chosen ?? suggested ?? ''

  return { senderOffice, setSenderOffice }
}
