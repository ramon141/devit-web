import { useState } from 'react'
import { XIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Input } from '@/components/ui/form/input'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'

type GoToDateFieldProps = {
  onGoToDate: (date: string) => void
  onClear: () => void
}

function GoToDateField({ onGoToDate, onClear }: GoToDateFieldProps) {
  const { t } = useTranslation('agenda')
  const [date, setDate] = useState('')

  function handleChange(value: string) {
    setDate(value)

    if (value) onGoToDate(value)
  }

  function handleClear() {
    setDate('')
    onClear()
  }

  return (
    <FormFieldWrapper label={t('agenda:filters.goToDate')} htmlFor="agenda-goto-date">
      <div className="relative">
        <Input
          id="agenda-goto-date"
          type="date"
          value={date}
          onChange={(event) => handleChange(event.target.value)}
        />

        {date && (
          <button
            type="button"
            aria-label={t('agenda:filters.clearDate')}
            className="absolute top-1/2 right-9 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            onClick={handleClear}
          >
            <XIcon className="size-4" />
          </button>
        )}
      </div>
    </FormFieldWrapper>
  )
}

export default GoToDateField
