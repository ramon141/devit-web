import { EyeIcon } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import ModalRegister from '@/components/feedback/ModalRegister'
import { Button } from '@/components/ui/display/button'
import { StatusBadge } from '@/components/ui/display/status-badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/display/table'
import { formatDateTime } from '@/shared/utils/format/formatDate'
import { useCampaignDetail } from '@/pages/crm/Marketing/hooks/campaigns/useCampaignDetail'
import type { CommunicationLogWithRelations } from '@/api/generated/models'

type CampaignDetailDialogProps = {
  campaignId: string | null
  onClose: () => void
}

const MODAL_WIDTH_CLASS = 'w-full sm:max-w-[95vw] md:max-w-[1040px]'

function RecipientCell({ log }: { log: CommunicationLogWithRelations }) {
  const recipient = log.person ?? log.lead

  if (!recipient) return <>—</>

  return (
    <div className="grid">
      <span className="font-medium">{recipient.name}</span>
      <span className="text-xs text-muted-foreground">{recipient.email ?? '—'}</span>
    </div>
  )
}

function CampaignDetailDialog({ campaignId, onClose }: CampaignDetailDialogProps) {
  const { t } = useTranslation('marketing')
  const { t: tc } = useTranslation('common')
  const { logs, isLoading } = useCampaignDetail(campaignId)
  const [previewLog, setPreviewLog] = useState<CommunicationLogWithRelations | null>(null)

  return (
    <>
      <ModalRegister
        open={!!campaignId}
        onOpenChange={(open) => !open && onClose()}
        title={t('campaignDetailDialog.title')}
        widthClassName={MODAL_WIDTH_CLASS}
      >
          <div className="max-h-[60vh] overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="whitespace-nowrap">{t('campaignDetailDialog.recipient')}</TableHead>
                  <TableHead className="whitespace-nowrap">{t('campaignDetailDialog.status')}</TableHead>
                  <TableHead className="whitespace-nowrap">{t('campaignDetailDialog.sentAt')}</TableHead>
                  <TableHead className="whitespace-nowrap">{t('campaignDetailDialog.readAt')}</TableHead>
                  <TableHead className="whitespace-nowrap">{t('campaignDetailDialog.clickedAt')}</TableHead>
                  <TableHead className="whitespace-nowrap">{t('campaignDetailDialog.content')}</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {!isLoading && logs.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className="py-8 text-center text-muted-foreground">
                      {t('campaignDetailDialog.empty')}
                    </TableCell>
                  </TableRow>
                )}

                {logs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell><RecipientCell log={log} /></TableCell>
                    <TableCell>
                      <StatusBadge value={log.status}>
                        {log.status ? tc(`communicationStatus.${log.status}`) : '—'}
                      </StatusBadge>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">{formatDateTime(log.sentAt)}</TableCell>
                    <TableCell className="whitespace-nowrap">{formatDateTime(log.readAt)}</TableCell>
                    <TableCell className="whitespace-nowrap">{formatDateTime(log.clickedAt)}</TableCell>
                    <TableCell>
                      <Button
                        type="button"
                        variant="link"
                        className="h-auto p-0 text-foreground"
                        onClick={() => setPreviewLog(log)}
                      >
                        <EyeIcon data-icon="inline-start" />
                        {t('campaignDetailDialog.viewContent')}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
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
