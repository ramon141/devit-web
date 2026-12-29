import { ActivityIcon, MegaphoneIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { useChannelStatusReport } from '@/pages/crm/Marketing/hooks/useChannelStatusReport'
import StatCard from './StatCard'

type StatGridProps = {
  rows: ReturnType<typeof useChannelStatusReport>['rows']
  labels: string[]
  total: number
  isLoading: boolean
}

function StatGrid({ rows, labels, total, isLoading }: StatGridProps) {
  const { t } = useTranslation('marketing')

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        title={t('channelStatusDashboard.total')}
        value={total}
        icon={MegaphoneIcon}
        tone="bg-primary text-primary-foreground"
        isLoading={isLoading}
      />

      {rows.map((row, index) => (
        <StatCard
          key={row.status}
          title={labels[index] ?? ''}
          value={row.total ?? 0}
          icon={ActivityIcon}
          tone="bg-accent text-amber-700"
          isLoading={false}
        />
      ))}
    </div>
  )
}

export default StatGrid
