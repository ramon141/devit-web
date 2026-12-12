import { StatusBadge } from '@/components/ui/display/status-badge'
import { CheckIcon, XIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/display/button'
import ModalRegister from '@/components/feedback/ModalRegister'
import { formatDateTime } from '@/shared/utils/format/formatDate'
import type { PropertyDuplicateInfo, PropertyDuplicateViolation } from '@/pages/crm/Imoveis/types/duplicate'

type PropertyDuplicateModalProps = {
  info: PropertyDuplicateInfo | null
  onClose: () => void
  onConfirm: () => void
}

function Violation({ violation }: { violation: PropertyDuplicateViolation }) {
  const { t } = useTranslation('imoveis')
  const existing = violation.existingProperty
  const broker = violation.responsibleBroker
  const brokerName = broker?.code ? `${broker.code} - ${broker.name}` : broker?.name

  return (
    <div className="grid gap-1 rounded-md p-3 text-sm ring-1 ring-border">
      <p className="font-semibold text-destructive">{t(`broker.duplicate.rule.${violation.rule}`, { defaultValue: violation.ruleDescription })}</p>
      <p>{t('broker.duplicate.matched')}: <strong>{violation.matchedValue}</strong></p>

      <p>
        {t('broker.duplicate.existing')}: <strong>{existing?.code}</strong> · {existing?.address}{' '}
        {existing?.situation && <StatusBadge value={existing.situation}>{t(`broker.duplicate.status.${existing.situation}`)}</StatusBadge>}
      </p>

      <p>
        {t('broker.duplicate.responsible')}: <strong>{brokerName ?? '—'}</strong>
        {broker?.phone && <> · {t('broker.duplicate.phone', { phone: broker.phone })}</>}
      </p>

      <p className="text-xs text-muted-foreground">
        {existing?.registeredAt && t('broker.duplicate.registeredAt', { date: formatDateTime(existing.registeredAt) })}
        {broker?.since && <> · {t('broker.duplicate.since', { date: formatDateTime(broker.since) })}</>}
      </p>
    </div>
  )
}

// Aviso de duplicidade (só o código repetido impede de salvar): mostra o motivo exato, o imóvel existente e quem é o responsável
function PropertyDuplicateModal({ info, onClose, onConfirm }: PropertyDuplicateModalProps) {
  const { t } = useTranslation('imoveis')
  const violations = info?.violations ?? []
  const canTransfer = violations.some((violation) => violation.canTransfer)
  const canConfirm = violations.length > 0 && violations.every((violation) => violation.rule === 'same_address')

  return (
    <ModalRegister open={info !== null} onOpenChange={(open) => !open && onClose()} title={t('broker.duplicate.title')}>
      <div className="grid w-full gap-3">
        {violations.map((violation) => (
          <Violation key={`${violation.rule}-${violation.existingProperty?.id}`} violation={violation} />
        ))}

        {!canTransfer && <p className="text-sm text-muted-foreground">{t('broker.duplicate.transferHint')}</p>}

        <div className="flex justify-end gap-2">
          <Button type="button" variant={canConfirm ? 'outline' : 'default'} onClick={onClose}>
            <XIcon data-icon="inline-start" />
            {t('broker.duplicate.close')}
          </Button>
          {canConfirm && (
            <Button type="button" onClick={onConfirm}>
              <CheckIcon data-icon="inline-start" />
              {t('broker.duplicate.confirm')}
            </Button>
          )}
        </div>
      </div>
    </ModalRegister>
  )
}

export default PropertyDuplicateModal
