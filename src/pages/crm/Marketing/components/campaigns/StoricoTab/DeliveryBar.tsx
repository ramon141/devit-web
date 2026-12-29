import { useTranslation } from 'react-i18next'
import { toPercent } from '@/pages/crm/Marketing/utils/toPercent'

interface DeliveryBarProps {
  value: number
  total: number
  barClassName: string
}

function DeliveryBar({ value, total, barClassName }: DeliveryBarProps) {
  const { t } = useTranslation('marketing')

  return (
    <div className="grid w-32 gap-1">
      <span className="text-sm">{t('storicoTab.ratio', { value, total })}</span>

      <span className="h-1.5 overflow-hidden rounded-full bg-muted">
        <span className={`block h-full rounded-full ${barClassName}`} style={{ width: `${toPercent(value, total)}%` }} />
      </span>
    </div>
  )
}

export default DeliveryBar
