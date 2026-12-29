import {
  useMarketingWhatsappControllerQrCode,
  useMarketingWhatsappControllerStatus,
} from '@/api/generated/api'
import type { WhatsappTarget } from '@/pages/crm/Marketing/hooks/useWhatsappWebhook'

const POLL_INTERVAL_MS = 4000
const SLOW_POLL_INTERVAL_MS = 30000

export function useWhatsappConnection(target: WhatsappTarget) {
  const status = useMarketingWhatsappControllerStatus(
    { target },
    {
      query: {
        retry: false,
        refetchInterval: (query) =>
          query.state.error || query.state.data?.connected
            ? SLOW_POLL_INTERVAL_MS
            : POLL_INTERVAL_MS,
      },
    },
  )
  const connected = status.data?.connected ?? false

  const qrCode = useMarketingWhatsappControllerQrCode(
    { target },
    {
      query: {
        enabled: !connected,
        retry: false,
        refetchInterval: (query) => (query.state.error ? SLOW_POLL_INTERVAL_MS : POLL_INTERVAL_MS),
      },
    },
  )

  return { isError: status.isError, connected, qrCode: qrCode.data?.qrCodeBase64 ?? undefined }
}
