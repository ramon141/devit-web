import { CheckCheckIcon, EyeIcon, MegaphoneIcon, TriangleAlertIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { MarketingCampaignControllerList200Item } from '@/api/generated/models'
import StatTiles, { type StatTile } from '@/pages/crm/Marketing/components/StatTiles'
import { toPercent } from '@/pages/crm/Marketing/utils/toPercent'

interface HistorySummaryProps {
  campaigns: MarketingCampaignControllerList200Item[]
  isLoading: boolean
}

function HistorySummary({ campaigns, isLoading }: HistorySummaryProps) {
  const { t } = useTranslation('marketing')
  const sent = campaigns.reduce((sum, row) => sum + (row.sent ?? 0), 0)
  const read = campaigns.reduce((sum, row) => sum + (row.read ?? 0), 0)
  const failed = campaigns.reduce((sum, row) => sum + (row.failed ?? 0), 0)

  const stats: StatTile[] = [
    { label: t('storicoTab.campaigns'), value: campaigns.length, icon: MegaphoneIcon, tone: 'bg-accent text-amber-700' },
    { label: t('storicoTab.sent'), value: sent, icon: CheckCheckIcon, tone: 'bg-emerald-100 text-emerald-700' },
    { label: t('storicoTab.readRate'), value: `${toPercent(read, sent)}%`, icon: EyeIcon, tone: 'bg-sky-100 text-sky-700' },
    { label: t('storicoTab.failed'), value: failed, icon: TriangleAlertIcon, tone: 'bg-red-100 text-red-700' },
  ]

  return (
    <StatTiles
      stats={stats}
      isLoading={isLoading}
      className="grid-cols-2 xl:grid-cols-4"
    />
  )
}

export default HistorySummary
