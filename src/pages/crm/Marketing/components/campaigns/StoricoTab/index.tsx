import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import DataTable, { type DataTableColumn } from '@/components/list/DataTable'
import type { MarketingCampaignControllerList200Item } from '@/api/generated/models'
import { formatDate, formatDateTime } from '@/shared/utils/format/formatDate'
import { useCampaignHistory } from '@/pages/crm/Marketing/hooks/campaigns/useCampaignHistory'
import CampaignDetailDialog from '@/pages/crm/Marketing/components/campaigns/CampaignDetailDialog'

function StoricoTab() {
  const { t } = useTranslation('marketing')
  const { campaigns, isLoading } = useCampaignHistory()
  const [selectedCampaignId, setSelectedCampaignId] = useState<string | null>(null)

  const columns: DataTableColumn<MarketingCampaignControllerList200Item>[] = [
    {
      header: t('storicoTab.campaign'),
      cell: (row) => row.subject ?? t('storicoTab.untitled', { date: formatDateTime(row.sentAt) }),
    },
    { header: t('storicoTab.channel'), cell: (row) => t(`templateChannelOptions.${row.channel}`) },
    { header: t('storicoTab.sentAt'), cell: (row) => formatDate(row.sentAt) },
    { header: t('storicoTab.total'), cell: (row) => row.total ?? 0 },
    { header: t('storicoTab.sent'), cell: (row) => row.sent ?? 0 },
    { header: t('storicoTab.failed'), cell: (row) => row.failed ?? 0 },
    { header: t('storicoTab.read'), cell: (row) => row.read ?? 0 },
  ]

  return (
    <>
      <DataTable
        columns={columns}
        data={campaigns}
        keyExtractor={(row) => row.campaignId ?? ''}
        isLoading={isLoading}
        emptyMessage={t('storicoTab.empty')}
        onRowClick={(row) => row.campaignId && setSelectedCampaignId(row.campaignId)}
      />

      <CampaignDetailDialog campaignId={selectedCampaignId} onClose={() => setSelectedCampaignId(null)} />
    </>
  )
}

export default StoricoTab
