import { useTranslation } from 'react-i18next'
import { useLeadPropertyControllerFind } from '@/api/generated/api'
import type { SearchableSelectOption } from '@/components/fields/SearchableSelect'

type InterestedProperty = {
  title: string
  leadIds: Set<string>
}

// Imóveis com solicitações ligadas, do mais ao menos procurado, com a contagem de interessados
export function useLeadPropertyInterestOptions() {
  const { t } = useTranslation('clientes')

  const { data: links, isLoading } = useLeadPropertyControllerFind({
    filter: {
      fields: { leadId: true, propertyId: true },
      include: [{ relation: 'property', scope: { fields: { id: true, title: true } } }],
    },
  })

  const interested = new Map<string, InterestedProperty>()

  for (const link of links ?? []) {
    if (!link.property) continue

    const current = interested.get(link.propertyId) ?? {
      title: link.property.title,
      leadIds: new Set<string>(),
    }

    current.leadIds.add(link.leadId)
    interested.set(link.propertyId, current)
  }

  const options: SearchableSelectOption[] = [...interested.entries()]
    .sort(([, a], [, b]) => b.leadIds.size - a.leadIds.size || a.title.localeCompare(b.title))
    .map(([propertyId, item]) => ({
      value: propertyId,
      label: t('leads.filters.propertyInterested', { title: item.title, count: item.leadIds.size }),
    }))

  return { options, isLoading }
}
