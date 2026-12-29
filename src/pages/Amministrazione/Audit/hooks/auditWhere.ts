import dayjs from 'dayjs'
import type { AuditLogFilterWhere } from '@/api/generated/models'

const UUID_PATTERN = /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i
const IPV4_PATTERN = /^((25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(25[0-5]|2[0-4]\d|1?\d?\d)$/
const IPV6_PATTERN = /^(([\da-f]{1,4}:){7}[\da-f]{1,4}|([\da-f]{1,4}:)*:(:[\da-f]{1,4})*)$/i

export type AuditFiltersValues = {
  action: string
  entity: string
  userId: string
  propertyId: string
  source: string
  category: string
  entityId: string
  ip: string
  dateFrom: string
  dateTo: string
}

export const emptyAuditFilters: AuditFiltersValues = {
  action: '',
  entity: '',
  userId: '',
  propertyId: '',
  source: '',
  category: '',
  entityId: '',
  ip: '',
  dateFrom: '',
  dateTo: '',
}

export const isValidEntityId = (value: string) => UUID_PATTERN.test(value)

export const isValidIp = (value: string) => IPV4_PATTERN.test(value) || IPV6_PATTERN.test(value)

function buildDateConditions({ dateFrom, dateTo }: AuditFiltersValues) {
  const conditions: AuditLogFilterWhere[] = []

  if (dateFrom) conditions.push({ createdAt: { gte: dayjs(dateFrom).startOf('day').toISOString() } })
  if (dateTo) conditions.push({ createdAt: { lte: dayjs(dateTo).endOf('day').toISOString() } })

  return conditions
}

export function buildAuditWhere(filters: AuditFiltersValues): AuditLogFilterWhere | undefined {
  const exactKeys = ['action', 'entity', 'userId', 'propertyId', 'source', 'category'] as const

  const conditions: AuditLogFilterWhere[] = exactKeys
    .filter((key) => filters[key])
    .map((key) => ({ [key]: filters[key] }))

  // valores incompletos são ignorados: o banco rejeita identificador ou IP parcial
  const entityId = filters.entityId.trim()
  const ip = filters.ip.trim()

  if (isValidEntityId(entityId)) conditions.push({ entityId })
  if (isValidIp(ip)) conditions.push({ ip })

  conditions.push(...buildDateConditions(filters))

  return conditions.length > 0 ? { and: conditions } : undefined
}
