import { ChevronRightIcon, MailIcon, MessageCircleIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { MarketingCampaignControllerList200Item } from '@/api/generated/models'
import { formatDateTime } from '@/shared/utils/format/formatDate'

// O clique sobe para a linha; o botão sinaliza que abre e permite usar o teclado
function CampaignTitle({ campaign }: { campaign: MarketingCampaignControllerList200Item }) {
  const { t } = useTranslation('marketing')
  const Icon = campaign.channel === 'whatsapp' ? MessageCircleIcon : MailIcon
  const date = formatDateTime(campaign.sentAt)

  return (
    <button type="button" className="flex max-w-full cursor-pointer items-center gap-3 text-left">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-amber-700 [.cursor-pointer:hover_&]:ring-2 [.cursor-pointer:hover_&]:ring-white [.cursor-pointer:hover_&]:ring-inset">
        <Icon className="size-4.5" />
      </span>

      <span className="min-w-0">
        <span className="flex items-center gap-1 font-medium text-foreground/70">
          <span className="truncate">{campaign.subject ?? t('storicoTab.noSubject')}</span>
          <ChevronRightIcon className="size-4 shrink-0 text-muted-foreground" />
        </span>

        <span className="block text-xs font-normal text-muted-foreground">
          {t(`templateChannelOptions.${campaign.channel}`)} · {date}
        </span>
      </span>
    </button>
  )
}

export default CampaignTitle
