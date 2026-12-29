import type { PropertyWithRelations } from '@/api/generated/models'
import PropertyCardBody from '@/pages/crm/Imoveis/components/list/PropertyCard/components/PropertyCardBody'
import PropertyCardAside from '@/pages/crm/Imoveis/components/list/PropertyCard/components/PropertyCardAside'

type PropertyCardProps = {
  property: PropertyWithRelations
}

function PropertyCard({ property }: PropertyCardProps) {
  return (
    <div className="@container">
      <div
        className="flex flex-col gap-4 rounded-xl border border-border bg-card p-4
          transition-colors hover:border-foreground/25 @3xl:flex-row"
      >
        <PropertyCardBody property={property} />
        <PropertyCardAside property={property} />
      </div>
    </div>
  )
}

export default PropertyCard
