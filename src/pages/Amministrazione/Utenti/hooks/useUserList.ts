import { KEEP_PREVIOUS_DATA } from '@/shared/constants/ui/queryOptions'
import { useState } from 'react'
import { useUserControllerCount, useUserControllerFind } from '@/api/generated/api'
import type { UserAccessLevel } from '@/api/generated/models/userAccessLevel'
import { useListPagination } from '@/shared/hooks/ui/useListPagination'
import { toLikePattern } from '@/shared/utils/text/toLikePattern'

export type UserFiltersValues = {
  status: '' | 'active' | 'inactive'
  accessLevel: '' | UserAccessLevel
}

function buildWhere(search: string, { status, accessLevel }: UserFiltersValues) {
  const where = {
    ...(search && { fullName: { ilike: toLikePattern(search) } }),
    ...(status && { active: status === 'active' }),
    ...(accessLevel && { accessLevel }),
  }

  return Object.keys(where).length > 0 ? where : undefined
}

export function useUserList() {
  const { search, debouncedSearch, page, setPage, pageSize, skip, onSearchChange } =
    useListPagination()

  const [filters, setFilters] = useState<UserFiltersValues>({ status: '', accessLevel: '' })
  const where = buildWhere(debouncedSearch, filters)

  function handleFiltersChange(next: UserFiltersValues) {
    setFilters(next)
    setPage(1)
  }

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
    filters,
    setFilters: handleFiltersChange,
  }
}
