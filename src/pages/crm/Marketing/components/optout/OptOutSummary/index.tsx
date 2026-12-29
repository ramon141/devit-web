import { MailIcon, MessageCircleIcon, UserMinusIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { CommunicationOptOutWithRelations } from '@/api/generated/models'
import StatTiles, { type StatTile } from '@/pages/crm/Marketing/components/StatTiles'
import { CHANNEL_TONES } from '@/pages/crm/Marketing/utils/channelTones'

interface OptOutSummaryProps {
  optOuts: CommunicationOptOutWithRelations[]
  isLoading: boolean
}

// ponytail: conta só o que a lista carrega (até 100); acima disso usar o count da API
function OptOutSummary({ optOuts, isLoading }: OptOutSummaryProps) {
  const { t } = useTranslation('marketing')
  const emails = optOuts.filter((optOut) => optOut.channel === 'email').length

  const stats: StatTile[] = [
    {
      label: t('rimozioniTab.total'),
      value: optOuts.length,
      icon: UserMinusIcon,
      tone: 'bg-accent text-amber-700',
    },
    {
      label: t('templateChannelOptions.email'),
      value: emails,
      icon: MailIcon,
      tone: CHANNEL_TONES.email,
    },
    {
      label: t('templateChannelOptions.whatsapp'),
      value: optOuts.length - emails,
      icon: MessageCircleIcon,
      tone: CHANNEL_TONES.whatsapp,
    },
  ]

  return <StatTiles stats={stats} isLoading={isLoading} className="sm:grid-cols-3" />
}

export default OptOutSummary
