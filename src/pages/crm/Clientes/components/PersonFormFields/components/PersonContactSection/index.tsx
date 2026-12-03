import { useFormState, type UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { PhoneIcon } from 'lucide-react'
import { Input } from '@/components/ui/form/input'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import FormSection from '@/components/form/FormSection'
import { formatPhone } from '@/shared/utils/format/formatPhone'
import type { PersonFormValues } from '@/pages/crm/Clientes/schemas/personSchema'

type PersonContactSectionProps = {
  form: UseFormReturn<PersonFormValues>
}

// E-mail e telefones
function PersonContactSection({ form }: PersonContactSectionProps) {
  const { t } = useTranslation('clientes')
  const { register, control, setValue } = form
  const { errors } = useFormState({ control })

  // Aplica a máscara no valor do formulário (o campo é atualizado junto)
  function maskPhone(name: 'phone' | 'secondaryPhone', value: string) {
    setValue(name, formatPhone(value))
  }

  return (
    <FormSection icon={PhoneIcon} title={t('personFormSections.contact')}>
      <div className="sm:col-span-2">
        <FormFieldWrapper
          id="modal-field-email"
          label={t('personFormFields.email')}
          error={errors.email?.message}
        >
          <Input
            {...register('email')}
            type="email"
            placeholder={t('personFormFields.emailPlaceholder')}
          />
        </FormFieldWrapper>
      </div>

      <FormFieldWrapper
        id="modal-field-phone"
        label={t('personFormFields.phone')}
        error={errors.phone?.message}
      >
        <Input
          {...register('phone', { onChange: (event) => maskPhone('phone', event.target.value) })}
          inputMode="tel"
          placeholder={t('personFormFields.phonePlaceholder')}
        />
      </FormFieldWrapper>

      <FormFieldWrapper
        id="modal-field-secondaryPhone"
        label={t('personFormFields.secondaryPhone')}
        error={errors.secondaryPhone?.message}
      >
        <Input
          {...register('secondaryPhone', {
            onChange: (event) => maskPhone('secondaryPhone', event.target.value),
          })}
          inputMode="tel"
          placeholder={t('personFormFields.phonePlaceholder')}
        />
      </FormFieldWrapper>
    </FormSection>
  )
}

export default PersonContactSection
