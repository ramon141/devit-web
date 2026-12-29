import { useEffect, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import {
  getPropertyControllerFindQueryOptions,
  usePropertyControllerCount,
  usePropertyControllerFind,
} from '@/api/generated/api'
import { KEEP_PREVIOUS_DATA } from '@/shared/constants/ui/queryOptions'
import type { PropertyControllerFindParams, PropertyWithRelations } from '@/api/generated/models'
import { useDebouncedValue } from '@/shared/hooks/ui/useDebouncedValue'
import { PAGE_SIZE } from '@/shared/constants/ui/pagination'

import { useCategoryKinds, type PropertyCategoryKind } from '@/pages/crm/Imoveis/hooks/form/useCategoryKinds'
import { toLikePattern } from '@/shared/utils/text/toLikePattern'
import { ADDRESS_WITH_CITY_INCLUDE } from '@/shared/constants/domain/cities'

const MAP_LIMIT = 300

export type PropertyRow = PropertyWithRelations

export type PropertyOrderBy =
  | 'createdAt_desc'
  | 'createdAt_asc'
  | 'code_asc'
  | 'code_desc'
  | 'salePrice_asc'
  | 'salePrice_desc'

export type PropertyFiltersValues = {
  categoryId: string
  purpose: string
  status: string
  priceMin: string
  priceMax: string
  ownerId: string
  bedroomsMin: string
  bedroomsMax: string
  bathroomsMin: string
  bathroomsMax: string
  areaMin: string
  areaMax: string
  orderBy: PropertyOrderBy
  onlyMine: boolean
  brokerCode: string
  kind: PropertyCategoryKind | ''
  cityId: string
  onlyPrestige: boolean
  onlyAuction: boolean
}

export const emptyPropertyFilters: PropertyFiltersValues = {
  categoryId: '',
  purpose: '',
  status: '',
  priceMin: '',
  priceMax: '',
  ownerId: '',
  bedroomsMin: '',
  bedroomsMax: '',
  bathroomsMin: '',
  bathroomsMax: '',
  areaMin: '',
  areaMax: '',
  orderBy: 'createdAt_desc',
  onlyMine: false,
  brokerCode: '',
  kind: '',
  cityId: '',
  onlyPrestige: false,
  onlyAuction: false,
}

function getPriceField(purpose: string) {
  return purpose === 'rent' ? 'rentPrice' : 'salePrice'
}

function buildOrder(filters: PropertyFiltersValues): string[] {
  const priceField = getPriceField(filters.purpose)

  const orderByMap: Record<PropertyOrderBy, string[]> = {
    createdAt_desc: ['createdAt DESC'],
    createdAt_asc: ['createdAt ASC'],
    code_asc: ['code ASC'],
    code_desc: ['code DESC'],
    salePrice_asc: [`${priceField} ASC`],
    salePrice_desc: [`${priceField} DESC`],
  }

  return orderByMap[filters.orderBy]
}

function buildPriceConditions(filters: PropertyFiltersValues): Record<string, unknown>[] {
  const isPriceOrder = filters.orderBy === 'salePrice_asc' || filters.orderBy === 'salePrice_desc'
  const hasRange = Boolean(filters.priceMin || filters.priceMax)

  if (!hasRange && !isPriceOrder) return []

  const fields = filters.purpose
    ? [getPriceField(filters.purpose)]
    : isPriceOrder
      ? ['salePrice']
      : ['salePrice', 'rentPrice']

  const perField = fields.map((field) => {
    const bounds: Record<string, unknown>[] = []

    if (filters.priceMin) bounds.push({ [field]: { gte: Number(filters.priceMin) } })
    if (filters.priceMax) bounds.push({ [field]: { lte: Number(filters.priceMax) } })
    if (!hasRange) bounds.push({ [field]: { neq: null } })

    return { and: bounds }
  })

  return perField.length === 1 ? perField : [{ or: perField }]
}

function buildWhere(search: string, filters: PropertyFiltersValues, kindCategoryIds: string[] | undefined) {
  const conditions: Record<string, unknown>[] = []

  if (search) {
    conditions.push({
      or: [
        { title: { ilike: toLikePattern(search) } },
        { code: { ilike: toLikePattern(search) } },
        { description: { ilike: toLikePattern(search) } },
      ],
    })
  }
  if (filters.categoryId) conditions.push({ categoryId: filters.categoryId })
  if (kindCategoryIds) conditions.push({ categoryId: { inq: kindCategoryIds } })
  if (filters.purpose) conditions.push({ purpose: filters.purpose })
  if (filters.status) conditions.push({ status: filters.status })
  if (filters.ownerId) conditions.push({ ownerId: filters.ownerId })
  conditions.push(...buildPriceConditions(filters))
  if (filters.bedroomsMin) conditions.push({ bedrooms: { gte: Number(filters.bedroomsMin) } })
  if (filters.bedroomsMax) conditions.push({ bedrooms: { lte: Number(filters.bedroomsMax) } })
  if (filters.bathroomsMin) conditions.push({ bathrooms: { gte: Number(filters.bathroomsMin) } })
  if (filters.bathroomsMax) conditions.push({ bathrooms: { lte: Number(filters.bathroomsMax) } })
  if (filters.areaMin) conditions.push({ areaSqm: { gte: Number(filters.areaMin) } })
  if (filters.areaMax) conditions.push({ areaSqm: { lte: Number(filters.areaMax) } })

  return conditions.length > 0 ? { and: conditions } : undefined
}

const LIST_INCLUDE: NonNullable<PropertyControllerFindParams['filter']>['include'] = [
  { relation: 'category' },
  ADDRESS_WITH_CITY_INCLUDE,
  { relation: 'owner' },
  {
    relation: 'propertyPhotos',
    scope: {
      fields: { id: true, propertyId: true, cover: true, attachmentId: true },
      include: [{ relation: 'attachment', scope: { fields: { id: true, url: true, path: true } } }],
    },
  },
  { relation: 'propertyDetail' },
  { relation: 'createdBy' },
  { relation: 'responsibleBroker' },
  { relation: 'lastChangedBy' },
]

type UsePropertyListProps = {
  // Filtros já aplicados ao abrir (ex.: imóveis de um cliente)
  initialFilters?: Partial<PropertyFiltersValues>
}

export function usePropertyList({ initialFilters }: UsePropertyListProps = {}) {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [filters, setFiltersState] = useState<PropertyFiltersValues>({
    ...emptyPropertyFilters,
    ...initialFilters,
  })
  const debouncedSearch = useDebouncedValue(search)
  const { categoryIdsByKind } = useCategoryKinds()
  const queryClient = useQueryClient()

  const kindCategoryIds = filters.kind ? categoryIdsByKind[filters.kind] : undefined
  const where = buildWhere(debouncedSearch, filters, kindCategoryIds)
  const debouncedBrokerCode = useDebouncedValue(filters.brokerCode.trim())
  const extraFilters = {
    mine: filters.onlyMine || undefined,
    brokerCode: debouncedBrokerCode || undefined,
    prestige: filters.onlyPrestige || undefined,
    auction: filters.onlyAuction || undefined,
    cityId: filters.cityId || undefined,
  }

  const listParams = (pageNumber: number): PropertyControllerFindParams => ({
    filter: {
      where,
      include: LIST_INCLUDE,
      order: buildOrder(filters),
      limit: PAGE_SIZE,
      skip: (pageNumber - 1) * PAGE_SIZE,
    },
    ...extraFilters,
  })

  const { data: allProperties, isLoading } = usePropertyControllerFind(listParams(page), KEEP_PREVIOUS_DATA)

  const { data: countResult } = usePropertyControllerCount({ where, ...extraFilters }, KEEP_PREVIOUS_DATA)

  const properties = (allProperties ?? []) as PropertyRow[]
  const totalItems = countResult?.count ?? 0
  const hasNextPage = page * PAGE_SIZE < totalItems
  const nextPageParams = JSON.stringify(listParams(page + 1))

  // Pré-carrega a próxima página para a troca ser instantânea
  useEffect(() => {
    if (!hasNextPage) return

    queryClient.prefetchQuery(
      getPropertyControllerFindQueryOptions(JSON.parse(nextPageParams) as PropertyControllerFindParams),
    )
  }, [hasNextPage, nextPageParams, queryClient])

  function handleSearchChange(value: string) {
    setSearch(value)
    setPage(1)
  }

  function setFilters(next: PropertyFiltersValues) {
    setFiltersState(next)
    setPage(1)
  }

  const mapParams: PropertyControllerFindParams = {
    filter: { where, include: [{ relation: 'propertyDetail' }, { relation: 'responsibleBroker' }], order: buildOrder(filters), limit: MAP_LIMIT },
    ...extraFilters,
  }

  return {
    properties,
    where,
    mapParams,
    isLoading,
    totalItems,
    pageSize: PAGE_SIZE,
    page,
    setPage,
    search,
    onSearchChange: handleSearchChange,
    filters,
    setFilters,
  }
}

export type PropertyListState = ReturnType<typeof usePropertyList>
