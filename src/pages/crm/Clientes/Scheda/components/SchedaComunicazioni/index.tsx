import { StatusBadge } from '@/components/ui/display/status-badge'
import { useTranslation } from 'react-i18next'
import { usePersonCommunications } from '@/pages/crm/Clientes/Scheda/hooks/usePersonCommunications'
import { formatDateTime } from '@/shared/utils/format/formatDate'
import { stripHtml } from '@/shared/utils/text/stripHtml'

type SchedaComunicazioniProps = {
  personId: string
}

function SchedaComunicazioni({ personId }: SchedaComunicazioniProps) {
  const { t } = useTranslation('clientes')
  const { logs } = usePersonCommunications(personId)

  return (
    <div id="cliente-scheda-comunicazioni" className="grid min-w-0 gap-2">
      {logs.length === 0 && (
        <p className="text-sm text-muted-foreground">{t('schedaComunicazioni.empty')}</p>
      )}

      {logs.map((log) => (
        <div key={log.id} className="min-w-0 rounded-lg px-3 py-2 ring-1 ring-border">
          <div className="mb-1 flex items-center gap-2">
            <StatusBadge value={log.channel}>{t(`common:communicationChannel.${log.channel}`)}</StatusBadge>
            {log.status && (
              <StatusBadge value={log.status}>{t(`common:communicationStatus.${log.status}`)}</StatusBadge>
            )}
            <span className="text-xs text-muted-foreground">
              {formatDateTime(log.sentAt)}
            </span>
          </div>
          {log.subject && <p className="truncate text-sm font-medium">{log.subject}</p>}
          <p className="truncate text-sm">{stripHtml(log.content)}</p>
        </div>
      ))}
    </div>
  )
}

export default SchedaComunicazioni
