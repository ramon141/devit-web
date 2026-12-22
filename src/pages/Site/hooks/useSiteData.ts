import { useMemo } from 'react'
import { keepPreviousData } from '@tanstack/react-query'
import {
  usePublicCityControllerFind,
  usePublicHomeVideoControllerCurrent,
  usePublicPropertyControllerFacets,
  usePublicPropertyControllerFind,
  usePublicPropertyControllerFindById,
  usePublicPropertyControllerFindFeatured,
  usePublicPropertyMapControllerFind,
  usePublicZoneControllerFind,
} from '@/api/generated/api'
import type { PublicPropertyControllerFindParams } from '@/api/generated/models'
import { formatPrice, useSiteDict } from '@/shared/lib/site/dict'
import { toNumber } from '@/shared/lib/site/property'
import { SITE_PATHS } from '@/shared/lib/site/paths'
import type { SiteCard, SiteDetail } from '@/shared/lib/site/types'
import type { MapPin } from '@/pages/Site/views/Home/types/mapPin'
import { STABLE_DATA } from '@/shared/constants/ui/queryOptions'

// Toda leitura do site público passa por aqui (endpoints /public/*, sem login)

export function usePropertyList(params: PublicPropertyControllerFindParams) {
  return usePublicPropertyControllerFind(params, {
    query: { placeholderData: keepPreviousData, staleTime: 60 * 1000 },
  })
}

export function useFeaturedProperties(limit: number) {
  return usePublicPropertyControllerFindFeatured({ limit })
}

export function useProperty(slug: string) {
  return usePublicPropertyControllerFindById(slug, { query: { retry: false } })
}

export function useCities() {
  return usePublicCityControllerFind(STABLE_DATA)
}

// O site só mostra zonas que têm imóvel publicado
export function useZones() {
  return usePublicZoneControllerFind({
    query: {
      ...STABLE_DATA.query,
      select: (zones) => zones.filter((zone) => (zone.propertiesCount ?? 0) > 0),
    },
  })
}

// Vídeo da abertura configurado no gestionale (null = usar o vídeo padrão)
export function useHomeVideoUrl() {
  const { data } = usePublicHomeVideoControllerCurrent(STABLE_DATA)

  return data?.url ?? null
}

export function useCategoryFacets() {
  return usePublicPropertyControllerFacets(undefined, STABLE_DATA)
}

// Imóveis parecidos: mesma zona (ou cidade) e mesmo tipo de contrato, sem o próprio imóvel
export function useRelatedProperties(detail: SiteDetail | undefined) {
  const zone = detail?.zone?.slug
  const purpose = detail?.purpose === 'rent' ? 'rent' : 'sale'

  const { data, isSuccess } = usePublicPropertyControllerFind(
    { purpose, zone, cityId: zone ? undefined : (detail?.address?.cityId ?? undefined), limit: 4 },
    { query: { enabled: !!detail } }
  )

  const items = useMemo<SiteCard[]>(
    () => (data?.items ?? []).filter((item) => item.id !== detail?.id).slice(0, 3),
    [data, detail?.id]
  )

  return { items, isSuccess }
}

// Só o necessário para os pontos do mapa (a API já devolve só o que tem coordenada)
export function useMapPins() {
  const { dict, locale } = useSiteDict()
  const { data, isSuccess } = usePublicPropertyMapControllerFind({ query: { staleTime: 5 * 60 * 1000 } })

  const pins = useMemo<MapPin[]>(
    () =>
      (data ?? []).map((pin) => {
        const hasPrice = toNumber(pin.price) !== null
        const isRent = pin.purpose === 'rent' && hasPrice
        const pricePrefix = hasPrice && pin.priceFrom ? `${dict.property.priceFrom} ` : ''

        return {
          id: pin.id ?? '',
          href: SITE_PATHS.property(pin.slug ?? pin.id ?? ''),
          title: pin.title ?? '',
          price: pricePrefix + formatPrice(pin.price, locale, dict) + (isRent ? dict.property.perMonth : ''),
          zone: pin.zone?.slug ?? '',
          zoneLabel: pin.zone?.name ?? '',
          purpose: pin.purpose ?? 'sale',
          lat: toNumber(pin.latitude) ?? 0,
          lng: toNumber(pin.longitude) ?? 0,
          radiusMeters: toNumber(pin.radiusMeters) ?? 0,
          exactLocation: pin.exactLocation ?? false,
          cover: pin.coverPhotoUrl ?? undefined,
        }
      }),
    [data, dict, locale]
  )

  return { pins, isSuccess }
}
