import { useQueryClient } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import { useTranslation } from 'react-i18next'
import {
  getMarketingCampaignControllerListQueryKey,
  useMarketingCampaignControllerSend,
} from '@/api/generated/api'
import type { LeadPropertyWithRelations } from '@/api/generated/models'
import type { MarketingCampaignControllerSendBodyChannel } from '@/api/generated/models/marketingCampaignControllerSendBodyChannel'
import { MarketingCampaignControllerSendBodyLayout } from '@/api/generated/models/marketingCampaignControllerSendBodyLayout'
import { usePromisePopup } from '@/app/contexts/PromisePopupContext'
import {
  getErrorMessageFromRequest,
  type ApiErrorResponse,
} from '@/shared/utils/errors/getErrorMessageFromRequest'

// Modelo próprio e fixo: assunto, texto e cartões dos imóveis são montados pelo servidor
function buildBody(
  channel: MarketingCampaignControllerSendBodyChannel,
  picked: LeadPropertyWithRelations[],
) {
  const leadIds = [...new Set(picked.map((match) => match.leadId))]

  return {
    channel,
    personIds: [],
    leadIds,
    // Cada cliente recebe só os imóveis marcados para ele
    leadProperties: leadIds.map((leadId) => ({
      leadId,
      propertyIds: picked.filter((match) => match.leadId === leadId).map((match) => match.propertyId),
    })),
    layout: MarketingCampaignControllerSendBodyLayout.compatible,
    propertyIds: [...new Set(picked.map((match) => match.propertyId))],
  }
}

export function useSendCompatible(onSent: () => void) {
  const { t } = useTranslation('marketing')
  const queryClient = useQueryClient()
  const { promisePopup } = usePromisePopup()
  const { mutateAsync: send, isPending: sending } = useMarketingCampaignControllerSend()

  function handleSend(
    channel: MarketingCampaignControllerSendBodyChannel,
    picked: LeadPropertyWithRelations[],
  ) {
    promisePopup(send({ data: buildBody(channel, picked) }), {
      pending: t('sendCampaign.pending'),
      success: (result) => {
        queryClient.invalidateQueries({ queryKey: getMarketingCampaignControllerListQueryKey() })
        onSent()

        return t('sendCampaign.success', {
          sent: result.sent ?? 0,
          failed: result.failed ?? 0,
          skipped: result.skipped ?? 0,
        })
      },
      error: (error: AxiosError<ApiErrorResponse>) =>
        getErrorMessageFromRequest(error, t('sendCampaign.error')),
    })
  }

  return { handleSend, sending }
}
