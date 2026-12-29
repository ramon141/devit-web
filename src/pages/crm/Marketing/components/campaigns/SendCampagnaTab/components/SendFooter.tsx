import { useState } from 'react'
import { SendIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/display/button'
import { Card, CardContent } from '@/components/ui/display/card'
import type { Campaign, SendResult } from '../types'

interface SendFooterProps {
  campaign: Campaign
  blocked: boolean
}

function SendFooter({ campaign, blocked }: SendFooterProps) {
  const { t } = useTranslation('marketing')
  const [lastResult, setLastResult] = useState<SendResult | null>(null)

  return (
    <Card className="sticky bottom-0 z-10 shadow-lg xl:col-span-2">
      <CardContent className="flex flex-wrap items-center gap-3 pr-16">
        <div className="grid text-sm">
          <span className="font-medium">
            {t('sendCampaign.footerSummary', {
              recipients: campaign.personIds.length + campaign.leadIds.length,
              properties: campaign.propertyIds.length,
            })}
          </span>

          {lastResult && (
            <span className="text-muted-foreground">
              {t('sendCampaign.lastResult', lastResult)}
            </span>
          )}
        </div>

        <Button
          type="button"
          disabled={!campaign.canSend || campaign.isSending || blocked}
          onClick={() => campaign.onSend(setLastResult)}
          className="ml-auto"
        >
          <SendIcon data-icon="inline-start" />
          {t('sendCampaign.sendLabel')}
        </Button>
      </CardContent>
    </Card>
  )
}

export default SendFooter
