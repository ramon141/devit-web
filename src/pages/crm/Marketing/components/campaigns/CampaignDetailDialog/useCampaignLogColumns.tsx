import { EyeIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/display/button'
import { StatusBadge } from '@/components/ui/display/status-badge'
import { formatDateTime } from '@/shared/utils/format/formatDate'
import type { DataTableColumn } from '@/components/list/DataTable'
import type { CommunicationLogWithRelations } from '@/api/generated/models'

function RecipientCell({ log }: { log: CommunicationLogWithRelations }) {
  const recipient = log.person ?? log.lead

  if (!recipient) return <>—</>

  return (
    <div className="grid">
      <span className="font-medium">{recipient.name}</span>
      <span className="break-all text-xs text-muted-foreground">{recipient.email ?? '—'}</span>
    </div>
  )
}

export function useCampaignLogColumns(
  onPreview: (log: CommunicationLogWithRelations) => void
): DataTableColumn<CommunicationLogWithRelations>[] {
  const { t } = useTranslation('marketing')
  const { t: tc } = useTranslation('common')

  return [
    {
      header: t('campaignDetailDialog.recipient'),
      cell: (log) => <RecipientCell log={log} />,
    },
    {
      header: t('campaignDetailDialog.status'),
      cell: (log) => (
        <StatusBadge value={log.status}>
          {log.status ? tc(`communicationStatus.${log.status}`) : '—'}
        </StatusBadge>
      ),
    },
    { header: t('campaignDetailDialog.sentAt'), cell: (log) => formatDateTime(log.sentAt) },
    { header: t('campaignDetailDialog.readAt'), cell: (log) => formatDateTime(log.readAt) },
    { header: t('campaignDetailDialog.clickedAt'), cell: (log) => formatDateTime(log.clickedAt) },
    {
      header: t('campaignDetailDialog.content'),
      cell: (log) => (
        <Button
          type="button"
          variant="link"
          className="h-auto p-0 text-foreground"
          onClick={() => onPreview(log)}
        >
          <EyeIcon data-icon="inline-start" />
          {t('campaignDetailDialog.viewContent')}
        </Button>
      ),
    },
  ]
}
