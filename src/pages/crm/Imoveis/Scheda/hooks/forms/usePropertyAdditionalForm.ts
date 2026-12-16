import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import type { AxiosError } from 'axios'
import {
  getPropertyAdditionalDetailControllerFindQueryKey,
  usePropertyAdditionalDetailControllerFind,
  usePropertyAdditionalDetailControllerCreate,
  usePropertyAdditionalDetailControllerUpdateById,
} from '@/api/generated/api'
import { usePromisePopup } from '@/app/contexts/PromisePopupContext'
import { usePropertyDraft } from '@/pages/crm/Imoveis/contexts/PropertyDraftContext'
import { getErrorMessageFromRequest, type ApiErrorResponse } from '@/shared/utils/errors/getErrorMessageFromRequest'
import { emptyStringsToNull } from '@/shared/utils/convert/emptyStringsToNull'
import { toNumberOrNull } from '@/shared/utils/convert/toNumberOrNull'

import type {
  PropertyAdditionalDetailPartialBuildingClass,
  PropertyAdditionalDetailPartialEnergyClass,
  PropertyAdditionalDetailPartialKitchenType,
} from '@/api/generated/models'

export type AdditionalFormValues = {
  roomsCount: string
  quality: string
  habitability: string
  windowFrames: string
  energyClass: string
  kitchenType: string
  buildingClass: string
  boxCapacity: string
  boxDoorWidthM: string
  separateBoxAreaSqm: string
  separateBoxPrice: string
  hasIncome: boolean
  equipmentIncluded: boolean
}

const emptyValues: AdditionalFormValues = {
  roomsCount: '',
  quality: '',
  habitability: '',
  windowFrames: '',
  energyClass: '',
  kitchenType: '',
  buildingClass: '',
  boxCapacity: '',
  boxDoorWidthM: '',
  separateBoxAreaSqm: '',
  separateBoxPrice: '',
  hasIncome: false,
  equipmentIncluded: false,
}

const toText = (value?: number | null) => (value != null ? String(value) : '')

export function usePropertyAdditionalForm(propertyId: string) {
  const { t } = useTranslation('imoveis')
  const queryClient = useQueryClient()
  const { promisePopup } = usePromisePopup()
  const { draft, setDraftBlock } = usePropertyDraft()
  const { data: rows, isLoading } = usePropertyAdditionalDetailControllerFind({
    filter: { where: { propertyId }, limit: 1 },
  }, { query: { enabled: !!propertyId } })
  const existingRow = rows?.[0]
  const existing = propertyId ? existingRow : draft.additionalDetail
  const { mutateAsync: create, isPending: creating } = usePropertyAdditionalDetailControllerCreate()
  const { mutateAsync: update, isPending: updating } = usePropertyAdditionalDetailControllerUpdateById()

  const form = useForm<AdditionalFormValues>({
    defaultValues: emptyValues,
    // recarregar os dados não apaga o que a pessoa digitou e ainda não salvou
    resetOptions: { keepDirtyValues: true },
  })

  useEffect(() => {
    if (!existing) return
    form.reset({
      roomsCount: existing.roomsCount != null ? String(existing.roomsCount) : '',
      quality: existing.quality ?? '',
      habitability: existing.habitability ?? '',
      windowFrames: existing.windowFrames ?? '',
      energyClass: existing.energyClass ?? '',
      kitchenType: existing.kitchenType ?? '',
      buildingClass: existing.buildingClass ?? '',
      boxCapacity: existing.boxCapacity ?? '',
      boxDoorWidthM: toText(existing.boxDoorWidthM),
      separateBoxAreaSqm: toText(existing.separateBoxAreaSqm),
      separateBoxPrice: toText(existing.separateBoxPrice),
      hasIncome: existing.hasIncome ?? false,
      equipmentIncluded: existing.equipmentIncluded ?? false,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [existing])

  function onSubmit(values: AdditionalFormValues) {
    const cleaned = emptyStringsToNull(values)
    const data = {
      ...cleaned,
      energyClass: cleaned.energyClass as PropertyAdditionalDetailPartialEnergyClass,
      kitchenType: cleaned.kitchenType as PropertyAdditionalDetailPartialKitchenType,
      buildingClass: cleaned.buildingClass as PropertyAdditionalDetailPartialBuildingClass,
      roomsCount: toNumberOrNull(values.roomsCount),
      boxDoorWidthM: toNumberOrNull(values.boxDoorWidthM),
      separateBoxAreaSqm: toNumberOrNull(values.separateBoxAreaSqm),
      separateBoxPrice: toNumberOrNull(values.separateBoxPrice),
    }

    // Sem imóvel ainda: guarda no rascunho para ir junto no POST /properties
    const promise = !propertyId
      ? Promise.resolve(setDraftBlock('additionalDetail', { ...draft.additionalDetail, ...data }))
      : existingRow?.id
        ? update({ id: existingRow.id, data: { ...data, propertyId } })
        : create({ data: { ...data, propertyId } }).then((created) => {
          queryClient.invalidateQueries({ queryKey: getPropertyAdditionalDetailControllerFindQueryKey() })
          return created
        })

    // Seção salva junto com a etapa: o toast de sucesso vem do formulário principal
    promisePopup(promise, {
      pending: '',
      success: '',
      error: (error: AxiosError<ApiErrorResponse>) =>
        getErrorMessageFromRequest(error, t('toasts.additionalForm.error')),
    })
  }

  return { form, isLoading, isSubmitting: creating || updating, onSubmit: form.handleSubmit(onSubmit) }
}
