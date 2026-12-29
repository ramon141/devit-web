import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import ModalRegister from '@/components/feedback/ModalRegister'
import DataTable from '@/components/list/DataTable'
import { useCampaignDetail } from '@/pages/crm/Marketing/hooks/campaigns/useCampaignDetail'
import { useCampaignLogColumns } from './useCampaignLogColumns'
import type { CommunicationLogWithRelations } from '@/api/generated/models'

type CampaignDetailDialogProps = {
  campaignId: string | null
  onClose: () => void
}

const MODAL_WIDTH_CLASS = 'w-full sm:max-w-[95vw] md:max-w-[min(1040px,95vw)]'

function CampaignDetailDialog({ campaignId, onClose }: CampaignDetailDialogProps) {
  const { t } = useTranslation('marketing')
  const { logs, isLoading } = useCampaignDetail(campaignId)
  const [previewLog, setPreviewLog] = useState<CommunicationLogWithRelations | null>(null)
  const columns = useCampaignLogColumns(setPreviewLog)

  return (
    <>
      <ModalRegister
        open={!!campaignId}
        onOpenChange={(open) => !open && onClose()}
        title={t('campaignDetailDialog.title')}
        widthClassName={MODAL_WIDTH_CLASS}
      >
          <div className="max-h-[60vh] overflow-y-auto">
            <DataTable
              columns={columns}
              data={logs}
              keyExtractor={(log) => String(log.id)}
              isLoading={isLoading}
              emptyMessage={t('campaignDetailDialog.empty')}
            />
          </div>
      </ModalRegister>

      <ModalRegister
        open={!!previewLog}
        onOpenChange={(open) => !open && setPreviewLog(null)}
        title={t('campaignDetailDialog.contentTitle')}
      >
          {previewLog && (
            <iframe
              title="campaign-content-preview"
              sandbox=""
              srcDoc={previewLog.content}
              className="h-[60vh] w-full rounded-lg border border-border bg-white"
            />
          )}
      </ModalRegister>
    </>
  )
}

export default CampaignDetailDialog
