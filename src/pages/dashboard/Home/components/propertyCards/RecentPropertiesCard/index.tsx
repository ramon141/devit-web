import { StatusBadge } from '@/components/ui/display/status-badge'
import { useTranslation } from 'react-i18next'
import DashboardCard from '@/pages/dashboard/Home/components/widgets/DashboardCard'
import PropertySummaryItem from '@/pages/dashboard/Home/components/propertyCards/PropertySummaryItem'
import { getShortStatusOptions } from '@/pages/crm/Imoveis/schemas/propertySchema'
import { getOptionLabel } from '@/shared/utils/convert/getOptionLabel'
import type { PropertiesReportControllerRecent200Item } from '@/api/generated/models'

type RecentPropertiesCardProps = {
  properties: PropertiesReportControllerRecent200Item[]
  isLoading?: boolean
}

function RecentPropertiesCard({ properties, isLoading }: RecentPropertiesCardProps) {
  const { t } = useTranslation('home')
  const { t: tImoveis } = useTranslation('imoveis')
  const statusOptions = getShortStatusOptions(tImoveis)

  return (
    <DashboardCard
      title={t('recentPropertiesCard.title')}
      count={properties.length}
      isLoading={isLoading}
    >
      {properties.length === 0 && (
        <p className="text-sm text-muted-foreground">{t('recentPropertiesCard.empty')}</p>
      )}

      <div className="flex flex-col gap-2">
        {properties.map((property) => (
          <PropertySummaryItem
            key={property.id}
            property={property}
            date={property.updatedAt}
            action={
              property.status && (
                <StatusBadge value={property.status}>
                  {getOptionLabel(statusOptions, property.status)}
                </StatusBadge>
              )
            }
          />
        ))}
      </div>
    </DashboardCard>
  )
}

export default RecentPropertiesCard
