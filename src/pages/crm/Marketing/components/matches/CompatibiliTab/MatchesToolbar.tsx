import { useTranslation } from 'react-i18next'
import type { MarketingCampaignControllerSendBodyChannel } from '@/api/generated/models/marketingCampaignControllerSendBodyChannel'
import { Card, CardContent } from '@/components/ui/display/card'
import ChannelPicker from '@/pages/crm/Marketing/components/campaigns/ChannelPicker'
import SendBar from './SendBar'

export type MatchesToolbarProps = {
  channel: MarketingCampaignControllerSendBodyChannel
  onChannelChange: (channel: MarketingCampaignControllerSendBodyChannel) => void
  selectableCount: number
  allSelected: boolean
  onToggleAll: () => void
  clients: number
  properties: number
  sending: boolean
  onSend: () => void
}

function MatchesToolbar(props: MatchesToolbarProps) {
  const { t } = useTranslation('marketing')

  return (
    <Card className="sticky top-0 z-10 shadow-sm">
      <CardContent className="grid gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <ChannelPicker
            channel={props.channel}
            onChange={props.onChannelChange}
            whatsappUnavailableReason={null}
          />
          <span className="text-sm text-muted-foreground">{t('matches.fixedTemplate')}</span>
        </div>

        <SendBar {...props} />
      </CardContent>
    </Card>
  )
}

export default MatchesToolbar
