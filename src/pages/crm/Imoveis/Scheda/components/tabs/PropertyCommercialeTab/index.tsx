import FieldHint from '@/components/form/FieldHint'
import type { FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Separator } from '@/components/ui/display/separator'
import { usePropertyCommercialForm } from '@/pages/crm/Imoveis/Scheda/hooks/forms/usePropertyCommercialForm'
import { usePropertyHeatingForm } from '@/pages/crm/Imoveis/Scheda/hooks/forms/usePropertyHeatingForm'
import CommercialActivityFields from '@/pages/crm/Imoveis/Scheda/components/fields/CommercialActivityFields'
import CommercialAreaFields from '@/pages/crm/Imoveis/Scheda/components/fields/CommercialAreaFields'
import PropertyRoomsManager from '@/pages/crm/Imoveis/Scheda/components/managers/PropertyRoomsManager'
import PropertyHeatingSection from '@/pages/crm/Imoveis/Scheda/components/sections/PropertyHeatingSection'
import PropertyFeaturesSection from '@/pages/crm/Imoveis/Scheda/components/sections/PropertyFeaturesSection'
import { getAmenityOptions, getIndustrialFeatureOptions } from '@/pages/crm/Imoveis/Scheda/schemas/featureOptions'

type PropertyCommercialeTabProps = {
  propertyId: string
  onNext: () => void
}

function PropertyCommercialeTab({ propertyId, onNext }: PropertyCommercialeTabProps) {
  const { t } = useTranslation('imoveis')
  const { form, isLoading, onSubmit } = usePropertyCommercialForm(propertyId, onNext)
  const heating = usePropertyHeatingForm(propertyId)

  // Um único "Próximo" grava os dados comerciais e o aquecimento juntos
  function handleSubmit(event: FormEvent) {
    heating.onSubmit(event)
    onSubmit(event)
  }

  if (isLoading || heating.isLoading) return null

  return (
    <form id="property-tab-form-commerciale" noValidate onSubmit={handleSubmit} className="flex h-full min-h-0 flex-col">
      <div className="grid flex-1 min-h-0 content-start gap-4 overflow-y-auto p-1 pb-16 @sm:grid-cols-2">
        <FieldHint className="@sm:col-span-2">{t('scheda.registryNote')}</FieldHint>
        <CommercialActivityFields form={form} />
        <CommercialAreaFields form={form} />

        <Separator className="@sm:col-span-2" />
        <PropertyHeatingSection form={heating.form} />

        <Separator className="@sm:col-span-2" />
        <PropertyRoomsManager propertyId={propertyId} />

        <Separator className="@sm:col-span-2" />
        <PropertyFeaturesSection
          propertyId={propertyId}
          category="amenity"
          title={t('scheda.commercialeTab.otherDataTitle')}
          options={getAmenityOptions(t)}
        />
        <PropertyFeaturesSection
          propertyId={propertyId}
          category="industrial"
          title={t('scheda.commercialeTab.systemsTitle')}
          options={getIndustrialFeatureOptions(t)}
        />
      </div>
    </form>
  )
}

export default PropertyCommercialeTab
