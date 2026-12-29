import { LinkIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/display/button'
import {
  useWhatsappWebhook,
  type WhatsappTarget,
} from '@/pages/crm/Marketing/hooks/useWhatsappWebhook'

function WebhookSection({ target }: { target: WhatsappTarget }) {
  const { t } = useTranslation('marketing')
  const webhook = useWhatsappWebhook(target)

  if (webhook.isLoading || webhook.isError) return null

  return (
    <div className="grid gap-2 border-t pt-4">
      <p className="text-sm font-medium">{t('whatsappConnection.webhookTitle')}</p>

      {webhook.configured ? (
        <p className="text-sm text-emerald-700">
          {t(`whatsappConnection.webhookConfigured.${target}`)}
        </p>
      ) : (
        <div className="grid gap-2">
          <p className="text-sm text-muted-foreground">
            {t(`whatsappConnection.webhookMissing.${target}`)}
          </p>

          {webhook.expectedUrl && (
            <p className="break-all rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">
              {webhook.expectedUrl}
            </p>
          )}

          <Button
            type="button"
            className="justify-self-start"
            disabled={webhook.isRegistering}
            onClick={webhook.onRegister}
          >
            <LinkIcon data-icon="inline-start" />
            {t('whatsappConnection.webhookRegister')}
          </Button>
        </div>
      )}
    </div>
  )
}

export default WebhookSection
