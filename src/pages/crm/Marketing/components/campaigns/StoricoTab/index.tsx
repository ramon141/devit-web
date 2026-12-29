import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import DataTable from '@/components/list/DataTable'
import { useCampaignHistory } from '@/pages/crm/Marketing/hooks/campaigns/useCampaignHistory'
import HistorySummary from '@/pages/crm/Marketing/components/campaigns/StoricoTab/HistorySummary'
import { useHistoryColumns } from '@/pages/crm/Marketing/components/campaigns/StoricoTab/useHistoryColumns'
import CampaignDetailDialog from '@/pages/crm/Marketing/components/campaigns/CampaignDetailDialog'

function StoricoTab() {
  const { t } = useTranslation('marketing')
  const { campaigns, isLoading } = useCampaignHistory()
  const columns = useHistoryColumns()
  const [selectedCampaignId, setSelectedCampaignId] = useState<string | null>(null)

  return (
    <div className="grid gap-4">
      <HistorySummary campaigns={campaigns} isLoading={isLoading} />

      <DataTable
        columns={columns}
        data={campaigns}
        keyExtractor={(row) => row.campaignId ?? ''}
        isLoading={isLoading}
        emptyMessage={t('storicoTab.empty')}
        onRowClick={(row) => row.campaignId && setSelectedCampaignId(row.campaignId)}
      />

      <CampaignDetailDialog campaignId={selectedCampaignId} onClose={() => setSelectedCampaignId(null)} />
    </div>
  )
}

export default StoricoTab
