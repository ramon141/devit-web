import { Controller, useFormState, type UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { StickyNoteIcon } from 'lucide-react'
import { Textarea } from '@/components/ui/form/textarea'
import { Switch } from '@/components/ui/form/switch'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import FormSection from '@/components/form/FormSection'
import type { PersonFormValues } from '@/pages/crm/Clientes/schemas/personSchema'
import { toggleBoxClass } from '@/shared/lib/toggleBox'

type PersonExtraSectionProps = {
  form: UseFormReturn<PersonFormValues>
}

// Observações e situação (ativo)
function PersonExtraSection({ form }: PersonExtraSectionProps) {
  const { t } = useTranslation('clientes')
  const { register, control } = form
  const { errors } = useFormState({ control })

  return (
    <FormSection icon={StickyNoteIcon} title={t('personFormSections.extra')}>
      <div className="@md:col-span-2">
        <FormFieldWrapper
          id="modal-field-notes"
          label={t('personFormFields.notes')}
          error={errors.notes?.message}
        >
          <Textarea {...register('notes')} rows={3} />
        </FormFieldWrapper>
      </div>

      <div id="modal-field-active" className="@md:col-span-2">
        <Controller
          control={control}
          name="active"
          render={({ field }) => (
            <label className={toggleBoxClass}>
              <Switch checked={field.value} onCheckedChange={field.onChange} />
              {t('personFormFields.active')}
            </label>
          )}
        />
      </div>
    </FormSection>
  )
}

export default PersonExtraSection
