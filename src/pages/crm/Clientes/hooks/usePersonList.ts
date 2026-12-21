import { KEEP_PREVIOUS_DATA } from '@/shared/constants/ui/queryOptions'
import { useState } from 'react'
import { usePersonControllerCount, usePersonControllerFind } from '@/api/generated/api'
import type { PersonFilterWhere } from '@/api/generated/models'
import { useListPagination } from '@/shared/hooks/ui/useListPagination'
import { toLikePattern } from '@/shared/utils/text/toLikePattern'
import {
  DEFAULT_RECORD_ORDER_BY,
  recordOrderToFilter,
  toRecordOrderBy,
  type RecordOrderBy,
} from '@/shared/utils/record/recordDates'
import { ADDRESS_WITH_CITY_INCLUDE } from '@/shared/constants/domain/cities'

export function usePersonList() {
  const { search, debouncedSearch, page, setPage, pageSize, skip, onSearchChange } =
    useListPagination()
  const [roleFilter, setRoleFilterState] = useState('')

  const [orderBy, setOrderByState] = useState<RecordOrderBy>(DEFAULT_RECORD_ORDER_BY)

  function setOrderBy(value: string) {
    setOrderByState(toRecordOrderBy(value))
    setPage(1)
  }

  function setRoleFilter(value: string) {
    setRoleFilterState(value)
    setPage(1)
  }

  const conditions: PersonFilterWhere[] = []

  if (debouncedSearch) {
    conditions.push({ name: { ilike: toLikePattern(debouncedSearch) } })
  }

  if (roleFilter) {
    conditions.push({ role: roleFilter })
  }

  const where =
    conditions.length === 0 ? undefined : conditions.length === 1 ? conditions[0] : { and: conditions }

  const { data: people, isLoading } = usePersonControllerFind({
    filter: {
      where,
      order: recordOrderToFilter(orderBy),
      limit: pageSize,
      skip,
      include: [
        ADDRESS_WITH_CITY_INCLUDE,
        { relation: 'responsibleBroker' },
        { relation: 'lastChangedBy' },
      ],
    },
  }, KEEP_PREVIOUS_DATA)

  const { data: countResult } = usePersonControllerCount({ where }, KEEP_PREVIOUS_DATA)

  return {
    people: people ?? [],
    where,
    isLoading,
    totalItems: countResult?.count ?? 0,
    pageSize,
    page,
    setPage,
    search,
    onSearchChange,
    roleFilter,
    setRoleFilter,
    orderBy,
    setOrderBy,
  }
}
