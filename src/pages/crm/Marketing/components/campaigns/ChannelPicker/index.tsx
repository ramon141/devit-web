import { CircleHelpIcon, MailIcon, MessageCircleIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { MarketingCampaignControllerSendBodyChannel } from '@/api/generated/models/marketingCampaignControllerSendBodyChannel'
import { Button } from '@/components/ui/display/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/overlay/popover'

interface ChannelPickerProps {
  channel: MarketingCampaignControllerSendBodyChannel
  onChange: (channel: MarketingCampaignControllerSendBodyChannel) => void
  whatsappUnavailableReason: string | null
}

function ChannelPicker({ channel, onChange, whatsappUnavailableReason }: ChannelPickerProps) {
  const { t } = useTranslation('marketing')
  const { email, whatsapp } = MarketingCampaignControllerSendBodyChannel

  return (
    <div className="flex items-center gap-2">
      <Button
        type="button"
        variant={channel === email ? 'default' : 'outline'}
        onClick={() => onChange(email)}
      >
        <MailIcon data-icon="inline-start" />
        {t('templateChannelOptions.email')}
      </Button>

      {whatsappUnavailableReason === null ? (
        <Button
          type="button"
          variant={channel === whatsapp ? 'default' : 'outline'}
          onClick={() => onChange(whatsapp)}
        >
          <MessageCircleIcon data-icon="inline-start" />
          {t('templateChannelOptions.whatsapp')}
        </Button>
      ) : (
        // Usa aria-disabled: um botão com disabled não abriria a explicação
        <Popover>
          <PopoverTrigger
            openOnHover
            aria-disabled
            render={<Button type="button" variant="outline" className="cursor-help opacity-50" />}
          >
            <MessageCircleIcon data-icon="inline-start" />
            {t('templateChannelOptions.whatsapp')}
            <CircleHelpIcon data-icon="inline-end" />
          </PopoverTrigger>

          <PopoverContent className="w-64 text-sm">{whatsappUnavailableReason}</PopoverContent>
        </Popover>
      )}
    </div>
  )
}

export default ChannelPicker
