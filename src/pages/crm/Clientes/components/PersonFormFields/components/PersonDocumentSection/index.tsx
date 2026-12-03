import { useFormState, type UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { IdCardIcon } from 'lucide-react'
import { Input } from '@/components/ui/form/input'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import FormSection from '@/components/form/FormSection'
import type { PersonFormValues } from '@/pages/crm/Clientes/schemas/personSchema'

type PersonDocumentSectionProps = {
  form: UseFormReturn<PersonFormValues>
}

// Tipo e número do documento
function PersonDocumentSection({ form }: PersonDocumentSectionProps) {
  const { t } = useTranslation('clientes')
  const { register, control } = form
  const { errors } = useFormState({ control })

  return (
    <FormSection icon={IdCardIcon} title={t('personFormSections.document')}>
      <FormFieldWrapper
        id="modal-field-documentType"
        label={t('personFormFields.documentType')}
        error={errors.documentType?.message}
      >
        <Input
          {...register('documentType')}
          placeholder={t('personFormFields.documentTypePlaceholder')}
        />
      </FormFieldWrapper>

      <FormFieldWrapper
        id="modal-field-documentNumber"
        label={t('personFormFields.documentNumber')}
        error={errors.documentNumber?.message}
      >
        <Input {...register('documentNumber')} />
      </FormFieldWrapper>
    </FormSection>
  )
}

export default PersonDocumentSection
