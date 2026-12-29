import { useLeadPropertyControllerFind } from '@/api/generated/api'
import { LeadPropertyContactStatus, type LeadPropertyWithRelations } from '@/api/generated/models'

export const MAX_MATCHES = 200
const MAX_PER_LEAD = 10 // imóveis exibidos por cliente

export type MatchGroup = {
  leadId: string
  name: string
  items: LeadPropertyWithRelations[]
  hidden: number
}

// Agrupa por cliente (ordem de aparição) e guarda só os 10 mais compatíveis de cada um
function groupByLead(matches: LeadPropertyWithRelations[]) {
  const groups = new Map<string, MatchGroup>()

  for (const match of matches) {
    const group = groups.get(match.leadId) ?? {
      leadId: match.leadId,
      name: match.lead?.name ?? '',
      items: [],
      hidden: 0,
    }

    if (group.items.length < MAX_PER_LEAD) group.items.push(match)
    else group.hidden += 1

    groups.set(match.leadId, group)
  }

  return [...groups.values()]
}

export function useCompatibleMatches() {
  const { data, isLoading } = useLeadPropertyControllerFind({
    filter: {
      where: { contactStatus: LeadPropertyContactStatus.to_contact },
      include: [{ relation: 'lead' }, { relation: 'property' }],
      order: ['matchScore DESC', 'matchedAt DESC'],
      limit: MAX_MATCHES,
    },
  })

  const valid = (data ?? []).filter((match) => match.id && match.lead && match.property)

  return { groups: groupByLead(valid), isLoading }
}
