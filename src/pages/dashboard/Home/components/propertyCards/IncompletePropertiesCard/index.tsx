import { useTranslation } from 'react-i18next'
import { Badge } from '@/components/ui/display/badge'
import DashboardListItem from '@/pages/dashboard/Home/components/widgets/DashboardListItem'
import DashboardCard from '@/pages/dashboard/Home/components/widgets/DashboardCard'
import {
  usePropertiesReportControllerIncomplete,
  usePropertiesReportControllerIncompleteCount,
} from '@/api/generated/api'

function IncompletePropertiesCard() {
  const { t } = useTranslation('home')
  const { data, isLoading } = usePropertiesReportControllerIncomplete()
  const { data: countData } = usePropertiesReportControllerIncompleteCount()
  const properties = data ?? []

  return (
    <DashboardCard
      title={t('incompletePropertiesCard.title')}
      count={countData?.count ?? properties.length}
      isLoading={isLoading}
    >
      {properties.length === 0 && (
        <p className="text-sm text-muted-foreground">{t('incompletePropertiesCard.empty')}</p>
      )}

      {properties.map((property) => (
        <DashboardListItem key={property.id}>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{property.code}</p>
            <p className="truncate text-xs text-muted-foreground">{property.title}</p>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            {property.missingDescription && (
              <Badge variant="destructive">
                {t('incompletePropertiesCard.missingDescription')}
              </Badge>
            )}

            {property.missingPhotos && (
              <Badge variant="destructive">{t('incompletePropertiesCard.missingPhotos')}</Badge>
            )}
          </div>
        </DashboardListItem>
      ))}
    </DashboardCard>
  )
}

export default IncompletePropertiesCard
