import { Controller, useFormState, useWatch, type UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { MegaphoneIcon } from 'lucide-react'
import { Input } from '@/components/ui/form/input'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import FormSection from '@/components/form/FormSection'
import SelectField from '@/components/fields/SelectField'
import {
  getPersonAcquisitionSourceOptions,
  type PersonFormValues,
} from '@/pages/crm/Clientes/schemas/personSchema'
import { useBrokerOptions } from '@/shared/hooks/search/useBrokerOptions'

type PersonOriginSectionProps = {
  form: UseFormReturn<PersonFormValues>
}

// Como conheceu a imobiliária e corretor responsável
function PersonOriginSection({ form }: PersonOriginSectionProps) {
  const { t } = useTranslation('clientes')
  const { register, control } = form
  const { errors } = useFormState({ control })
  const brokerOptions = useBrokerOptions()
  const source = useWatch({ control, name: 'acquisitionSource' })

  return (
    <FormSection icon={MegaphoneIcon} title={t('personFormSections.origin')}>
      <FormFieldWrapper
        id="modal-field-acquisitionSource"
        label={t('personFormFields.acquisitionSource')}
        hint={t('personFormFields.acquisitionSourceHint')}
        error={errors.acquisitionSource?.message}
      >
        <Controller
          control={control}
          name="acquisitionSource"
          render={({ field }) => (
            <SelectField
              value={field.value}
              onValueChange={field.onChange}
              options={getPersonAcquisitionSourceOptions(t)}
            />
          )}
        />
      </FormFieldWrapper>

      <FormFieldWrapper
        id="modal-field-responsibleBrokerId"
        label={t('personFormFields.responsibleBroker')}
        error={errors.responsibleBrokerId?.message}
      >
        <Controller
          control={control}
          name="responsibleBrokerId"
          render={({ field }) => (
            <SelectField
              value={field.value}
              onValueChange={field.onChange}
              options={brokerOptions}
            />
          )}
        />
      </FormFieldWrapper>

      {source === 'other' && (
        <div className="@md:col-span-2">
          <FormFieldWrapper
            id="modal-field-acquisitionSourceOther"
            label={t('personFormFields.acquisitionSourceOther')}
            error={errors.acquisitionSourceOther?.message}
          >
            <Input
              {...register('acquisitionSourceOther')}
              maxLength={200}
              placeholder={t('personFormFields.acquisitionSourceOtherPlaceholder')}
            />
          </FormFieldWrapper>
        </div>
      )}
    </FormSection>
  )
}

export default PersonOriginSection
