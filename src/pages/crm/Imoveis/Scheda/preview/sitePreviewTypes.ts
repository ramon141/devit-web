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
  | 'postalCode'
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
  mediationType?: string | null
  condition?: string | null
  furnished?: string | null
  exposure?: string | null
}

export type PreviewAdditionalDetail = {
  roomsCount?: number | null
  quality?: string | null
  habitability?: string | null
  windowFrames?: string | null
  energyClass?: string | null
  kitchenType?: string | null
  buildingClass?: string | null
  hasIncome?: boolean | null
  equipmentIncluded?: boolean | null
  separateBoxAreaSqm?: number | string | null
  separateBoxPrice?: number | string | null
  boxCapacity?: string | null
  boxDoorWidthM?: number | string | null
}

export type PreviewLocationDetail = {
  latitude?: number | string | null
  longitude?: number | string | null
  showExactLocation?: boolean | null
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

export type PreviewTechnical = {
  heating?: { heatingType?: string | null; fuel?: string | null }
  commercial?: {
    scope?: string | null
    monthlyRent?: number | string | null
    coveredAreaSqm?: number | string | null
    uncoveredAreaSqm?: number | string | null
  }
  industrial?: { heightM?: number | string | null }
  land?: { agriculturalAreaSqm?: number | string | null }
}

export type PreviewRoom = { roomType: string; quantity?: number | null; areaSqm?: number | string | null }

export type PreviewDocument = { label?: string | null; url: string }

export type SitePreviewInput = {
  technical?: PreviewTechnical
  rooms?: PreviewRoom[]
  documents?: PreviewDocument[]
  values: PreviewFormValues
  category?: { name: string; slug: string }
  neighborhood?: { name: string; zoneName?: string }
  detail?: PreviewDetail
  additionalDetail?: PreviewAdditionalDetail
  locationDetail?: PreviewLocationDetail
  features: PreviewFeature[]
  photos: PreviewPhoto[]
}
