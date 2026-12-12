import type { ReactNode } from 'react'
import { useDashboardReports } from '@/pages/dashboard/Home/hooks/useDashboardReports'
import type { WidgetId, WidgetLayout } from '@/pages/dashboard/Home/hooks/useDashboardWidgets'
import DashboardWidget from '@/pages/dashboard/Home/components/widgets/DashboardWidget'
import DormantPropertiesCard from '@/pages/dashboard/Home/components/propertyCards/DormantPropertiesCard'
import RecentPropertiesCard from '@/pages/dashboard/Home/components/propertyCards/RecentPropertiesCard'
import TodayAppointmentsCard from '@/pages/dashboard/Home/components/appointmentCards/TodayAppointmentsCard'
import LeadsByStatusCard from '@/pages/dashboard/Home/components/leadCards/LeadsByStatusCard'
import LeadsBySourceCard from '@/pages/dashboard/Home/components/leadCards/LeadsBySourceCard'
import ConversionFunnelCard from '@/pages/dashboard/Home/components/leadCards/ConversionFunnelCard'
import AgentConversionCard from '@/pages/dashboard/Home/components/leadCards/AgentConversionCard'
import PropertiesByStatusPurposeCard from '@/pages/dashboard/Home/components/propertyCards/PropertiesByStatusPurposeCard'
import AvgTimeOnMarketCard from '@/pages/dashboard/Home/components/propertyCards/AvgTimeOnMarketCard'
import IncompletePropertiesCard from '@/pages/dashboard/Home/components/propertyCards/IncompletePropertiesCard'
import AgentRankingCard from '@/pages/dashboard/Home/components/leadCards/AgentRankingCard'
import AppointmentsStatusCard from '@/pages/dashboard/Home/components/appointmentCards/AppointmentsStatusCard'
import UpcomingRenewalsCard from '@/pages/dashboard/Home/components/appointmentCards/UpcomingRenewalsCard'
import ExpiringMediationsCard from '@/pages/dashboard/Home/components/expiringMediations/ExpiringMediationsCard'

type HomeWidgetsProps = {
  layout: WidgetLayout[]
  dormantDays: number
  getWidth: (widget: WidgetLayout) => number
  onResize: (id: WidgetId, percent: number) => void
  onRemove: (id: WidgetId) => void
  onChange: (id: WidgetId, changes: Partial<Omit<WidgetLayout, 'id'>>) => void
}

// Grid do painel: renderiza os widgets na ordem, tamanho e estado salvos do usuário
function HomeWidgets({
  layout,
  dormantDays,
  getWidth,
  onResize,
  onRemove,
  onChange,
}: HomeWidgetsProps) {
  const reports = useDashboardReports(dormantDays)

  const content: Record<WidgetId, ReactNode> = {
    todayAppointments: (
      <TodayAppointmentsCard
        appointments={reports.todayAppointments}
        isLoading={reports.loadingAppointments}
      />
    ),
    recentProperties: (
      <RecentPropertiesCard
        properties={reports.recentProperties}
        isLoading={reports.loadingRecent}
      />
    ),
    dormantProperties: (
      <DormantPropertiesCard
        properties={reports.dormantProperties}
        total={reports.dormantTotal}
        isLoading={reports.loadingDormant}
      />
    ),
    leadsByStatus: <LeadsByStatusCard />,
    leadsBySource: <LeadsBySourceCard />,
    conversionFunnel: <ConversionFunnelCard />,
    agentConversion: <AgentConversionCard />,
    propertiesByStatusPurpose: <PropertiesByStatusPurposeCard />,
    avgTimeOnMarket: <AvgTimeOnMarketCard />,
    incompleteProperties: <IncompletePropertiesCard />,
    agentRanking: <AgentRankingCard />,
    appointmentsStatus: <AppointmentsStatusCard />,
    upcomingRenewals: <UpcomingRenewalsCard />,
    expiringMediations: <ExpiringMediationsCard />,
  }

  return (
    <div className="flex flex-wrap gap-4 [--widget-gap:1rem]">
      {layout.map((widget) => (
        <DashboardWidget
          key={widget.id}
          widget={widget}
          widthPercent={getWidth(widget)}
          onResize={onResize}
          onRemove={onRemove}
          onChange={onChange}
        >
          {content[widget.id]}
        </DashboardWidget>
      ))}
    </div>
  )
}

export default HomeWidgets
