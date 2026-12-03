import { describe, expect, it } from 'vitest'
import { getLeadPropertyControllerFindMockHandler } from '@/api/generated/api.msw'
import type { LeadPropertyWithRelations } from '@/api/generated/models'
import { renderHookWithProviders, server, waitFor } from '@/test'
import { useLeadPropertyInterestOptions } from '@/pages/crm/Clientes/Leads/hooks/useLeadPropertyInterestOptions'

function link(leadId: string, propertyId: string, title: string): LeadPropertyWithRelations {
  return {
    id: `${leadId}-${propertyId}`,
    leadId,
    propertyId,
    property: { id: propertyId, title } as LeadPropertyWithRelations['property'],
  }
}

describe('useLeadPropertyInterestOptions', () => {
  it('T300 ordena do imóvel com mais interessados para o com menos e conta solicitações distintas', async () => {
    server.use(
      getLeadPropertyControllerFindMockHandler([
        link('l1', 'p-pouco', 'Casa Pouco'),
        link('l1', 'p-muito', 'Casa Muito'),
        link('l2', 'p-muito', 'Casa Muito'),
        link('l2', 'p-muito', 'Casa Muito'),
        link('l3', 'p-muito', 'Casa Muito'),
      ]),
    )

    const { result } = renderHookWithProviders(() => useLeadPropertyInterestOptions())

    await waitFor(() => expect(result.current.options).toHaveLength(2))

    expect(result.current.options.map((option) => option.value)).toEqual(['p-muito', 'p-pouco'])
    expect(result.current.options[0]?.label).toMatch(/Casa Muito \(3 interessati\)/)
    expect(result.current.options[1]?.label).toMatch(/Casa Pouco \(1 interessato\)/)
  })
})
