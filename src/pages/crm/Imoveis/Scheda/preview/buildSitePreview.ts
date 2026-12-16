import type { SiteDetail } from '@/shared/lib/site/types'
import { toNumberOrNull } from '@/shared/utils/convert/toNumberOrNull'
import {
  buildListingDetail,
  buildPreviewExtras,
} from '@/pages/crm/Imoveis/Scheda/preview/buildSitePreviewExtras'
import type {
  PreviewAdditionalDetail,
  PreviewDetail,
  PreviewLocationDetail,
  SitePreviewInput,
} from '@/pages/crm/Imoveis/Scheda/preview/sitePreviewTypes'

// Lista permitida: as MESMAS chaves que GET /public/properties/{slug} devolve (devit-api,
// public-property-detail.helpers.ts, travadas pelo teste public-property-privacy). Se uma lista
// mudar, a outra tem que mudar junto — buildSitePreview.test.ts confere as chaves.
export const SITE_DETAIL_KEYS = [
  'additionalDetail', 'address', 'areaSqm', 'bathrooms', 'bedrooms', 'category', 'code',
  'condoFee', 'coverPhotoUrl', 'description', 'detail', 'documents', 'exclusive', 'featured', 'features',
  'id', 'instagramUrl', 'locationDetail', 'parkingSpots', 'photos', 'price', 'purpose',
  'rooms', 'slug', 'technical', 'tiktokUrl', 'title', 'zone',
] as const

// A API não publica imóvel suspenso nem "para republicar" (property-active.ts)
const HIDDEN_STATUSES = ['unavailable', 'to_republish']
const PREVIEW_ID = 'preview'
const DIACRITICS = /[̀-ͯ]/g
const NON_ALPHANUMERIC = /[^a-z0-9]+/g
const EDGE_DASHES = /^-+|-+$/g

export type SiteVisibility = 'visible' | 'notPublished' | 'hiddenStatus'

export function getSiteVisibility(status: string, publishedOnSite: boolean): SiteVisibility {
  if (HIDDEN_STATUSES.includes(status)) return 'hiddenStatus'

  return publishedOnSite ? 'visible' : 'notPublished'
}

function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(DIACRITICS, '')
    .toLowerCase()
    .replace(NON_ALPHANUMERIC, '-')
    .replace(EDGE_DASHES, '')
}

function textOrNull(value?: string): string | null {
  const trimmed = value?.trim()

  return trimmed ? trimmed : null
}

function buildDetail(detail?: PreviewDetail): SiteDetail['detail'] {
  if (!detail) return null

  return {
    subtype: detail.subtype ?? null,
    bareOwnership: detail.bareOwnership ?? false,
    prestige: detail.prestige ?? false,
    newConstruction: detail.newConstruction ?? false,
    availability: detail.availability ?? null,
    availableImmediately: detail.availableImmediately ?? false,
    negotiable: detail.negotiable ?? false,
    priceFrom: detail.priceFrom ?? false,
    boxIncludedInPrice: detail.boxIncludedInPrice ?? false,
    condition: detail.condition ?? null,
    furnished: detail.furnished ?? null,
    exposure: detail.exposure ?? null,
  }
}

function buildAdditionalDetail(
  additional: PreviewAdditionalDetail | undefined,
  hidePrices: boolean
): SiteDetail['additionalDetail'] {
  if (!additional) return null

  return {
    roomsCount: additional.roomsCount ?? null,
    quality: additional.quality ?? null,
    habitability: additional.habitability ?? null,
    windowFrames: additional.windowFrames ?? null,
    ...buildListingDetail(additional, hidePrices),
  }
}

// Coordenada só entra com a localização exata liberada: a área aproximada é calculada pelo
// servidor, então sem a liberação o preview fica sem mapa
function buildLocationDetail(location?: PreviewLocationDetail): SiteDetail['locationDetail'] {
  if (!location) return null

  const exact = location.showExactLocation ?? false

  return {
    floorNumber: location.floorNumber ?? null,
    totalFloors: location.totalFloors ?? null,
    hasElevator: location.hasElevator ?? false,
    builtYear: location.builtYear ?? null,
    // Fora da lista pública
    totalUnitsInBuilding: null,
    usableAreaSqm: location.usableAreaSqm ?? null,
    latitude: exact ? (location.latitude != null ? Number(location.latitude) : null) : null,
    longitude: exact ? (location.longitude != null ? Number(location.longitude) : null) : null,
    radiusMeters: null,
    exactLocation: exact,
  }
}

function buildPrice(input: SitePreviewInput): number | null {
  const sale = toNumberOrNull(input.values.salePrice)
  const rent = toNumberOrNull(input.values.rentPrice)
  const displayPrice = input.values.purpose === 'rent' ? (rent ?? sale) : (sale ?? rent)

  return input.detail?.hiddenOnInternet ? null : displayPrice
}

function buildPhotos(input: SitePreviewInput): NonNullable<SiteDetail['photos']> {
  return input.photos.map((photo) => ({
    url: photo.url,
    // Legenda é texto livre da equipe: não sai no site
    caption: null,
    cover: photo.cover ?? false,
    displayOrder: photo.displayOrder ?? null,
  }))
}

function buildAddress(input: SitePreviewInput): SiteDetail['address'] {
  const { values, neighborhood } = input

  return {
    country: textOrNull(values.country),
    street: textOrNull(values.street),
    // Número, complemento e CAP não saem no site
    number: null,
    complement: null,
    neighborhood: neighborhood?.name ?? null,
    city: values.city ?? '',
    region: textOrNull(values.region),
    postalCode: textOrNull(values.postalCode),
  }
}

// Monta o que o site mostraria para o imóvel, a partir do formulário (mesmo sem salvar)
export function buildSitePreview(input: SitePreviewInput): SiteDetail {
  const { values } = input
  const photos = buildPhotos(input)
  const coverPhoto = photos.find((photo) => photo.cover) ?? photos[0]
  const zoneName = input.neighborhood?.zoneName

  return {
    id: PREVIEW_ID,
    slug: null,
    instagramUrl: textOrNull(values.instagramUrl),
    tiktokUrl: textOrNull(values.tiktokUrl),
    code: values.code,
    title: values.title,
    purpose: values.purpose,
    price: buildPrice(input),
    areaSqm: toNumberOrNull(values.areaSqm),
    bedrooms: toNumberOrNull(values.bedrooms),
    bathrooms: toNumberOrNull(values.bathrooms),
    featured: values.featured,
    coverPhotoUrl: coverPhoto?.url ?? null,
    category: { name: input.category?.name ?? '', slug: input.category?.slug ?? '' },
    description: textOrNull(values.description),
    condoFee: toNumberOrNull(values.condoFee),
    parkingSpots: toNumberOrNull(values.parkingSpots),
    zone: zoneName ? { slug: slugify(zoneName), name: zoneName } : null,
    address: buildAddress(input),
    photos,
    ...buildPreviewExtras(input),
    features: input.features.map((feature) => ({
      category: feature.category,
      featureKey: feature.featureKey,
    })),
    detail: buildDetail(input.detail),
    additionalDetail: buildAdditionalDetail(input.additionalDetail, !!input.detail?.hiddenOnInternet),
    locationDetail: buildLocationDetail(input.locationDetail),
  }
}
