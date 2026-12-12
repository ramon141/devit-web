import { useTranslation } from 'react-i18next'
import { Input } from '@/components/ui/form/input'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'

type PercentStepProps = {
  value: string
  hasError: boolean
  onChange: (value: string) => void
}

function PercentStep({ value, hasError, onChange }: PercentStepProps) {
  const { t } = useTranslation('operazioni')

  return (
    <div id="adeguamenti-index-filter" className="w-64">
      <FormFieldWrapper
        label={t('locazioni.adeguamenti.index.indexPercentLabel')}
        error={hasError ? t('locazioni.adeguamenti.index.indexPercentInvalid') : undefined}
      >
        <Input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          type="number"
          step="0.01"
          placeholder={t('locazioni.adeguamenti.index.indexPercentPlaceholder')}
        />
      </FormFieldWrapper>
    </div>
  )
}

export default PercentStep
