import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import type { AxiosError } from 'axios'
import {
  getPropertyLandDetailControllerFindQueryKey,
  usePropertyLandDetailControllerFind,
  usePropertyLandDetailControllerCreate,
  usePropertyLandDetailControllerUpdateById,
} from '@/api/generated/api'
import { usePromisePopup } from '@/app/contexts/PromisePopupContext'
import { usePropertyDraft } from '@/pages/crm/Imoveis/contexts/PropertyDraftContext'
import { getErrorMessageFromRequest, type ApiErrorResponse } from '@/shared/utils/errors/getErrorMessageFromRequest'
import { emptyStringsToNull } from '@/shared/utils/convert/emptyStringsToNull'
import { toNumberOrNull } from '@/shared/utils/convert/toNumberOrNull'
import type { PropertyLandDetailPartialTerrainType } from '@/api/generated/models'

export type LandFormValues = {
  terrainType: string
  buildabilityIndex: string
  buildableAreaSqm: string
  agriculturalAreaSqm: string
  hasExistingConstruction: boolean
  projectApproved: boolean
  possibleConstruction: string
  rightOfWay: string
  preemptionRights: string
  plantations: string
}

const emptyValues: LandFormValues = {
  terrainType: '',
  buildabilityIndex: '',
  buildableAreaSqm: '',
  agriculturalAreaSqm: '',
  hasExistingConstruction: false,
  projectApproved: false,
  possibleConstruction: '',
  rightOfWay: '',
  preemptionRights: '',
  plantations: '',
}

export function usePropertyLandForm(propertyId: string, onSaved?: () => void) {
  const { t } = useTranslation('imoveis')
  const queryClient = useQueryClient()
  const { promisePopup } = usePromisePopup()
  const { draft, setDraftBlock } = usePropertyDraft()
  const { data: rows, isLoading } = usePropertyLandDetailControllerFind({
    filter: { where: { propertyId }, limit: 1 },
  }, { query: { enabled: !!propertyId } })
  const existingRow = rows?.[0]
  const existing = propertyId ? existingRow : draft.landDetail
  const { mutateAsync: create, isPending: creating } = usePropertyLandDetailControllerCreate()
  const { mutateAsync: update, isPending: updating } = usePropertyLandDetailControllerUpdateById()

  const form = useForm<LandFormValues>({
    defaultValues: emptyValues,
    // recarregar os dados não apaga o que a pessoa digitou e ainda não salvou
    resetOptions: { keepDirtyValues: true },
  })

  useEffect(() => {
    if (!existing) return
    form.reset({
      terrainType: existing.terrainType ?? '',
      buildabilityIndex: existing.buildabilityIndex != null ? String(existing.buildabilityIndex) : '',
      buildableAreaSqm: existing.buildableAreaSqm != null ? String(existing.buildableAreaSqm) : '',
      agriculturalAreaSqm: existing.agriculturalAreaSqm != null ? String(existing.agriculturalAreaSqm) : '',
      hasExistingConstruction: existing.hasExistingConstruction ?? false,
      projectApproved: existing.projectApproved ?? false,
      possibleConstruction: existing.possibleConstruction ?? '',
      rightOfWay: existing.rightOfWay ?? '',
      preemptionRights: existing.preemptionRights ?? '',
      plantations: existing.plantations ?? '',
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [existing])

  function onSubmit(values: LandFormValues) {
    const cleaned = emptyStringsToNull(values)
    const data = {
      ...cleaned,
      terrainType: cleaned.terrainType as PropertyLandDetailPartialTerrainType,
      buildabilityIndex: toNumberOrNull(values.buildabilityIndex),
      buildableAreaSqm: toNumberOrNull(values.buildableAreaSqm),
      agriculturalAreaSqm: toNumberOrNull(values.agriculturalAreaSqm),
      hasExistingConstruction: values.hasExistingConstruction,
      projectApproved: values.projectApproved
    }

    // Sem imóvel ainda: guarda no rascunho para ir junto no POST /properties
    const promise = !propertyId
      ? Promise.resolve(setDraftBlock('landDetail', { ...draft.landDetail, ...data }))
      : existingRow?.id
        ? update({ id: existingRow.id, data: { ...data, propertyId } })
        : create({ data: { ...data, propertyId } }).then((created) => {
          queryClient.invalidateQueries({ queryKey: getPropertyLandDetailControllerFindQueryKey() })
          return created
        })

    promise.then(() => onSaved?.(), () => undefined)

    promisePopup(promise, {
      pending: t('toasts.landForm.pending'),
      success: t('toasts.landForm.success'),
      error: (error: AxiosError<ApiErrorResponse>) =>
        getErrorMessageFromRequest(error, t('toasts.landForm.error')),
    })
  }

  return { form, isLoading, isSubmitting: creating || updating, onSubmit: form.handleSubmit(onSubmit) }
}
