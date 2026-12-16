import { useMemo } from 'react'
import { useSiteDict } from '@/shared/lib/site/dict'
import { googleMapsUrl } from '@/shared/lib/site/geo'
import MapPinsLayer from '@/pages/Site/views/Home/components/MapExplorer/MapPinsLayer'
import type { MapPin } from '@/pages/Site/views/Home/types/mapPin'

const ignoreSelect = () => {}

type PropertyMapProps = {
  lat: number
  lng: number
  radiusMeters: number
  exactLocation: boolean
  purpose: string
  label: string
}

/**
 * "Dove si trova": o mesmo mapa navegável da home, só com este imóvel: o ponto
 * exato (com acesso ao Google Maps) quando liberado, senão a área aproximada.
 */
function PropertyMap({ lat, lng, radiusMeters, exactLocation, purpose, label }: PropertyMapProps) {
  const { dict } = useSiteDict()
  const pins = useMemo<MapPin[]>(
    () => [
      {
        id: label,
        href: '',
        title: label,
        price: '',
        zone: '',
        zoneLabel: '',
        purpose,
        lat,
        lng,
        radiusMeters,
        exactLocation,
      },
    ],
    [lat, lng, radiusMeters, exactLocation, purpose, label]
  )

  return (
    <section className="mt-12" aria-labelledby="dove">
      <h2
        id="dove"
        className="mb-5 font-site-mono text-[0.72rem] uppercase tracking-[0.16em] text-site-ink"
      >
        {dict.map.where}
      </h2>

      <figure className="mappa-static m-0" aria-label={label}>
        <MapPinsLayer pins={pins} activeId={null} onSelect={ignoreSelect} />
        <figcaption className="mappa-attr">{dict.map.attribution}</figcaption>
      </figure>

      <div className="mt-4 text-sm text-site-ink-soft">
        {exactLocation ? (
          <a
            href={googleMapsUrl(lat, lng)}
            target="_blank"
            rel="noopener"
            className="font-semibold text-site-ink underline decoration-site-accent decoration-2 underline-offset-4"
          >
            {dict.map.openGoogle} ↗
          </a>
        ) : (
          <p className="m-0">{dict.map.approx}</p>
        )}
      </div>
    </section>
  )
}

export default PropertyMap
