import { useTranslation } from 'react-i18next'
import type { AxiosError } from 'axios'
import { useMarketingWhatsappControllerStatus } from '@/api/generated/api'
import type { MarketingWhatsappControllerStatus200 } from '@/api/generated/models'
import { getErrorMessageFromRequest, type ApiErrorResponse } from '@/shared/utils/errors/getErrorMessageFromRequest'

const STATUS_POLL_INTERVAL_MS = 30000

// Retorna o motivo que impede o envio por WhatsApp, ou null quando está conectado
export function useWhatsappUnavailableReason(): string | null {
  const { t } = useTranslation('marketing')

  const { data, error, isLoading } = useMarketingWhatsappControllerStatus<
    MarketingWhatsappControllerStatus200,
    AxiosError<ApiErrorResponse>
  >({ target: 'marketing' }, { query: { retry: false, refetchInterval: STATUS_POLL_INTERVAL_MS } })

  if (isLoading) return t('sendCampaign.whatsappChecking')

  if (error) return getErrorMessageFromRequest(error, t('whatsappConnection.error'))

  return data?.connected ? null : t('sendCampaign.whatsappDisconnected')
}
