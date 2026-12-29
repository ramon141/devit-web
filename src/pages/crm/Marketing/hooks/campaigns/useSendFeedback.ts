import { useTranslation } from 'react-i18next'
import { useQueryClient } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import { getMarketingCampaignControllerListQueryKey } from '@/api/generated/api'
import { usePromisePopup } from '@/app/contexts/PromisePopupContext'
import type { MissingField } from '@/pages/crm/Marketing/utils/getMissingFields'
import {
  getErrorMessageFromRequest,
  type ApiErrorResponse,
} from '@/shared/utils/errors/getErrorMessageFromRequest'

type SendResponse = { sent?: number; failed?: number; skipped?: number }

type SendSummary = Required<SendResponse>

export function useSendFeedback() {
  const { t } = useTranslation('marketing')
  const { promisePopup } = usePromisePopup()
  const queryClient = useQueryClient()

  // Aviso só de erro: sem mensagem de carregamento o toast já nasce pronto
  function showMissing(missing: MissingField[]) {
    const fields = missing.map((field) => t(`sendCampaign.${field}`)).join(', ')

    promisePopup(Promise.reject(new Error(fields)), {
      pending: '',
      success: '',
      error: t('sendCampaign.missingFields', { fields }),
    })
  }

  function showResult(request: Promise<SendResponse>, onSent: (summary: SendSummary) => void) {
    let allFailed = ''

    // Nenhuma mensagem saiu: o aviso precisa ser de erro, não de sucesso
    const checked = request.then(({ sent = 0, failed = 0, skipped = 0 }) => {
      const summary = { sent, failed, skipped }

      queryClient.invalidateQueries({ queryKey: getMarketingCampaignControllerListQueryKey() })
      onSent(summary)

      if (!sent && failed) {
        allFailed = t('sendCampaign.success', summary)
        throw new Error(allFailed)
      }

      return summary
    })

    promisePopup(checked, {
      pending: t('sendCampaign.pending'),
      success: (summary) => t('sendCampaign.success', summary),
      error: (error: AxiosError<ApiErrorResponse>) =>
        allFailed || getErrorMessageFromRequest(error, t('sendCampaign.error')),
    })
  }

  return { showMissing, showResult }
}
