import { toggleBoxEndClass } from '@/shared/lib/toggleBox'
import { Controller, useFormState, type UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Input } from '@/components/ui/form/input'
import { Textarea } from '@/components/ui/form/textarea'
import { Switch } from '@/components/ui/form/switch'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import type { ProposalFormValues } from '@/pages/crm/Proposte/schemas/proposalSchema'

type ProposalDatesAndNotesFieldsProps = {
  form: UseFormReturn<ProposalFormValues>
}

function ProposalDatesAndNotesFields({ form }: ProposalDatesAndNotesFieldsProps) {
  const { t } = useTranslation('proposte')
  const { register, control } = form
  const { errors } = useFormState({ control })

  return (
    <>
      <FormFieldWrapper
        id="modal-field-proposalDate"
        label={t('datesAndNotesFields.proposalDateLabel')}
        required
        error={errors.proposalDate?.message}
      >
        <Input {...register('proposalDate')} type="date" />
      </FormFieldWrapper>

      <FormFieldWrapper
        id="modal-field-validUntil"
        label={t('datesAndNotesFields.validUntilLabel')}
        error={errors.validUntil?.message}
      >
        <Input {...register('validUntil')} type="date" />
      </FormFieldWrapper>

      <div id="modal-field-financed">
        <Controller
          control={control}
          name="financed"
          render={({ field }) => (
            <label className={toggleBoxEndClass}>
              <Switch checked={field.value} onCheckedChange={field.onChange} />
              {t('datesAndNotesFields.financedLabel')}
            </label>
          )}
        />
      </div>

      <div className="sm:col-span-2">
        <FormFieldWrapper
          id="modal-field-rejectionReason"
          label={t('datesAndNotesFields.rejectionReasonLabel')}
          error={errors.rejectionReason?.message}
        >
          <Input {...register('rejectionReason')} />
        </FormFieldWrapper>
      </div>

      <div className="sm:col-span-2">
        <FormFieldWrapper
          id="modal-field-notes"
          label={t('datesAndNotesFields.notesLabel')}
          error={errors.notes?.message}
        >
          <Textarea {...register('notes')} rows={2} />
        </FormFieldWrapper>
      </div>
    </>
  )
}

export default ProposalDatesAndNotesFields
