import { formatNumber, formatPrice, type SiteDict } from '@/shared/lib/site/dict'
import { toNumber } from '@/shared/lib/site/property'
import type { Locale, SiteDetail } from '@/shared/lib/site/types'
import type { Spec } from '@/pages/Site/views/PropertyDetail/utils/buildSpecs'

type Labels = Record<string, string>
type Value = string | number | null | undefined

const METERS = 'm'

const pick = (map: Labels, key: Value) => (key ? map[key] : undefined)

// Só entram os itens preenchidos
function toSpecs(entries: [string, Value][]): Spec[] {
  return entries.flatMap(([label, value]) => (value ? [{ label, value: String(value) }] : []))
}

function measure(value: Value, unit: string, locale: Locale) {
  return toNumber(value) ? `${formatNumber(value, locale)} ${unit}` : undefined
}

function identitySpecs(property: SiteDetail, locale: Locale, dict: SiteDict): Spec[] {
  const { labels, scope } = dict.listing
  const additional = property.additionalDetail
  const technical = property.technical
  const area = (value: Value) => measure(value, dict.common.mq, locale)

  return toSpecs([
    [labels.category, property.category?.name],
    [labels.subtype, property.detail?.subtype],
    [labels.postalCode, property.address?.postalCode],
    [dict.property.usableArea, area(property.locationDetail?.usableAreaSqm)],
    [labels.coveredArea, area(technical?.coveredAreaSqm)],
    [labels.uncoveredArea, area(technical?.uncoveredAreaSqm)],
    [labels.agriculturalArea, area(technical?.agriculturalAreaSqm)],
    [labels.roomsCount, additional?.roomsCount],
    [labels.exposure, property.detail?.exposure],
    [labels.buildingClass, pick(dict.listing.building, additional?.buildingClass)],
    [labels.commercialScope, pick(scope, technical?.commercialScope)],
    [labels.income, additional?.hasIncome ? dict.property.yes : undefined],
    [labels.equipment, additional?.equipmentIncluded ? labels.included : undefined],
    [labels.monthlyRent, toNumber(technical?.monthlyRent) ? formatPrice(technical?.monthlyRent, locale, dict) : undefined],
  ])
}

function systemSpecs(property: SiteDetail, locale: Locale, dict: SiteDict): Spec[] {
  const { labels } = dict.listing
  const additional = property.additionalDetail
  const technical = property.technical

  return toSpecs([
    [dict.property.energyClass, additional?.energyClass],
    [labels.heating, pick(dict.listing.heating, technical?.heatingType)],
    [labels.fuel, technical?.heatingFuel],
    [labels.kitchenType, pick(dict.listing.kitchen, additional?.kitchenType)],
    [labels.ceilingHeight, measure(technical?.ceilingHeightM, METERS, locale)],
    [labels.separateBoxArea, measure(additional?.separateBoxAreaSqm, dict.common.mq, locale)],
    [labels.separateBoxPrice, toNumber(additional?.separateBoxPrice) ? formatPrice(additional?.separateBoxPrice, locale, dict) : undefined],
    [labels.boxCapacity, additional?.boxCapacity],
    [labels.boxDoorWidth, measure(additional?.boxDoorWidthM, METERS, locale)],
  ])
}

// Varanda, terraço, adega...: um item por ambiente cadastrado, com a metragem quando houver
function roomSpecs(property: SiteDetail, locale: Locale, dict: SiteDict): Spec[] {
  const names: Labels = dict.listing.rooms

  return (property.rooms ?? []).map((room) => ({
    label: names[room.roomType ?? ''] ?? room.roomType ?? '',
    value: measure(room.areaSqm, dict.common.mq, locale) ?? String(room.quantity ?? dict.property.yes),
  }))
}

export function buildListingSpecs(property: SiteDetail, locale: Locale, dict: SiteDict): Spec[] {
  return [
    ...identitySpecs(property, locale, dict),
    ...systemSpecs(property, locale, dict),
    ...roomSpecs(property, locale, dict),
  ]
}
