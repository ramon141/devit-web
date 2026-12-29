import { CircleCheckIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

type ConnectionBodyProps = {
  isError: boolean
  connected: boolean
  qrCode?: string
}

function ConnectionBody({ isError, connected, qrCode }: ConnectionBodyProps) {
  const { t } = useTranslation('marketing')

  if (isError) {
    return <p className="text-sm text-destructive">{t('whatsappConnection.error')}</p>
  }

  if (connected) {
    return (
      <p className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2
        text-sm font-medium text-emerald-700">
        <CircleCheckIcon className="size-4" />
        {t('whatsappConnection.connected')}
      </p>
    )
  }

  return (
    <div className="grid justify-items-center gap-3 rounded-xl border border-dashed p-4">
      <p className="text-center text-sm text-muted-foreground">
        {t('whatsappConnection.scanHint')}
      </p>

      {qrCode && <img src={qrCode} alt={t('whatsappConnection.qrCodeAlt')} className="size-56" />}
    </div>
  )
}

export default ConnectionBody
