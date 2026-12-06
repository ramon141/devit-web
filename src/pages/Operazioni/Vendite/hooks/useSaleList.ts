import { KEEP_PREVIOUS_DATA } from '@/shared/constants/ui/queryOptions'
import { useState } from 'react'
import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import type { SaleFilterWhere } from '@/api/generated/models'
import { useSaleControllerCount, useSaleControllerFind } from '@/api/generated/api'
import { useListPagination } from '@/shared/hooks/ui/useListPagination'
import { useBrokerListParams } from '@/shared/hooks/search/useBrokerListParams'
import { toLikePattern } from '@/shared/utils/text/toLikePattern'
import { recordOrderToFilter, type RecordOrderBy } from '@/shared/utils/record/recordDates'

dayjs.extend(utc)

export type SaleFiltersValues = {
  status: string
  sellerId: string
  buyerId: string
  brokerCode: string
  saleDateFrom: string
  saleDateTo: string
  onlyMine: boolean
  // vazio = ordem padrão (data da venda, mais recente primeiro)
  orderBy: RecordOrderBy | ''
}

export const emptySaleFilters: SaleFiltersValues = {
  status: '',
  sellerId: '',
  buyerId: '',
  brokerCode: '',
  saleDateFrom: '',
  saleDateTo: '',
  onlyMine: false,
  orderBy: '',
}

function buildWhere(search: string, filters: SaleFiltersValues) {
  const conditions: SaleFilterWhere[] = []

  if (search) conditions.push({ number: { ilike: toLikePattern(search) } })
  if (filters.status) conditions.push({ status: filters.status })
  if (filters.sellerId) conditions.push({ sellerId: filters.sellerId })
  if (filters.buyerId) conditions.push({ buyerId: filters.buyerId })
  if (filters.saleDateFrom) conditions.push({ saleDate: { gte: filters.saleDateFrom } })

  if (filters.saleDateTo) {
    const endOfDay = dayjs.utc(filters.saleDateTo).endOf('day').toISOString()

    conditions.push({ saleDate: { lte: endOfDay } })
  }

  return conditions.length === 0 ? undefined : conditions.length === 1 ? conditions[0] : { and: conditions }
}

export function useSaleList() {
  const { search, debouncedSearch, page, setPage, pageSize, skip, onSearchChange } = useListPagination()
  const [filters, setFiltersState] = useState<SaleFiltersValues>(emptySaleFilters)

  const where = buildWhere(debouncedSearch, filters)
  const brokerParams = useBrokerListParams(filters)

  const { data: sales, isLoading } = useSaleControllerFind({
    ...brokerParams,
    filter: {
      where,
      include: [
        { relation: 'property', scope: { include: [{ relation: 'responsibleBroker' }] } },
        { relation: 'buyer' },
        { relation: 'seller' },
        { relation: 'lastChangedBy' },
        { relation: 'saleBuyers', scope: { include: [{ relation: 'person' }] } },
        { relation: 'saleSellers', scope: { include: [{ relation: 'person' }] } },
      ],
      order: filters.orderBy
        ? recordOrderToFilter(filters.orderBy)
        : ['saleDate DESC', 'id ASC'],
      limit: pageSize,
      skip,
    },
  }, KEEP_PREVIOUS_DATA)

  const { data: countResult } = useSaleControllerCount({ where, ...brokerParams }, KEEP_PREVIOUS_DATA)

  function setFilters(next: SaleFiltersValues) {
    setFiltersState(next)
    setPage(1)
  }

  return {
    sales: sales ?? [],
    where,
    brokerParams,
    isLoading,
    totalItems: countResult?.count ?? 0,
    pageSize,
    page,
    setPage,
    search,
    onSearchChange,
    filters,
    setFilters,
  }
}
