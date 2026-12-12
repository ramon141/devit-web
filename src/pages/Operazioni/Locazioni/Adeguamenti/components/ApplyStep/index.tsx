import { useState } from 'react'
import { CheckIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/display/button'
import ConfirmPopup from '@/components/feedback/ConfirmPopup'
import { formatPercent } from '@/shared/utils/format/formatPercent'

type ApplyStepProps = {
  count: number
  percent: string
  isValid: boolean
  isApplying: boolean
  onApply: () => void
}

function ApplyStep({ count, percent, isValid, isApplying, onApply }: ApplyStepProps) {
  const { t } = useTranslation('operazioni')
  const [open, setOpen] = useState(false)

  const missingKey = !isValid ? 'missingPercent' : count === 0 ? 'missingContracts' : null

  function confirm() {
    setOpen(false)
    onApply()
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        id="adeguamenti-generate-btn"
        className="h-10"
        onClick={() => setOpen(true)}
        disabled={missingKey !== null || isApplying}
      >
        <CheckIcon data-icon="inline-start" />
        {t('locazioni.adeguamenti.index.applyButton', { count })}
      </Button>

      {missingKey && (
        <span className="text-sm text-muted-foreground">
          {t(`locazioni.adeguamenti.index.${missingKey}`)}
        </span>
      )}

      <ConfirmPopup
        open={open}
        onOpenChange={setOpen}
        title={t('locazioni.adeguamenti.confirm.title')}
        description={t('locazioni.adeguamenti.confirm.description', { count, percent: formatPercent(Number(percent)) })}
        confirmLabel={t('locazioni.adeguamenti.confirm.button')}
        onConfirm={confirm}
      />
    </div>
  )
}

export default ApplyStep
