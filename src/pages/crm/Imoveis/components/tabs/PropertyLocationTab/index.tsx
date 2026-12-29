import { useFormState, type UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import type { FormEvent } from 'react'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import ControlledInput from '@/components/form/ControlledInput'
import PropertyCityField from '@/pages/crm/Imoveis/components/form/PropertyCityField'
import PropertyNeighborhoodField from '@/pages/crm/Imoveis/components/form/PropertyNeighborhoodField'
import PropertyLocationDetailSection from '@/pages/crm/Imoveis/Scheda/components/sections/PropertyLocationDetailSection'
import { usePropertyLocationDetailForm } from '@/pages/crm/Imoveis/Scheda/hooks/forms/usePropertyLocationDetailForm'
import type { PropertyFormValues } from '@/pages/crm/Imoveis/schemas/propertySchema'

type PropertyLocationTabProps = {
  form: UseFormReturn<PropertyFormValues>
  onSubmit: (event: FormEvent) => void
  propertyId?: string
}

function PropertyLocationTab({ form, onSubmit, propertyId }: PropertyLocationTabProps) {
  const { t } = useTranslation('imoveis')
  const { control } = form
  const { errors } = useFormState({ control })
  const locationDetail = usePropertyLocationDetailForm(propertyId ?? '')

  // Um único "Próximo" salva o form principal e os detalhes de localização juntos
  function handleSubmit(event: FormEvent) {
    locationDetail.onSubmit(event)
    onSubmit(event)
  }

  return (
    <form id="property-tab-form-localizzazione" noValidate onSubmit={handleSubmit} className="flex h-full min-h-0 flex-col">
      <div className="grid grid-cols-1 flex-1 min-h-0 content-start gap-4 overflow-y-auto p-1 pb-16 @sm:grid-cols-2">
        <PropertyCityField form={form} />

        <FormFieldWrapper id="property-field-region" siteField="region" label={t('locationTab.regionLabel')} error={errors.region?.message}>
          <ControlledInput control={control} name="region" placeholder={t('locationTab.regionPlaceholder')} />
        </FormFieldWrapper>

        <FormFieldWrapper id="property-field-postalCode" label={t('locationTab.postalCodeLabel')} error={errors.postalCode?.message}>
          <ControlledInput control={control} name="postalCode" placeholder={t('locationTab.postalCodePlaceholder')} />
        </FormFieldWrapper>

        <FormFieldWrapper id="property-field-street" siteField="street" label={t('locationTab.streetLabel')} error={errors.street?.message}>
          <ControlledInput control={control} name="street" placeholder={t('locationTab.streetPlaceholder')} />
        </FormFieldWrapper>

        <FormFieldWrapper id="property-field-number" label={t('locationTab.numberLabel')} error={errors.number?.message}>
          <ControlledInput control={control} name="number" placeholder={t('locationTab.numberPlaceholder')} />
        </FormFieldWrapper>

        <PropertyNeighborhoodField form={form} error={errors.neighborhoodId?.message} />

        <FormFieldWrapper id="property-field-complement" label={t('locationTab.complementLabel')} error={errors.complement?.message}>
          <ControlledInput control={control} name="complement" placeholder={t('locationTab.complementPlaceholder')} />
        </FormFieldWrapper>

        {!locationDetail.isLoading && <PropertyLocationDetailSection form={locationDetail.form} />}
      </div>
    </form>
  )
}

export default PropertyLocationTab
