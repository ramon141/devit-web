import { useTranslation } from 'react-i18next'
import type { DataTableColumn } from '@/components/list/DataTable'
import type { MarketingCampaignControllerList200Item } from '@/api/generated/models'
import { Badge } from '@/components/ui/display/badge'
import CampaignTitle from '@/pages/crm/Marketing/components/campaigns/StoricoTab/CampaignTitle'
import DeliveryBar from '@/pages/crm/Marketing/components/campaigns/StoricoTab/DeliveryBar'

export function useHistoryColumns(): DataTableColumn<MarketingCampaignControllerList200Item>[] {
  const { t } = useTranslation('marketing')

  return [
    {
      header: t('storicoTab.campaign'),
      cell: (row) => <CampaignTitle campaign={row} />,
      cellClassName: 'py-3',
    },
    {
      header: t('storicoTab.sent'),
      cell: (row) => <DeliveryBar value={row.sent ?? 0} total={row.total ?? 0} barClassName="bg-emerald-500" />,
    },
    {
      header: t('storicoTab.read'),
      cell: (row) => <DeliveryBar value={row.read ?? 0} total={row.sent ?? 0} barClassName="bg-sky-500" />,
    },
    {
      header: t('storicoTab.failed'),
      cell: (row) => <Badge variant={row.failed ? 'destructive' : 'outline'}>{row.failed ?? 0}</Badge>,
    },
  ]
}
