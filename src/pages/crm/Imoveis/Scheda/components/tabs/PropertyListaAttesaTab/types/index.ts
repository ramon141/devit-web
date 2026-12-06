export type WaitlistSubjectKind = 'lead' | 'person'

// Quem entra na fila: um cliente (person) ou uma solicitação (lead)
export type WaitlistSubjectRef = {
  kind: WaitlistSubjectKind
  id: string
}

export type WaitlistSubjectOption = {
  value: string
  label: string
  ref: WaitlistSubjectRef
}
