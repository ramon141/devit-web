import { ImageIcon, MapPinIcon } from 'lucide-react'
import type { Attachment, PropertyPhoto, PropertyWithRelations } from '@/api/generated/models'
import PropertyCardHeader from '@/pages/crm/Imoveis/components/list/PropertyCard/components/PropertyCardHeader'
import PropertyCardFooter from '@/pages/crm/Imoveis/components/list/PropertyCard/components/PropertyCardFooter'
import { getAddressCityName } from '@/shared/constants/domain/cities'

type PropertyCardBodyProps = {
  property: PropertyWithRelations
}

function coverUrl(photos?: (PropertyPhoto & { attachment?: Attachment })[]) {
  const cover = photos?.find((photo) => photo.cover) ?? photos?.[0]
  return cover?.attachment?.url ?? null
}

// Foto de capa e dados principais do imóvel
function PropertyCardBody({ property }: PropertyCardBodyProps) {
  const photo = coverUrl(property.propertyPhotos)
  const region = property.address?.region

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-4 @lg:flex-row">
      <div
        className="flex h-36 w-full shrink-0 items-center justify-center overflow-hidden
          rounded-lg bg-muted sm:w-48"
      >
        {photo ? (
          <img
            src={photo}
            alt={property.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        ) : (
          <ImageIcon className="size-8 text-muted-foreground/60" />
        )}
      </div>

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
