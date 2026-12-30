import dayjs from 'dayjs'
import type { SystemLogControllerFindParams } from '@/api/generated/models'

const toList = (values: string[]) => values.join(',') || undefined

export type LogFiltersValues = {
  type: string[]
  action: string[]
  entity: string[]
  userId: string[]
  propertyId: string[]
  path: string
  statusCodes: string[]
  ip: string
  errorText: string
  dateFrom: string
  dateTo: string
}

export const emptyLogFilters: LogFiltersValues = {
  type: [],
  action: [],
  entity: [],
  userId: [],
  propertyId: [],
  path: '',
  statusCodes: [],
  ip: '',
  errorText: '',
  dateFrom: '',
  dateTo: '',
}

export function buildLogParams(filters: LogFiltersValues): SystemLogControllerFindParams {
  const { dateFrom, dateTo } = filters

  return {
    type: toList(filters.type),
    action: toList(filters.action),
    entity: toList(filters.entity),
    userId: toList(filters.userId),
    propertyId: toList(filters.propertyId),
    path: filters.path || undefined,
    statusCodes: toList(filters.statusCodes),
    ip: filters.ip.trim() || undefined,
    errorText: filters.errorText.trim() || undefined,
    from: dateFrom ? dayjs(dateFrom).startOf('day').toISOString() : undefined,
    to: dateTo ? dayjs(dateTo).endOf('day').toISOString() : undefined,
  }
}
