import { KEEP_PREVIOUS_DATA } from '@/shared/constants/ui/queryOptions'
import { useUserControllerCount, useUserControllerFind } from '@/api/generated/api'
import { useListPagination } from '@/shared/hooks/ui/useListPagination'
import { toLikePattern } from '@/shared/utils/text/toLikePattern'

export function useUserList() {
  const { search, debouncedSearch, page, setPage, pageSize, skip, onSearchChange } =
    useListPagination()

  const where = debouncedSearch ? { fullName: { ilike: toLikePattern(debouncedSearch) } } : undefined

  const { data: users, isLoading } = useUserControllerFind({
    filter: { where, order: ['fullName ASC'], limit: pageSize, skip },
  }, KEEP_PREVIOUS_DATA)

  const { data: countResult } = useUserControllerCount({ where }, KEEP_PREVIOUS_DATA)

  return {
    users: users ?? [],
    isLoading,
    totalItems: countResult?.count ?? 0,
    pageSize,
    page,
    setPage,
    search,
    onSearchChange,
  }
}
