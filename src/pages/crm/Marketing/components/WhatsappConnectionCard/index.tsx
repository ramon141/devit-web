import { BotIcon, MegaphoneIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/display/card'
import type { WhatsappTarget } from '@/pages/crm/Marketing/hooks/useWhatsappWebhook'
import ConnectionBody from './ConnectionBody'
import WebhookSection from './WebhookSection'
import { useWhatsappConnection } from './useWhatsappConnection'

function WhatsappConnectionCard({ target }: { target: WhatsappTarget }) {
  const { t } = useTranslation('marketing')
  const connection = useWhatsappConnection(target)
  const Icon = target === 'chatbot' ? BotIcon : MegaphoneIcon

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-accent text-amber-700">
            <Icon className="size-5" />
          </span>
          {t(`whatsappConnection.title.${target}`)}
        </CardTitle>
      </CardHeader>

      <CardContent className="grid gap-4">
        <ConnectionBody {...connection} />
        <WebhookSection target={target} />
      </CardContent>
    </Card>
  )
}

export default WhatsappConnectionCard
