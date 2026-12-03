import { useTranslation } from 'react-i18next'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/display/card'
import DonutChart from '@/components/charts/DonutChart'
import ChartSkeleton from '@/pages/dashboard/Home/components/widgets/ChartSkeleton'
import { useLeadsReportControllerByStatus } from '@/api/generated/api'
import { getLeadStatusOptions } from '@/pages/crm/Clientes/Leads/schemas/leadSchema'

function LeadsByStatusCard() {
  const { t } = useTranslation('home')
  const { t: tClientes } = useTranslation('clientes')
  const { data, isLoading } = useLeadsReportControllerByStatus()
  const rows = data ?? []

  const leadStatusLabels: Record<string, string> = Object.fromEntries(
    getLeadStatusOptions(tClientes).map((option) => [option.value, option.label])
  )

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('leadsByStatusCard.title')}</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex justify-center">
            <ChartSkeleton />
          </div>
        ) : (
          <DonutChart
            labels={rows.map((row) => leadStatusLabels[row.status ?? ''] ?? row.status ?? '')}
            values={rows.map((row) => row.total ?? 0)}
            height={220}
          />
        )}
      </CardContent>
    </Card>
  )
}

export default LeadsByStatusCard
