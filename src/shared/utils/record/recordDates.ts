import type { User } from '@/api/generated/models'

// Campos de auditoria comuns a Person, Lead e PurchaseProposal
export type RecordDates = {
  createdAt?: string | null
  updatedAt?: string | null
  lastChangedAt?: string | null
  createdBy?: Pick<User, 'fullName'> | null
  lastChangedBy?: Pick<User, 'fullName' | 'brokerCode' | 'calendarColor'> | null
}

export type RecordOrderBy = 'createdAt_desc' | 'createdAt_asc' | 'updatedAt_desc' | 'updatedAt_asc'

export const DEFAULT_RECORD_ORDER_BY: RecordOrderBy = 'createdAt_desc'

// updatedAt_* ordena por updatedAt (inclui alterações automáticas do sistema)
const RECORD_ORDER_MAP: Record<RecordOrderBy, string> = {
  createdAt_desc: 'createdAt DESC',
  createdAt_asc: 'createdAt ASC',
  updatedAt_desc: 'updatedAt DESC',
  updatedAt_asc: 'updatedAt ASC',
}

export function toRecordOrderBy(value: string): RecordOrderBy {
  return value in RECORD_ORDER_MAP ? (value as RecordOrderBy) : DEFAULT_RECORD_ORDER_BY
}

// Desempate por id evita repetir/pular linhas entre páginas quando os timestamps empatam
export function recordOrderToFilter(orderBy: RecordOrderBy): string[] {
  return [RECORD_ORDER_MAP[orderBy], 'id ASC']
}

// A última alteração usa lastChangedAt (feita por uma pessoa); sem ele, cai no updatedAt
export function resolveLastChangeDate(record: RecordDates) {
  return record.lastChangedAt ?? record.updatedAt
}
