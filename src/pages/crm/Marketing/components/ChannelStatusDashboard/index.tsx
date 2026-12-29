import { useTranslation } from 'react-i18next'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/display/card'
import DonutChart from '@/components/charts/DonutChart'
import { useChannelStatusReport } from '@/pages/crm/Marketing/hooks/useChannelStatusReport'
import { getCommunicationStatusLabels } from '@/shared/constants/domain/communications'
import EmptyChannel from './EmptyChannel'
import StatGrid from './StatGrid'

type ChannelStatusDashboardProps = {
  channel: 'email' | 'whatsapp'
}

function ChannelStatusDashboard({ channel }: ChannelStatusDashboardProps) {
  const { t } = useTranslation('marketing')
  const { t: tCommon } = useTranslation('common')
  const statusLabels = getCommunicationStatusLabels(tCommon)
  const { rows, total, isLoading } = useChannelStatusReport(channel)
  const labels = rows.map((row) => statusLabels[row.status ?? ''] ?? row.status ?? '')

  return (
    <div className="grid gap-4">
      <StatGrid {...{ rows, labels, total, isLoading }} />

      {!isLoading && total === 0 && <EmptyChannel />}

      {total > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>{t('channelStatusDashboard.distributionByStatus')}</CardTitle>
          </CardHeader>

          <CardContent>
            <DonutChart labels={labels} values={rows.map((row) => row.total ?? 0)} />
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default ChannelStatusDashboard
