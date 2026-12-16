import type { SiteDetail } from '@/shared/lib/site/types'
import type { PreviewAdditionalDetail, SitePreviewInput } from '@/pages/crm/Imoveis/Scheda/preview/sitePreviewTypes'

const EXCLUSIVE_MEDIATION = 'exclusive'

const toNumber = (value?: number | string | null) => (value == null || value === '' ? null : Number(value))

export function buildListingDetail(additional: PreviewAdditionalDetail, hidePrices: boolean) {
  return {
    energyClass: additional.energyClass ?? null,
    kitchenType: additional.kitchenType ?? null,
    buildingClass: additional.buildingClass ?? null,
    hasIncome: additional.hasIncome ?? false,
    equipmentIncluded: additional.equipmentIncluded ?? false,
    separateBoxAreaSqm: toNumber(additional.separateBoxAreaSqm),
    separateBoxPrice: hidePrices ? null : toNumber(additional.separateBoxPrice),
    boxCapacity: additional.boxCapacity ?? null,
    boxDoorWidthM: toNumber(additional.boxDoorWidthM),
  }
}

function buildTechnical(input: SitePreviewInput): SiteDetail['technical'] {
  const { heating, commercial, industrial, land } = input.technical ?? {}

  return {
    heatingType: heating?.heatingType ?? null,
    heatingFuel: heating?.fuel ?? null,
    ceilingHeightM: toNumber(industrial?.heightM),
    commercialScope: commercial?.scope ?? null,
    monthlyRent: input.detail?.hiddenOnInternet ? null : toNumber(commercial?.monthlyRent),
    coveredAreaSqm: toNumber(commercial?.coveredAreaSqm),
    uncoveredAreaSqm: toNumber(commercial?.uncoveredAreaSqm),
    agriculturalAreaSqm: toNumber(land?.agriculturalAreaSqm),
  }
}

export function buildPreviewExtras(input: SitePreviewInput) {
  return {
    exclusive: input.detail?.mediationType === EXCLUSIVE_MEDIATION,
    technical: buildTechnical(input),
    rooms: (input.rooms ?? []).map((room) => ({
      roomType: room.roomType,
      quantity: room.quantity ?? null,
      areaSqm: toNumber(room.areaSqm),
    })),
    // o site só recebe o que foi marcado como público
    documents: (input.documents ?? []).map((document) => ({
      label: document.label ?? null,
      url: document.url,
      displayOrder: null,
    })),
  }
}
