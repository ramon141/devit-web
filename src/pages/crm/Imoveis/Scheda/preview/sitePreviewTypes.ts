import type { PropertyFormValues } from '@/pages/crm/Imoveis/schemas/propertySchema'

// Só os campos do formulário que a API pública usa; o resto (proprietário, notas,
// descrição interna, telefones...) nem entra no preview
export type PreviewFormValues = Pick<
  PropertyFormValues,
  | 'code'
  | 'title'
  | 'purpose'
  | 'status'
  | 'publishedOnSite'
  | 'featured'
  | 'salePrice'
  | 'rentPrice'
  | 'condoFee'
  | 'bedrooms'
  | 'bathrooms'
  | 'parkingSpots'
  | 'areaSqm'
  | 'description'
  | 'instagramUrl'
  | 'tiktokUrl'
  | 'country'
  | 'city'
  | 'region'
  | 'street'
  | 'neighborhoodId'
>

export type PreviewDetail = {
  subtype?: string | null
  bareOwnership?: boolean | null
  prestige?: boolean | null
  newConstruction?: boolean | null
  availability?: string | null
  availableImmediately?: boolean | null
  negotiable?: boolean | null
  priceFrom?: boolean | null
  boxIncludedInPrice?: boolean | null
  hiddenOnInternet?: boolean | null
  condition?: string | null
  furnished?: string | null
  exposure?: string | null
}

export type PreviewAdditionalDetail = {
  roomsCount?: number | null
  quality?: string | null
  habitability?: string | null
  windowFrames?: string | null
}

export type PreviewLocationDetail = {
  floorNumber?: number | null
  totalFloors?: number | null
  hasElevator?: boolean | null
  builtYear?: number | null
  usableAreaSqm?: number | null
}

export type PreviewPhoto = {
  url: string
  cover?: boolean | null
  displayOrder?: number | null
}

export type PreviewFeature = { category: string; featureKey: string }

export type SitePreviewInput = {
  values: PreviewFormValues
  category?: { name: string; slug: string }
  neighborhood?: { name: string; zoneName?: string }
  detail?: PreviewDetail
  additionalDetail?: PreviewAdditionalDetail
  locationDetail?: PreviewLocationDetail
  features: PreviewFeature[]
  photos: PreviewPhoto[]
}
