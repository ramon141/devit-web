import { useTranslation } from 'react-i18next'
import ModalRegister from '@/components/feedback/ModalRegister'
import { useSystemLogControllerGetIpLocation } from '@/api/generated/api'
import type { SystemLog } from '@/api/generated/models'
import IpLocationMap from './IpLocationMap'
import LogBlock from './LogBlock'

// endereços locais não têm localização: consultar só geraria aviso de erro
const LOCAL_IP = /^(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|::|f[cd]|fe80|unknown)/i

type AuditLogDetailProps = {
  log: SystemLog | null
  onClose: () => void
}

function AuditLogDetail({ log, onClose }: AuditLogDetailProps) {
  const { t } = useTranslation('amministrazione')
  const ip = log?.ip ?? ''
  const { data: location } = useSystemLogControllerGetIpLocation(
    { ip },
    { query: { enabled: Boolean(ip) && !LOCAL_IP.test(ip), retry: false } },
  )

  const summary = [log?.userEmail, log?.ip, log?.method, log?.path, log?.statusCode]
    .filter(Boolean)
    .join(' · ')

  return (
    <ModalRegister
      open={Boolean(log)}
      onOpenChange={(open) => !open && onClose()}
      title={t('auditDetail.title')}
      description={summary}
    >
      <div className="flex max-h-[70vh] w-full flex-col gap-3 overflow-y-auto">
        {log?.durationMs != null && (
          <p className="text-sm">{t('auditDetail.duration', { value: log.durationMs })}</p>
        )}

        <LogBlock title={t('auditDetail.before')} content={log?.before} />
        <LogBlock title={t('auditDetail.after')} content={log?.after} />
        <LogBlock title={t('auditDetail.error')} content={log?.errorMessage} />
        <LogBlock title={t('auditDetail.errorStack')} content={log?.errorStack} />

        {location && (
          <>
            <p className="text-sm font-medium">
              {[location.city, location.region, location.country].filter(Boolean).join(', ')}
            </p>
            <IpLocationMap latitude={location.latitude} longitude={location.longitude} />
          </>
        )}
      </div>
    </ModalRegister>
  )
}

export default AuditLogDetail
