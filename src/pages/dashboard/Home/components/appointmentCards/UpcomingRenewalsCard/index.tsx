import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import DashboardCard from '@/pages/dashboard/Home/components/widgets/DashboardCard'
import RenewalItem from '@/pages/dashboard/Home/components/appointmentCards/RenewalItem'
import RentalFormModal from '@/pages/Operazioni/Locazioni/components/RentalFormModal'
import { RENTAL_CONTRACT_INCLUDE } from '@/pages/Operazioni/Locazioni/hooks/useRentalContractList'
import {
  useRentalContractControllerFind,
  useSalesRentalsReportControllerUpcomingRenewals,
} from '@/api/generated/api'

const RENEWAL_WINDOW_DAYS = 30

function UpcomingRenewalsCard() {
  const { t } = useTranslation('home')
  const [openId, setOpenId] = useState<string | null>(null)
  const { data, isLoading, refetch } = useSalesRentalsReportControllerUpcomingRenewals({
    days: RENEWAL_WINDOW_DAYS,
  })
  const contracts = data ?? []
  const { data: opened } = useRentalContractControllerFind(
    { filter: { where: { id: openId }, include: RENTAL_CONTRACT_INCLUDE } },
    { query: { enabled: openId !== null } },
  )
  const contract = opened?.find((item) => item.id === openId)

  function handleOpenChange(open: boolean) {
    if (open) return

    setOpenId(null)
    void refetch()
  }

  return (
    <DashboardCard
      title={t('upcomingRenewalsCard.title')}
      count={contracts.length}
      isLoading={isLoading}
    >
      {contracts.length === 0 && (
        <p className="text-sm text-muted-foreground">{t('upcomingRenewalsCard.empty')}</p>
      )}

      {contracts.map((contract) => (
        <RenewalItem
          key={contract.id}
          title={contract.propertyTitle ?? contract.number}
          tenantNames={contract.tenantNames}
          dueDate={contract.renewalDueDate}
          amount={contract.rentAmount}
          onOpen={() => setOpenId(contract.id ?? null)}
        />
      ))}

      {contract && <RentalFormModal open onOpenChange={handleOpenChange} contract={contract} />}
    </DashboardCard>
  )
}

export default UpcomingRenewalsCard
