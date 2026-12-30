import { useState } from 'react'
import { useSystemLogControllerFind } from '@/api/generated/api'
import { KEEP_PREVIOUS_DATA } from '@/shared/constants/ui/queryOptions'
import { AUDIT_PAGE_SIZE as PAGE_SIZE } from '@/shared/constants/ui/pagination'
import { useDebouncedValue } from '@/shared/hooks/ui/useDebouncedValue'
import { buildLogParams, emptyLogFilters, type LogFiltersValues } from './logParams'

export function useAuditLogList() {
  const [page, setPage] = useState(1)
  const [filters, setFiltersState] = useState<LogFiltersValues>(emptyLogFilters)
  const ip = useDebouncedValue(filters.ip)
  const errorText = useDebouncedValue(filters.errorText)
  const path = useDebouncedValue(filters.path)
  const params = buildLogParams({ ...filters, ip, errorText, path })

  const { data, isLoading } = useSystemLogControllerFind(
    { ...params, page, limit: PAGE_SIZE },
    KEEP_PREVIOUS_DATA,
  )

  function setFilters(next: LogFiltersValues) {
    setFiltersState(next)
    setPage(1)
  }

  return {
    logs: data?.data ?? [],
    totalItems: data?.total ?? 0,
    pageSize: PAGE_SIZE,
    params,
    filters,
    setFilters,
    isLoading,
    page,
    setPage,
  }
}
