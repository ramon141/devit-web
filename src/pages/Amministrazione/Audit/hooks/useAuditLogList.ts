import { KEEP_PREVIOUS_DATA } from '@/shared/constants/ui/queryOptions'
import { useState } from 'react'
import { useAuditLogControllerCount, useAuditLogControllerFind } from '@/api/generated/api'
import { AUDIT_PAGE_SIZE as PAGE_SIZE } from '@/shared/constants/ui/pagination'
import { useDebouncedValue } from '@/shared/hooks/ui/useDebouncedValue'
import { buildAuditWhere, emptyAuditFilters, type AuditFiltersValues } from './auditWhere'

export function useAuditLogList() {
  const [page, setPage] = useState(1)
  const [filters, setFiltersState] = useState<AuditFiltersValues>(emptyAuditFilters)
  const entityId = useDebouncedValue(filters.entityId)
  const ip = useDebouncedValue(filters.ip)
  const where = buildAuditWhere({ ...filters, entityId, ip })

  const { data: logs, isLoading } = useAuditLogControllerFind({
    filter: {
      where,
      order: ['createdAt DESC'],
      limit: PAGE_SIZE,
      skip: (page - 1) * PAGE_SIZE,
    },
  }, KEEP_PREVIOUS_DATA)

  const { data: countResult } = useAuditLogControllerCount({ where }, KEEP_PREVIOUS_DATA)

  function setFilters(next: AuditFiltersValues) {
    setFiltersState(next)
    setPage(1)
  }

  return {
    filters,
    setFilters,
    logs: logs ?? [],
    isLoading,
    totalItems: countResult?.count ?? 0,
    pageSize: PAGE_SIZE,
    page,
    setPage,
  }
}
