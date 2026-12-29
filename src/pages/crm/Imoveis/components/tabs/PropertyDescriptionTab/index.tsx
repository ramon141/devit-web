import { useFormState, type UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { GlobeIcon, LockIcon } from 'lucide-react'
import type { FormEvent } from 'react'
import { Separator } from '@/components/ui/display/separator'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import ControlledInput from '@/components/form/ControlledInput'
import ControlledTextarea from '@/components/form/ControlledTextarea'
import PropertyDescrizioneTab from '@/pages/crm/Imoveis/Scheda/components/tabs/PropertyDescrizioneTab'
import { usePropertyAdditionalForm } from '@/pages/crm/Imoveis/Scheda/hooks/forms/usePropertyAdditionalForm'
import { usePropertyHeatingForm } from '@/pages/crm/Imoveis/Scheda/hooks/forms/usePropertyHeatingForm'
import { usePropertyCadastralForm } from '@/pages/crm/Imoveis/Scheda/hooks/forms/usePropertyCadastralForm'
import type { PropertyFormValues } from '@/pages/crm/Imoveis/schemas/propertySchema'

type PropertyDescriptionTabProps = {
  form: UseFormReturn<PropertyFormValues>
  onSubmit: (event: FormEvent) => void
  propertyId?: string
}

function PropertyDescriptionTab({ form, onSubmit, propertyId }: PropertyDescriptionTabProps) {
  const { t } = useTranslation('imoveis')
  const { control } = form
  const { errors } = useFormState({ control })

  const additional = usePropertyAdditionalForm(propertyId ?? '')
  const heating = usePropertyHeatingForm(propertyId ?? '')
  const cadastral = usePropertyCadastralForm(propertyId ?? '')

  // Um único "Próximo" salva o form principal e as seções extras juntos
  function handleSubmit(event: FormEvent) {
    additional.onSubmit(event)
    heating.onSubmit(event)
    cadastral.onSubmit(event)
    onSubmit(event)
  }

  return (
    <form id="property-tab-form-descrizione" noValidate onSubmit={handleSubmit} className="flex h-full min-h-0 flex-col">
      <div className="grid flex-1 min-h-0 content-start gap-4 overflow-y-auto p-1 pb-16 @sm:grid-cols-2">
        <FormFieldWrapper id="property-field-areaSqm" siteField="areaSqm" label={t('descriptionTab.areaLabel')} error={errors.areaSqm?.message}>
          <ControlledInput control={control} name="areaSqm" type="number" placeholder="90" />
        </FormFieldWrapper>

        <FormFieldWrapper id="property-field-bedrooms" siteField="bedrooms" label={t('descriptionTab.bedroomsLabel')} error={errors.bedrooms?.message}>
          <ControlledInput control={control} name="bedrooms" type="number" placeholder="2" />
        </FormFieldWrapper>

        <FormFieldWrapper id="property-field-bathrooms" siteField="bathrooms" label={t('descriptionTab.bathroomsLabel')} error={errors.bathrooms?.message}>
          <ControlledInput control={control} name="bathrooms" type="number" placeholder="1" />
        </FormFieldWrapper>

        <FormFieldWrapper id="property-field-parkingSpots" siteField="parkingSpots" label={t('descriptionTab.parkingLabel')} error={errors.parkingSpots?.message}>
          <ControlledInput control={control} name="parkingSpots" type="number" placeholder="1" />
        </FormFieldWrapper>

        <div className="grid gap-4 @sm:col-span-2 @2xl:grid-cols-2">
          <section className="grid content-start gap-2 rounded-lg border border-amber-300 bg-amber-50 p-3 text-amber-900">
            <div className="flex items-center gap-2 text-sm font-medium text-amber-900">
              <LockIcon className="size-4" />
              {t('descriptionTab.internalTitle')}
            </div>
            <p className="text-xs text-amber-900">{t('descriptionTab.internalWarning')}</p>

            <FormFieldWrapper
              id="property-field-internalDescription"
              label={t('descriptionTab.internalLabel')}
              error={errors.internalDescription?.message}
            >
              <ControlledTextarea control={control} name="internalDescription" rows={6} />
            </FormFieldWrapper>
          </section>

          <section className="grid content-start gap-2 rounded-lg border p-3">
            <div className="flex items-center gap-2 text-sm font-medium">
              <GlobeIcon className="size-4" />
              {t('descriptionTab.publicTitle')}
            </div>
            <p className="text-xs text-muted-foreground">{t('descriptionTab.publicHint')}</p>

            <FormFieldWrapper
              id="property-field-description"
              siteField="description"
              label={t('descriptionTab.descriptionLabel')}
              error={errors.description?.message}
            >
              <ControlledTextarea control={control} name="description" rows={6} />
            </FormFieldWrapper>
          </section>
        </div>

        <FormFieldWrapper id="property-field-instagramUrl" siteField="instagramUrl" label={t('descriptionTab.instagramLabel')} error={errors.instagramUrl?.message}>
          <ControlledInput control={control} name="instagramUrl" type="url" placeholder={t('descriptionTab.socialPlaceholder')} />
        </FormFieldWrapper>

        <FormFieldWrapper id="property-field-tiktokUrl" siteField="tiktokUrl" label={t('descriptionTab.tiktokLabel')} error={errors.tiktokUrl?.message}>
          <ControlledInput control={control} name="tiktokUrl" type="url" placeholder={t('descriptionTab.socialPlaceholder')} />
        </FormFieldWrapper>

        <Separator className="@sm:col-span-2" />
        <div className="@sm:col-span-2">
          <PropertyDescrizioneTab
            propertyId={propertyId ?? ''}
            additionalForm={additional.form}
            heatingForm={heating.form}
            cadastralForm={cadastral.form}
            isLoadingDetail={additional.isLoading || heating.isLoading || cadastral.isLoading}
          />
        </div>
      </div>
    </form>
  )
}

export default PropertyDescriptionTab
