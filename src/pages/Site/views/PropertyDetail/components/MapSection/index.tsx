import { toNumber } from '@/shared/lib/site/property'
import type { SiteDetail } from '@/shared/lib/site/types'
import PropertyMap from '@/pages/Site/views/PropertyDetail/components/PropertyMap'

// A ficha só mostra o mapa quando o imóvel tem coordenada
function MapSection({ property }: { property: SiteDetail }) {
  const lat = toNumber(property.locationDetail?.latitude)
  const lng = toNumber(property.locationDetail?.longitude)

  if (lat === null || lng === null) return null

  return (
    <PropertyMap
      lat={lat}
      lng={lng}
      radiusMeters={toNumber(property.locationDetail?.radiusMeters) ?? 0}
      exactLocation={property.locationDetail?.exactLocation ?? false}
      purpose={property.purpose ?? 'sale'}
      label={property.title ?? ''}
    />
  )
}

export default MapSection
