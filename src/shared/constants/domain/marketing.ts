import { CRM_BASE_PATH } from '@/shared/lib/crmBasePath'

export const MARKETING_TAB_PARAM = 'tab'
export const MARKETING_TAB_DASHBOARD = 'dashboard'
export const MARKETING_TAB_SEND = 'invia'
export const MARKETING_LEAD_PARAM = 'leadId'
export const MARKETING_PROPERTY_PARAM = 'propertyId'

export const MARKETING_TAB_MATCHES = 'compativeis'
const IDS_SEPARATOR = ','

// Link para a aba Invia já com richieste como destinatárias e imóveis selecionados (um ou vários)
export function getMarketingBulkSendLink(leadIds: string[], propertyIds: string[]): string {
  const params = new URLSearchParams({
    [MARKETING_TAB_PARAM]: MARKETING_TAB_SEND,
    [MARKETING_LEAD_PARAM]: leadIds.join(IDS_SEPARATOR),
    [MARKETING_PROPERTY_PARAM]: propertyIds.join(IDS_SEPARATOR),
  })

  return `${CRM_BASE_PATH}/marketing?${params.toString()}`
}

export function getMarketingSendLink(leadId: string, propertyId: string): string {
  return getMarketingBulkSendLink([leadId], [propertyId])
}

export function parseMarketingIds(value: string | null): string[] {
  return value ? [...new Set(value.split(IDS_SEPARATOR).filter(Boolean))] : []
}
