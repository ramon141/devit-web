import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLeadControllerFind, useLeadPropertyControllerFind } from '@/api/generated/api'
import { getLeadStatusOptions } from '@/pages/crm/Clientes/Leads/schemas/leadSchema'
import { UserInfo } from '@/app/auth'
import type { LeadWithRelations } from '@/api/generated/models'

export type LeadBoardFilters = {
  source: string
  requestType: string
  assignedToId: string
  propertyIds: string[]
  onlyMine: boolean
  search: string
}

export const emptyLeadBoardFilters: LeadBoardFilters = {
  source: '',
  requestType: '',
  assignedToId: '',
  propertyIds: [],
  onlyMine: false,
  search: '',
}

function matchesFilters(
  lead: LeadWithRelations,
  filters: LeadBoardFilters,
  propertyLeadIds: Set<string>,
): boolean {
  if (filters.propertyIds.length > 0 && !propertyLeadIds.has(lead.id ?? '')) return false
  if (filters.source && lead.source !== filters.source) return false
  if (filters.requestType && lead.requestType !== filters.requestType) return false

  const currentUserId = UserInfo.getUserId()
  if (filters.onlyMine && lead.assignedToId !== currentUserId) return false
  if (!filters.onlyMine && filters.assignedToId && lead.assignedToId !== filters.assignedToId) {
    return false
  }

  if (filters.search) {
    const term = filters.search.toLowerCase()
    const haystack = `${lead.name ?? ''} ${lead.subject ?? ''}`.toLowerCase()
    if (!haystack.includes(term)) return false
  }

  return true
}

export function useLeadBoard() {
  const { t } = useTranslation('clientes')
  const [filters, setFilters] = useState<LeadBoardFilters>(emptyLeadBoardFilters)
  const { data: leads, isLoading } = useLeadControllerFind({
    filter: {
      order: ['createdAt DESC'],
      include: [
        { relation: 'category' },
        { relation: 'lastChangedBy' },
        { relation: 'leadCities' },
        { relation: 'leadNeighborhoods', scope: { include: [{ relation: 'neighborhood' }] } },
      ],
    },
  }, { query: { meta: { isList: true } } })

  // Solicitações ligadas ao imóvel escolhido (sugeridas pelo cruzamento ou manuais)
  const { data: propertyLinks } = useLeadPropertyControllerFind(
    { filter: { where: { propertyId: { inq: filters.propertyIds } }, fields: { leadId: true } } },
    { query: { enabled: filters.propertyIds.length > 0 } },
  )
  const propertyLeadIds = new Set((propertyLinks ?? []).map((link) => link.leadId))

  const filteredLeads = (leads ?? []).filter((lead: LeadWithRelations) =>
    matchesFilters(lead, filters, propertyLeadIds),
  )

  const columns = getLeadStatusOptions(t).map((status) => ({
    status: status.value,
    label: status.label,
    leads: filteredLeads.filter((lead: LeadWithRelations) => lead.status === status.value),
  }))

  return { columns, leads: filteredLeads, isLoading, filters, setFilters }
}
