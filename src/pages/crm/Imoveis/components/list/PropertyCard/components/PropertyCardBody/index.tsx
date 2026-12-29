import { MapPinIcon } from 'lucide-react'
import type { PropertyWithRelations } from '@/api/generated/models'
import PropertyCardHeader from '@/pages/crm/Imoveis/components/list/PropertyCard/components/PropertyCardHeader'
import PropertyCardCarousel from '@/pages/crm/Imoveis/components/list/PropertyCard/components/PropertyCardCarousel'
import PropertyCardFooter from '@/pages/crm/Imoveis/components/list/PropertyCard/components/PropertyCardFooter'
import { getAddressCityName } from '@/shared/constants/domain/cities'

type PropertyCardBodyProps = {
  property: PropertyWithRelations
}

// Fotos e dados principais do imóvel
function PropertyCardBody({ property }: PropertyCardBodyProps) {
  const region = property.address?.region

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-4 @lg:flex-row">
      <PropertyCardCarousel photos={property.propertyPhotos} title={property.title} />

      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <PropertyCardHeader property={property} />

        <p className="truncate text-base font-semibold">
          {property.category?.name ?? property.title}
        </p>

        <p className="flex items-center gap-1 text-sm text-muted-foreground">
          <MapPinIcon className="size-3.5 shrink-0" />
          {getAddressCityName(property.address) || '—'}
          {region ? ` (${region})` : ''}
        </p>

        {property.description && (
          <p className="line-clamp-2 text-sm text-muted-foreground">{property.description}</p>
        )}

        <PropertyCardFooter property={property} />
      </div>
    </div>
  )
}

export default PropertyCardBody
