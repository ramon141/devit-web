import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import DashboardCard from '@/pages/dashboard/Home/components/widgets/DashboardCard'
import DonutChart from '@/components/charts/DonutChart'
import ChartSkeleton from '@/pages/dashboard/Home/components/widgets/ChartSkeleton'
import { useLeadsReportControllerBySource } from '@/api/generated/api'
import { getLeadSourceOptions } from '@/pages/crm/Clientes/Leads/schemas/leadSchema'
import DashboardWindowSelect, {
  ALL_AGENCY_VALUE,
} from '@/pages/dashboard/Home/components/widgets/DashboardWindowSelect'

function LeadsBySourceCard() {
  const { t } = useTranslation('home')
  const { t: tClientes } = useTranslation('clientes')
  const [days, setDays] = useState(ALL_AGENCY_VALUE)
  const { data, isLoading } = useLeadsReportControllerBySource(
    days === ALL_AGENCY_VALUE ? undefined : { days }
  )
  const rows = data ?? []

  const sourceLabels: Record<string, string> = Object.fromEntries(
    getLeadSourceOptions(tClientes).map((option) => [option.value, option.label])
  )

  const total = rows.reduce((sum, row) => sum + (row.total ?? 0), 0)

  return (
    <DashboardCard title={t('leadsBySourceCard.title')} count={total}>
      <DashboardWindowSelect value={days} onChange={setDays} allowAll />

      {isLoading ? (
        <div className="flex justify-center">
          <ChartSkeleton />
        </div>
      ) : (
        <DonutChart
          labels={rows.map((row) => sourceLabels[row.source ?? ''] ?? row.source ?? '')}
          values={rows.map((row) => row.total ?? 0)}
          height={220}
        />
      )}
    </DashboardCard>
  )
}

export default LeadsBySourceCard
