import PropertyFeesManager from '@/pages/crm/Imoveis/Scheda/components/managers/PropertyFeesManager'

type PropertyTasseTabProps = {
  propertyId: string
}

function PropertyTasseTab({ propertyId }: PropertyTasseTabProps) {
  return (
    <div className="grid gap-6 @sm:grid-cols-2">
      <PropertyFeesManager propertyId={propertyId} />
    </div>
  )
}

export default PropertyTasseTab
