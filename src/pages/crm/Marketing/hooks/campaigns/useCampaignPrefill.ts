import type { LeadWithRelations, PropertyWithRelations } from '@/api/generated/models'
import { formatAmount } from '@/shared/utils/format/formatAmount'
import { useSearchParams } from 'react-router'
import { useLeadControllerFind, usePropertyControllerFind } from '@/api/generated/api'
import {
  MARKETING_LEAD_PARAM,
  MARKETING_PROPERTY_PARAM,
  parseMarketingIds,
} from '@/shared/constants/domain/marketing'

// Pré-preenchimento vindo da aba Compatíveis ou da richiesta (?leadId=a,b&propertyId=x,y):
// como a lista de opções é limitada a 50 itens, busca por id para garantir que apareçam marcados
export function useCampaignPrefill() {
  const [searchParams] = useSearchParams()
  const leadIds = parseMarketingIds(searchParams.get(MARKETING_LEAD_PARAM))
  const propertyIds = parseMarketingIds(searchParams.get(MARKETING_PROPERTY_PARAM))

  const { data: leads } = useLeadControllerFind(
    { filter: { where: { id: { inq: leadIds } } } },
    { query: { enabled: leadIds.length > 0 } },
  )

  const { data: properties } = usePropertyControllerFind(
    { filter: { where: { id: { inq: propertyIds } } } },
    { query: { enabled: propertyIds.length > 0 } },
  )

  return { leadIds, propertyIds, leads: leads ?? [], properties: properties ?? [] }
}

type Prefill = ReturnType<typeof useCampaignPrefill>

type LeadOption = { id: string; label: string; sublabel?: string; disabled: boolean }
type PropertyOption = { id: string; label: string; sublabel?: string }

// Coloca as richieste pré-selecionadas no topo se a busca limitada não as trouxe
export function withPrefilledLead(
  options: LeadOption[],
  prefill: Prefill,
  isEmail: boolean,
  missingContactSublabel: (contact?: string | null) => string | undefined,
): LeadOption[] {
  const known = new Set(options.map((option) => option.id))
  const missing = prefill.leads.filter((lead: LeadWithRelations) => lead.id && !known.has(lead.id))

  return [
    ...missing.map((lead) => {
      const contact = isEmail ? lead.email : lead.phone

      return {
        id: lead.id ?? '',
        label: lead.name,
        sublabel: contact ?? missingContactSublabel(contact),
        disabled: !contact,
      }
    }),
    ...options,
  ]
}

export function withPrefilledProperty(options: PropertyOption[], prefill: Prefill): PropertyOption[] {
  const known = new Set(options.map((option) => option.id))
  const missing = prefill.properties.filter(
    (property: PropertyWithRelations) => property.id && !known.has(property.id),
  )

  return [
    ...missing.map((property) => ({
      id: property.id ?? '',
      label: `${property.code} · ${property.title}`,
      sublabel: formatAmount(property.salePrice ?? property.rentPrice ?? 0),
    })),
    ...options,
  ]
}
