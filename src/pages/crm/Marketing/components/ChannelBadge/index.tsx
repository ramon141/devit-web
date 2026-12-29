import { MailIcon, MessageCircleIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { CommunicationTemplateChannel } from '@/api/generated/models/communicationTemplateChannel'
import { CHANNEL_TONES } from '@/pages/crm/Marketing/utils/channelTones'
import { cn } from '@/shared/lib/utils'

interface ChannelBadgeProps {
  channel: CommunicationTemplateChannel
}

function ChannelBadge({ channel }: ChannelBadgeProps) {
  const { t } = useTranslation('marketing')
  const isEmail = channel === CommunicationTemplateChannel.email
  const Icon = isEmail ? MailIcon : MessageCircleIcon

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium',
        CHANNEL_TONES[channel]
      )}
    >
      <Icon className="size-3.5" />
      {t(`templateChannelOptions.${channel}`)}
    </span>
  )
}

export default ChannelBadge
