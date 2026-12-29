import { CheckCheckIcon, EyeIcon, MegaphoneIcon, TriangleAlertIcon, type LucideIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { MarketingCampaignControllerList200Item } from '@/api/generated/models'
import { Card, CardContent } from '@/components/ui/display/card'
import { Skeleton } from '@/components/ui/display/skeleton'
import { toPercent } from '@/pages/crm/Marketing/utils/toPercent'

interface HistorySummaryProps {
  campaigns: MarketingCampaignControllerList200Item[]
  isLoading: boolean
}

type Stat = {
  label: string
  value: string | number
  icon: LucideIcon
  tone: string
}

function HistorySummary({ campaigns, isLoading }: HistorySummaryProps) {
  const { t } = useTranslation('marketing')
  const sent = campaigns.reduce((sum, row) => sum + (row.sent ?? 0), 0)
  const read = campaigns.reduce((sum, row) => sum + (row.read ?? 0), 0)
  const failed = campaigns.reduce((sum, row) => sum + (row.failed ?? 0), 0)

  const stats: Stat[] = [
    { label: t('storicoTab.campaigns'), value: campaigns.length, icon: MegaphoneIcon, tone: 'bg-accent' },
    { label: t('storicoTab.sent'), value: sent, icon: CheckCheckIcon, tone: 'bg-emerald-100 text-emerald-700' },
    { label: t('storicoTab.readRate'), value: `${toPercent(read, sent)}%`, icon: EyeIcon, tone: 'bg-sky-100 text-sky-700' },
    { label: t('storicoTab.failed'), value: failed, icon: TriangleAlertIcon, tone: 'bg-red-100 text-red-700' },
  ]

  return (
    <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardContent className="flex items-center gap-3">
            <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${stat.tone}`}>
              <stat.icon className="size-5" />
            </span>

            <div className="min-w-0">
              <p className="truncate text-xs text-muted-foreground">{stat.label}</p>
              {isLoading ? <Skeleton className="h-7 w-12" /> : <p className="text-2xl font-semibold">{stat.value}</p>}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

export default HistorySummary
