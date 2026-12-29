import FieldHint from '@/components/form/FieldHint'
import { useTranslation } from 'react-i18next'
import { Separator } from '@/components/ui/display/separator'
import { usePropertyIndustrialForm } from '@/pages/crm/Imoveis/Scheda/hooks/forms/usePropertyIndustrialForm'
import IndustrialDetailFields from '@/pages/crm/Imoveis/Scheda/components/fields/IndustrialDetailFields'
import PropertyIndustrialAreasManager from '@/pages/crm/Imoveis/Scheda/components/managers/PropertyIndustrialAreasManager'
import PropertyFeaturesSection from '@/pages/crm/Imoveis/Scheda/components/sections/PropertyFeaturesSection'
import { getIndustrialFeatureOptions } from '@/pages/crm/Imoveis/Scheda/schemas/featureOptions'

type PropertyIndustrialeTabProps = {
  propertyId: string
  onNext: () => void
}

function PropertyIndustrialeTab({ propertyId, onNext }: PropertyIndustrialeTabProps) {
  const { t } = useTranslation('imoveis')
  const { form, isLoading, onSubmit } = usePropertyIndustrialForm(propertyId, onNext)

  if (isLoading) return null

  return (
    <form id="property-tab-form-industriale" noValidate onSubmit={onSubmit} className="flex h-full min-h-0 flex-col">
      <div className="grid flex-1 min-h-0 content-start gap-4 overflow-y-auto p-1 pb-16 @sm:grid-cols-2">
        <FieldHint className="@sm:col-span-2">{t('scheda.registryNote')}</FieldHint>
        <IndustrialDetailFields form={form} />

        <Separator className="@sm:col-span-2" />
        <PropertyIndustrialAreasManager propertyId={propertyId} />

        <Separator className="@sm:col-span-2" />
        <PropertyFeaturesSection
          propertyId={propertyId}
          category="industrial"
          title={t('scheda.industrialeTab.otherDataTitle')}
          options={getIndustrialFeatureOptions(t)}
        />
      </div>
    </form>
  )
}

export default PropertyIndustrialeTab
