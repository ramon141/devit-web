import { ACTION_COLORS } from '@/shared/lib/actionColors'
import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import { Trash2Icon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/display/button'
import ConfirmPopup from '@/components/feedback/ConfirmPopup'
import DashboardCard from '@/pages/dashboard/Home/components/widgets/DashboardCard'
import PropertySummaryItem from '@/pages/dashboard/Home/components/propertyCards/PropertySummaryItem'
import {
  getPropertiesReportControllerDormantQueryKey,
  usePropertyControllerDeleteById,
} from '@/api/generated/api'
import type { PropertiesReportControllerDormant200Item } from '@/api/generated/models'
import { usePromisePopup } from '@/app/contexts/PromisePopupContext'
import { getErrorMessageFromRequest, type ApiErrorResponse } from '@/shared/utils/errors/getErrorMessageFromRequest'

type DormantPropertiesCardProps = {
  properties: PropertiesReportControllerDormant200Item[]
  total: number
  isLoading?: boolean
}

function DormantPropertiesCard({ properties, total, isLoading }: DormantPropertiesCardProps) {
  const { t } = useTranslation('home')
  const [deleteTarget, setDeleteTarget] = useState<PropertiesReportControllerDormant200Item | null>(
    null
  )
  const queryClient = useQueryClient()
  const { promisePopup } = usePromisePopup()
  const { mutateAsync: deleteProperty } = usePropertyControllerDeleteById()

  function confirmDelete() {
    if (!deleteTarget?.id) return

    const promise = deleteProperty({ id: deleteTarget.id })
    promisePopup(promise, {
      pending: t('dormantPropertiesCard.deleting'),
      success: () => {
        queryClient.invalidateQueries({ queryKey: getPropertiesReportControllerDormantQueryKey() })
        queryClient.invalidateQueries({ queryKey: ['reports', 'properties', 'dormant-count'] })
        return t('dormantPropertiesCard.deleteSuccess')
      },
      error: (error: AxiosError<ApiErrorResponse>) =>
        getErrorMessageFromRequest(error, t('dormantPropertiesCard.deleteError')),
    })
    setDeleteTarget(null)
  }

  return (
    <DashboardCard
      title={t('dormantPropertiesCard.title')}
      count={total}
      isLoading={isLoading}
    >
      {properties.length === 0 && (
        <p className="text-sm text-muted-foreground">{t('dormantPropertiesCard.empty')}</p>
      )}

      {properties.map((property) => (
        <PropertySummaryItem
          key={property.id}
          property={property}
          date={property.createdAt}
          dateLabel={t('dormantPropertiesCard.insertedAt')}
          action={
            <Button variant="ghost" size="icon-sm" onClick={() => setDeleteTarget(property)}>
              <Trash2Icon className="size-4" color={ACTION_COLORS.delete} />
            </Button>
          }
        />
      ))}

      <ConfirmPopup
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title={t('dormantPropertiesCard.confirmTitle')}
        description={t('dormantPropertiesCard.confirmDescription', {
          name: deleteTarget?.title ?? deleteTarget?.code,
        })}
        variant="destructive"
        confirmLabel={t('dormantPropertiesCard.confirmLabel')}
        onConfirm={confirmDelete}
      />
    </DashboardCard>
  )
}

export default DormantPropertiesCard
