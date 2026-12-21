import { KEEP_PREVIOUS_DATA } from '@/shared/constants/ui/queryOptions'
import { useZoneControllerCount, useZoneControllerFind } from '@/api/generated/api'
import { useListPagination } from '@/shared/hooks/ui/useListPagination'
import { toLikePattern } from '@/shared/utils/text/toLikePattern'

export function useZoneList() {
  const { search, debouncedSearch, page, setPage, pageSize, skip, onSearchChange } =
    useListPagination()

  const where = debouncedSearch ? { name: { ilike: toLikePattern(debouncedSearch) } } : undefined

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
  }
}
