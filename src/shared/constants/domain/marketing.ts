import { CRM_BASE_PATH } from '@/shared/lib/crmBasePath'

export const MARKETING_LEAD_PARAM = 'leadId'
export const MARKETING_PROPERTY_PARAM = 'propertyId'
const IDS_SEPARATOR = ','

// Link para a tela de envio já com richieste como destinatárias e imóveis selecionados (um ou vários)
export function getMarketingBulkSendLink(leadIds: string[], propertyIds: string[]): string {
  const params = new URLSearchParams({
    [MARKETING_LEAD_PARAM]: leadIds.join(IDS_SEPARATOR),
    [MARKETING_PROPERTY_PARAM]: propertyIds.join(IDS_SEPARATOR),
  })

  return `${CRM_BASE_PATH}/marketing/invia?${params.toString()}`
}

export function getMarketingSendLink(leadId: string, propertyId: string): string {
  return getMarketingBulkSendLink([leadId], [propertyId])
}

export function parseMarketingIds(value: string | null): string[] {
  return value ? [...new Set(value.split(IDS_SEPARATOR).filter(Boolean))] : []
}
