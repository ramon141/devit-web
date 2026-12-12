import { useState } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { usePropertyMediationExpiryControllerExpiring } from '@/api/generated/api'
import type { PropertyMediationExpiryControllerExpiring200Item as Expiring } from '@/api/generated/models'
import { Badge } from '@/components/ui/display/badge'
import { Button } from '@/components/ui/display/button'
import { CRM_BASE_PATH } from '@/shared/lib/crmBasePath'
import { formatDate } from '@/shared/utils/format/formatDate'
import DashboardCard from '@/pages/dashboard/Home/components/widgets/DashboardCard'
import DashboardListItem from '@/pages/dashboard/Home/components/widgets/DashboardListItem'
import AskRenewalDialog from '@/pages/dashboard/Home/components/expiringMediations/AskRenewalDialog'

function ExpiringRow({ item, onAsk }: { item: Expiring; onAsk: () => void }) {
  const { t } = useTranslation('home')
  const renewal = item.renewalMonths
    ? t('expiringMediations.renewableMonths', { months: item.renewalMonths })
    : t('expiringMediations.renewable')

  return (
    <DashboardListItem accentClassName="border-destructive/40">
      <div className="min-w-0">
        <p className="truncate text-sm font-medium">
          <Link to={`${CRM_BASE_PATH}/proprieta/${item.propertyId}`} className="text-destructive underline">
            {item.code}
          </Link>{' '}
          {item.title}
        </p>

        <p className="truncate text-xs text-muted-foreground">{item.ownerName ?? t('expiringMediations.noOwner')}</p>

        <p className="text-xs text-destructive">
          {t('expiringMediations.expires', { date: formatDate(item.expiresAt), count: item.daysLeft })}
        </p>
      </div>

      <div className="flex shrink-0 flex-col items-end gap-1">
        <Badge variant="secondary">{item.renewable ? renewal : t('expiringMediations.notRenewable')}</Badge>

        <Button type="button" size="sm" variant="outline" disabled={!item.ownerName} onClick={onAsk}>
          {t('expiringMediations.ask')}
        </Button>
      </div>
    </DashboardListItem>
  )
}

// Lista dos mandatos que vencem nos próximos 30 dias
function ExpiringMediationsCard() {
  const { t } = useTranslation('home')
  const { data, isLoading } = usePropertyMediationExpiryControllerExpiring()
  const [selected, setSelected] = useState<Expiring | null>(null)

  return (
    <DashboardCard title={t('expiringMediations.title')} count={data?.length ?? 0} isLoading={isLoading}>
      {data?.length ? (
        data.map((item) => <ExpiringRow key={item.propertyId} item={item} onAsk={() => setSelected(item)} />)
      ) : (
        <p className="text-sm text-muted-foreground">{t('expiringMediations.empty')}</p>
      )}

      {selected && <AskRenewalDialog item={selected} onClose={() => setSelected(null)} />}
    </DashboardCard>
  )
}

export default ExpiringMediationsCard
