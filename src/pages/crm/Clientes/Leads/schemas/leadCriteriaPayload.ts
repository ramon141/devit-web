import { toNumberOrNull } from '@/shared/utils/convert/toNumberOrNull'
import type { LeadFormValues } from '@/pages/crm/Clientes/Leads/schemas/leadSchema'

// Converte os campos de faixa (string no form) para número ou null e as características para true/null
export function buildLeadCriteriaPayload(values: LeadFormValues) {
  return {
    minBudget: toNumberOrNull(values.minBudget),
    minAreaSqm: toNumberOrNull(values.minAreaSqm),
    maxAreaSqm: toNumberOrNull(values.maxAreaSqm),
    minRooms: toNumberOrNull(values.minRooms),
    maxRooms: toNumberOrNull(values.maxRooms),
    minBedrooms: toNumberOrNull(values.minBedrooms),
    maxBedrooms: toNumberOrNull(values.maxBedrooms),
    minBathrooms: toNumberOrNull(values.minBathrooms),
    maxBathrooms: toNumberOrNull(values.maxBathrooms),
    minFloor: toNumberOrNull(values.minFloor),
    maxFloor: toNumberOrNull(values.maxFloor),
    // desmarcado = indiferente (não entra no cruzamento)
    wantsElevator: values.wantsElevator || null,
    wantsParking: values.wantsParking || null,
    wantsTerrace: values.wantsTerrace || null,
    wantsBalcony: values.wantsBalcony || null,
    wantsGarden: values.wantsGarden || null,
    wantsCondominium: values.wantsCondominium || null,
    wantsLowFloor: values.wantsLowFloor || null,
    wantsMidFloor: values.wantsMidFloor || null,
    wantsHighFloor: values.wantsHighFloor || null,
    wantsTopFloor: values.wantsTopFloor || null,
    wantsBarrierFree: values.wantsBarrierFree || null,
  }
}
