import { KEEP_PREVIOUS_DATA } from '@/shared/constants/ui/queryOptions'
import { useState } from 'react'
import {
  useRentalContractControllerCount,
  useRentalContractControllerFind,
} from '@/api/generated/api'
import type { RentalContractFilterIncludeItem } from '@/api/generated/models'
import { useListPagination } from '@/shared/hooks/ui/useListPagination'
import { useBrokerListParams } from '@/shared/hooks/search/useBrokerListParams'
import { toLikePattern } from '@/shared/utils/text/toLikePattern'
import { recordOrderToFilter, type RecordOrderBy } from '@/shared/utils/record/recordDates'

export type RentalContractFiltersValues = {
  situation: string
  ownerId: string
  tenantId: string
  brokerCode: string
  stipulaDateFrom: string
  stipulaDateTo: string
  startDateFrom: string
  startDateTo: string
  onlyMine: boolean
  // vazio = ordem padrão (início do contrato, mais recente primeiro)
  orderBy: RecordOrderBy | ''
}

export const emptyRentalContractFilters: RentalContractFiltersValues = {
  situation: '',
  ownerId: '',
  tenantId: '',
  brokerCode: '',
  stipulaDateFrom: '',
  stipulaDateTo: '',
  startDateFrom: '',
  startDateTo: '',
  onlyMine: false,
  orderBy: '',
}

// Relações que a janela do contrato precisa
export const RENTAL_CONTRACT_INCLUDE: RentalContractFilterIncludeItem[] = [
  { relation: 'property', scope: { include: [{ relation: 'responsibleBroker' }] } },
  { relation: 'tenant' },
  { relation: 'owner' },
  { relation: 'lastChangedBy' },
  { relation: 'rentalContractOwners', scope: { include: [{ relation: 'person' }] } },
  { relation: 'rentalContractTenants', scope: { include: [{ relation: 'person' }] } },
]

function buildWhere(search: string, filters: RentalContractFiltersValues) {
  const conditions: Record<string, unknown>[] = []

  if (search) conditions.push({ number: { ilike: toLikePattern(search) } })
  if (filters.situation) conditions.push({ situation: filters.situation })
  if (filters.ownerId) conditions.push({ ownerId: filters.ownerId })
  if (filters.tenantId) conditions.push({ tenantId: filters.tenantId })
  if (filters.stipulaDateFrom) conditions.push({ stipulaDate: { gte: filters.stipulaDateFrom } })
  if (filters.stipulaDateTo) {
    conditions.push({ stipulaDate: { lte: `${filters.stipulaDateTo}T23:59:59.999Z` } })
  }
  if (filters.startDateFrom) conditions.push({ startDate: { gte: filters.startDateFrom } })
  if (filters.startDateTo) {
    conditions.push({ startDate: { lte: `${filters.startDateTo}T23:59:59.999Z` } })
  }


  return conditions.length === 0 ? undefined : conditions.length === 1 ? conditions[0] : { and: conditions }
}

export function useRentalContractList() {
  const { search, debouncedSearch, page, setPage, pageSize, skip, onSearchChange } =
    useListPagination()
  const [filters, setFiltersState] = useState<RentalContractFiltersValues>(emptyRentalContractFilters)

  const where = buildWhere(debouncedSearch, filters)
  const brokerParams = useBrokerListParams(filters)

  const { data: contracts, isLoading } = useRentalContractControllerFind({
    ...brokerParams,
    filter: {
      where,
      include: RENTAL_CONTRACT_INCLUDE,
      order: filters.orderBy ? recordOrderToFilter(filters.orderBy) : ['startDate DESC'],
      limit: pageSize,
      skip,
    },
  }, KEEP_PREVIOUS_DATA)

  const { data: countResult } = useRentalContractControllerCount({ where, ...brokerParams }, KEEP_PREVIOUS_DATA)

  function setFilters(next: RentalContractFiltersValues) {
    setFiltersState(next)
    setPage(1)
  }

  return {
    contracts: contracts ?? [],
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
