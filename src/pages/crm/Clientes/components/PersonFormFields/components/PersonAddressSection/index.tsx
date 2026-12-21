import { useFormState, type UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { MapPinIcon } from 'lucide-react'
import { Input } from '@/components/ui/form/input'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import FormSection from '@/components/form/FormSection'
import type { PersonFormValues } from '@/pages/crm/Clientes/schemas/personSchema'
import PersonNeighborhoodField from '@/pages/crm/Clientes/components/PersonNeighborhoodField'
import PersonCityField from '@/pages/crm/Clientes/components/PersonCityField'

type PersonAddressSectionProps = {
  form: UseFormReturn<PersonFormValues>
}

const TEXT_FIELDS = ['country', 'region', 'postalCode', 'street', 'number'] as const

// Endereço do cliente; os campos de texto simples saem de uma lista
function PersonAddressSection({ form }: PersonAddressSectionProps) {
  const { t } = useTranslation('clientes')
  const { register, control } = form
  const { errors } = useFormState({ control })

  return (
    <FormSection icon={MapPinIcon} title={t('personFormSections.address')}>
      {TEXT_FIELDS.map((name) => (
        <FormFieldWrapper
          key={name}
          id={`modal-field-${name}`}
          label={t(`personFormFields.${name}`)}
          error={errors[name]?.message}
        >
          <Input {...register(name)} placeholder={t(`personFormFields.${name}Placeholder`)} />
        </FormFieldWrapper>
      ))}

      <PersonCityField form={form} error={errors.city?.message} />

      <PersonNeighborhoodField form={form} error={errors.neighborhoodId?.message} />

      <FormFieldWrapper
        id="modal-field-complement"
        label={t('personFormFields.complement')}
        error={errors.complement?.message}
      >
        <Input
          {...register('complement')}
          placeholder={t('personFormFields.complementPlaceholder')}
        />
      </FormFieldWrapper>
    </FormSection>
  )
}

export default PersonAddressSection
