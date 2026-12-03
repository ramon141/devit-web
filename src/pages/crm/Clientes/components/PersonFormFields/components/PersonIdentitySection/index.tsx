import { Controller, useFormState, type UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { UserRoundIcon } from 'lucide-react'
import { Input } from '@/components/ui/form/input'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import FormSection from '@/components/form/FormSection'
import SelectField from '@/components/fields/SelectField'
import { getPersonRoleOptions, type PersonFormValues } from '@/pages/crm/Clientes/schemas/personSchema'

type PersonIdentitySectionProps = {
  form: UseFormReturn<PersonFormValues>
}

// Nome, papel e data de nascimento
function PersonIdentitySection({ form }: PersonIdentitySectionProps) {
  const { t } = useTranslation('clientes')
  const { register, control } = form
  const { errors } = useFormState({ control })

  return (
    <FormSection icon={UserRoundIcon} title={t('personFormSections.identity')}>
      <div className="sm:col-span-2">
        <FormFieldWrapper
          id="modal-field-name"
          label={t('personFormFields.name')}
          required
          error={errors.name?.message}
        >
          <Input {...register('name')} placeholder={t('personFormFields.namePlaceholder')} />
        </FormFieldWrapper>
      </div>

      <FormFieldWrapper
        id="modal-field-role"
        label={t('personFormFields.role')}
        required
        error={errors.role?.message}
      >
        <Controller
          control={control}
          name="role"
          render={({ field }) => (
            <SelectField
              value={field.value}
              onValueChange={field.onChange}
              options={getPersonRoleOptions(t)}
            />
          )}
        />
      </FormFieldWrapper>

      <FormFieldWrapper
        id="modal-field-birthDate"
        label={t('personFormFields.birthDate')}
        error={errors.birthDate?.message}
      >
        <Input {...register('birthDate')} type="date" />
      </FormFieldWrapper>
    </FormSection>
  )
}

export default PersonIdentitySection
