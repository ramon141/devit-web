import { useState } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { usePropertyMediationExpiryControllerExpiring } from '@/api/generated/api'
import type { PropertyMediationExpiryControllerExpiring200Item as Expiring } from '@/api/generated/models'
import { Badge } from '@/components/ui/display/badge'
import { Button } from '@/components/ui/display/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/display/card'
import { CRM_BASE_PATH } from '@/shared/lib/crmBasePath'
import { formatDate } from '@/shared/utils/format/formatDate'
import AskRenewalDialog from '@/pages/dashboard/Home/components/expiringMediations/AskRenewalDialog'

function ExpiringRow({ item, onAsk }: { item: Expiring; onAsk: () => void }) {
  const { t } = useTranslation('home')
  const renewal = item.renewalMonths
    ? t('expiringMediations.renewableMonths', { months: item.renewalMonths })
    : t('expiringMediations.renewable')

  return (
    <li className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2 text-sm">
      <Link to={`${CRM_BASE_PATH}/proprieta/${item.propertyId}`} className="font-medium text-destructive underline">
        {item.code}
      </Link>
      <span>{item.title}</span>
      <span className="text-destructive">
        {t('expiringMediations.expires', { date: formatDate(item.expiresAt), count: item.daysLeft })}
      </span>
      <Badge variant="secondary">{item.renewable ? renewal : t('expiringMediations.notRenewable')}</Badge>
      <span className="text-muted-foreground">{item.ownerName ?? t('expiringMediations.noOwner')}</span>
      <Button type="button" size="sm" variant="outline" className="ml-auto" disabled={!item.ownerName} onClick={onAsk}>
        {t('expiringMediations.ask')}
      </Button>
    </li>
  )
}

// Lista dos mandatos que vencem nos próximos 30 dias
function ExpiringMediationsCard() {
  const { t } = useTranslation('home')
  const { data } = usePropertyMediationExpiryControllerExpiring()
  const [selected, setSelected] = useState<Expiring | null>(null)

  return (
    <Card id="home-expiring-mediations" className="mb-4 shrink-0">
      <CardHeader>
        <CardTitle>{t('expiringMediations.title')}</CardTitle>
      </CardHeader>
      <CardContent>
        {data?.length ? (
          <ul className="max-h-64 divide-y divide-border overflow-y-auto">
            {data.map((item) => (
              <ExpiringRow key={item.propertyId} item={item} onAsk={() => setSelected(item)} />
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">{t('expiringMediations.empty')}</p>
        )}
      </CardContent>

      {selected && <AskRenewalDialog item={selected} onClose={() => setSelected(null)} />}
    </Card>
  )
}

export default ExpiringMediationsCard
