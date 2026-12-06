import { Controller, useFormState, type UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { UserRoundIcon } from 'lucide-react'
import { Input } from '@/components/ui/form/input'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import FormSection from '@/components/form/FormSection'
import SelectField from '@/components/fields/SelectField'
import {
  getPersonAgeRangeOptions,
  getPersonRoleOptions,
  getPersonTypeOptions,
  type PersonFormValues,
} from '@/pages/crm/Clientes/schemas/personSchema'

type PersonIdentitySectionProps = {
  form: UseFormReturn<PersonFormValues>
}

// Nome, tipo, papel, nascimento, faixa etária, profissão e apelido
function PersonIdentitySection({ form }: PersonIdentitySectionProps) {
  const { t } = useTranslation('clientes')
  const { register, control } = form
  const { errors } = useFormState({ control })

  return (
    <FormSection icon={UserRoundIcon} title={t('personFormSections.identity')}>
      <FormFieldWrapper
        id="modal-field-name"
        label={t('personFormFields.name')}
        required
        error={errors.name?.message}
      >
        <Input {...register('name')} placeholder={t('personFormFields.namePlaceholder')} />
      </FormFieldWrapper>

      <FormFieldWrapper
        id="modal-field-lastName"
        label={t('personFormFields.lastName')}
        error={errors.lastName?.message}
      >
        <Input {...register('lastName')} placeholder={t('personFormFields.lastNamePlaceholder')} />
      </FormFieldWrapper>

      <FormFieldWrapper
        id="modal-field-personType"
        label={t('personFormFields.personType')}
        required
        error={errors.personType?.message}
      >
        <Controller
          control={control}
          name="personType"
          render={({ field }) => (
            <SelectField
              value={field.value}
              onValueChange={field.onChange}
              options={getPersonTypeOptions(t)}
            />
          )}
        />
      </FormFieldWrapper>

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

      <FormFieldWrapper
        id="modal-field-ageRange"
        label={t('personFormFields.ageRange')}
        error={errors.ageRange?.message}
      >
        <Controller
          control={control}
          name="ageRange"
          render={({ field }) => (
            <SelectField
              value={field.value ?? ''}
              onValueChange={field.onChange}
              options={getPersonAgeRangeOptions(t)}
              placeholder={t('personFormFields.ageRangePlaceholder')}
            />
          )}
        />
      </FormFieldWrapper>

      <FormFieldWrapper
        id="modal-field-profession"
        label={t('personFormFields.profession')}
        error={errors.profession?.message}
      >
        <Input
          {...register('profession')}
          placeholder={t('personFormFields.professionPlaceholder')}
        />
      </FormFieldWrapper>

      <FormFieldWrapper
        id="modal-field-nickname"
        label={t('personFormFields.nickname')}
        error={errors.nickname?.message}
      >
        <Input {...register('nickname')} placeholder={t('personFormFields.nicknamePlaceholder')} />
      </FormFieldWrapper>
    </FormSection>
  )
}

export default PersonIdentitySection
