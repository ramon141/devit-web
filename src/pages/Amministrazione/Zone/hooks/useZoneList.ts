import { KEEP_PREVIOUS_DATA } from '@/shared/constants/ui/queryOptions'
import { useState } from 'react'
import { useZoneControllerCount, useZoneControllerFind } from '@/api/generated/api'
import { useListPagination } from '@/shared/hooks/ui/useListPagination'
import { toLikePattern } from '@/shared/utils/text/toLikePattern'

export type ZoneFiltersValues = {
  cityId: string
  region: string
}

function buildWhere(search: string, { cityId, region }: ZoneFiltersValues) {
  const where = {
    ...(search && { name: { ilike: toLikePattern(search) } }),
    ...(cityId && { cityId }),
    ...(region && { region }),
  }

  return Object.keys(where).length > 0 ? where : undefined
}

export function useZoneList() {
  const { search, debouncedSearch, page, setPage, pageSize, skip, onSearchChange } =
    useListPagination()

  const [filters, setFilters] = useState<ZoneFiltersValues>({ cityId: '', region: '' })
  const where = buildWhere(debouncedSearch, filters)

  function handleFiltersChange(next: ZoneFiltersValues) {
    setFilters(next)
    setPage(1)
  }

  const { data: zones, isLoading } = useZoneControllerFind({
    filter: { where, order: ['name ASC'], include: [{ relation: 'cityRef' }], limit: pageSize, skip },
  }, KEEP_PREVIOUS_DATA)

  const { data: countResult } = useZoneControllerCount({ where }, KEEP_PREVIOUS_DATA)

  return {
    zones: zones ?? [],
    isLoading,
    totalItems: countResult?.count ?? 0,
    pageSize,
    page,
    setPage,
    search,
    onSearchChange,
    filters,
    setFilters: handleFiltersChange,
  }
}
