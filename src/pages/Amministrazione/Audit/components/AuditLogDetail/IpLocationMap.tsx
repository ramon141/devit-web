import { useEffect } from 'react'
import L from 'leaflet'
import { useLeafletMap } from '@/shared/hooks/ui/useLeafletMap'
import { pinIcon } from '@/shared/lib/mapIcons'

type IpLocationMapProps = {
  latitude: number
  longitude: number
}

const CITY_ZOOM = 10

function IpLocationMap({ latitude, longitude }: IpLocationMapProps) {
  const { containerRef, map } = useLeafletMap({ center: [latitude, longitude], zoom: CITY_ZOOM })

  useEffect(() => {
    if (!map) return

    const marker = L.marker([latitude, longitude], { icon: pinIcon }).addTo(map)

    return () => {
      marker.remove()
    }
  }, [map, latitude, longitude])

  return <div ref={containerRef} className="h-48 w-full rounded-md border" />
}

export default IpLocationMap
