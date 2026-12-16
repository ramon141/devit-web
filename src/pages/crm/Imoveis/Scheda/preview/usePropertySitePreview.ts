import type { UseFormReturn } from 'react-hook-form'
import {
  useNeighborhoodControllerFind,
  usePropertyAdditionalDetailControllerFind,
  usePropertyCategoryControllerFind,
  usePropertyCommercialDetailControllerFind,
  usePropertyDocumentControllerFind,
  usePropertyHeatingDetailControllerFind,
  usePropertyIndustrialDetailControllerFind,
  usePropertyLandDetailControllerFind,
  usePropertyRoomControllerFind,
  usePropertyDetailControllerFind,
  usePropertyFeatureControllerFind,
  usePropertyLocationDetailControllerFind,
  usePropertyPhotoControllerFind,
} from '@/api/generated/api'
import { STABLE_DATA } from '@/shared/constants/ui/queryOptions'
import { usePropertyDraft } from '@/pages/crm/Imoveis/contexts/PropertyDraftContext'
import type { PropertyFormValues } from '@/pages/crm/Imoveis/schemas/propertySchema'
import { buildSitePreview, getSiteVisibility } from '@/pages/crm/Imoveis/Scheda/preview/buildSitePreview'
import type { PreviewPhoto } from '@/pages/crm/Imoveis/Scheda/preview/sitePreviewTypes'

// Imóvel já salvo: etapas avançadas vêm da API; imóvel novo: do rascunho (ainda sem salvar).
// O formulário principal vale sempre, inclusive o que ainda não foi salvo.
export function usePropertySitePreview(form: UseFormReturn<PropertyFormValues>, propertyId?: string) {
  const { draft } = usePropertyDraft()
  const values = form.getValues()
  const enabled = { query: { enabled: !!propertyId } }
  const where = { propertyId }

  const { data: categories } = usePropertyCategoryControllerFind(
    { filter: { order: ['name ASC'] } },
    STABLE_DATA
  )

  const { data: neighborhoods } = useNeighborhoodControllerFind(
    { filter: { include: [{ relation: 'zone' }] } },
    STABLE_DATA
  )

  const { data: details } = usePropertyDetailControllerFind({ filter: { where } }, enabled)
  const { data: additionals } = usePropertyAdditionalDetailControllerFind({ filter: { where } }, enabled)
  const { data: locations } = usePropertyLocationDetailControllerFind({ filter: { where } }, enabled)
  const { data: features } = usePropertyFeatureControllerFind({ filter: { where } }, enabled)

  const { data: photos } = usePropertyPhotoControllerFind(
    { filter: { where, include: [{ relation: 'attachment' }] } },
    enabled
  )

  const { data: heatings } = usePropertyHeatingDetailControllerFind({ filter: { where } }, enabled)
  const { data: commercials } = usePropertyCommercialDetailControllerFind({ filter: { where } }, enabled)
  const { data: industrials } = usePropertyIndustrialDetailControllerFind({ filter: { where } }, enabled)
  const { data: lands } = usePropertyLandDetailControllerFind({ filter: { where } }, enabled)
  const { data: rooms } = usePropertyRoomControllerFind({ filter: { where } }, enabled)

  const { data: documents } = usePropertyDocumentControllerFind(
    { filter: { where, include: [{ relation: 'attachment' }] } },
    enabled
  )

  const publicDocuments = (documents ?? [])
    .filter((document) => document.publicOnSite)
    .map((document) => ({ label: document.label, url: document.attachment?.url ?? '' }))

  const category = categories?.find((item) => item.id === values.categoryId)
  const neighborhood = neighborhoods?.find((item) => item.id === values.neighborhoodId)

  const savedPhotos: PreviewPhoto[] = (photos ?? []).map((photo) => ({
    url: photo.attachment?.url ?? '',
    cover: photo.cover,
    displayOrder: photo.displayOrder,
  }))

  const draftPhotos: PreviewPhoto[] = draft.photos.map((photo, index) => ({
    url: `data:${photo.mimeType};base64,${photo.bodyBase64}`,
    cover: photo.cover,
    displayOrder: photo.displayOrder ?? index,
  }))

  const property = buildSitePreview({
    values,
    category: category && { name: category.name, slug: category.slug },
    neighborhood: neighborhood && { name: neighborhood.name, zoneName: neighborhood.zone?.name },
    detail: propertyId ? details?.[0] : draft.detail,
    additionalDetail: propertyId ? additionals?.[0] : draft.additionalDetail,
    locationDetail: propertyId ? locations?.[0] : draft.locationDetail,
    technical: {
      heating: propertyId ? heatings?.[0] : draft.heatingDetail,
      commercial: propertyId ? commercials?.[0] : draft.commercialDetail,
      industrial: propertyId ? industrials?.[0] : draft.industrialDetail,
      land: propertyId ? lands?.[0] : draft.landDetail,
    },
    rooms: propertyId ? (rooms ?? []) : draft.rooms,
    documents: publicDocuments.filter((document) => document.url),
    features: propertyId ? (features ?? []) : draft.features,
    photos: (propertyId ? savedPhotos : draftPhotos).filter((photo) => photo.url),
  })

  return { property, visibility: getSiteVisibility(values.status, values.publishedOnSite) }
}
