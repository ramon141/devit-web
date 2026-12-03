import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import { SaveIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/display/button'
import { Textarea } from '@/components/ui/form/textarea'
import { useCalendarEventOutcome } from '@/pages/crm/Agenda/hooks/form/useCalendarEventOutcome'
import { formatDateTime } from '@/shared/utils/format/formatDate'

type CalendarEventOutcomeSectionProps = {
  calendarEventId: string
}

function CalendarEventOutcomeSection({ calendarEventId }: CalendarEventOutcomeSectionProps) {
  const { t } = useTranslation('agenda')
  const { outcomes, outcome, setOutcome, saveOutcome, isSaving } = useCalendarEventOutcome(calendarEventId)

  return (
    <div className="grid gap-3">
      <p className="text-sm font-medium">{t('agenda:outcomeSection.title')}</p>

      <FormFieldWrapper label={t('agenda:outcomeSection.label')}>
        <Textarea
          value={outcome}
          onChange={(event) => setOutcome(event.target.value)}
          placeholder={t('agenda:outcomeSection.placeholder')}
          rows={3}
        />
      </FormFieldWrapper>
      <div>
        <Button type="button" onClick={saveOutcome} disabled={isSaving}>
          <SaveIcon data-icon="inline-start" />
          {t('agenda:outcomeSection.save')}
        </Button>
      </div>

      <div className="grid gap-2">
        {outcomes.map((entry) => (
          <div key={entry.id} className="rounded-lg px-3 py-2 ring-1 ring-border">
            <p className="text-sm">{entry.outcome}</p>
            <p className="text-xs text-muted-foreground">{formatDateTime(entry.createdAt)}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CalendarEventOutcomeSection
