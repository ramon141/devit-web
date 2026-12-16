import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import type { AxiosError } from 'axios'
import {
  getPropertyCommercialDetailControllerFindQueryKey,
  usePropertyCommercialDetailControllerFind,
  usePropertyCommercialDetailControllerCreate,
  usePropertyCommercialDetailControllerUpdateById,
} from '@/api/generated/api'
import { usePromisePopup } from '@/app/contexts/PromisePopupContext'
import { usePropertyDraft } from '@/pages/crm/Imoveis/contexts/PropertyDraftContext'
import { getErrorMessageFromRequest, type ApiErrorResponse } from '@/shared/utils/errors/getErrorMessageFromRequest'
import type { PropertyCommercialDetailPartialScope } from '@/api/generated/models'
import { emptyStringsToNull } from '@/shared/utils/convert/emptyStringsToNull'
import { toNumberOrNull } from '@/shared/utils/convert/toNumberOrNull'

export type CommercialFormValues = {
  scope: string
  mainActivity: string
  alternativeActivities: string
  activityValue: string
  averageRevenueFrom: string
  averageRevenueTo: string
  monthlyRent: string
  manageable: boolean
  weeklyRestDay: string
  showcaseCount: string
  showcaseExposure: string
  coveredAreaSqm: string
  uncoveredAreaSqm: string
  coverableAreaSqm: string
  roomSeparation: string
  context: string
}

const emptyValues: CommercialFormValues = {
  scope: '',
  mainActivity: '',
  alternativeActivities: '',
  activityValue: '',
  averageRevenueFrom: '',
  averageRevenueTo: '',
  monthlyRent: '',
  manageable: false,
  weeklyRestDay: '',
  showcaseCount: '',
  showcaseExposure: '',
  coveredAreaSqm: '',
  uncoveredAreaSqm: '',
  coverableAreaSqm: '',
  roomSeparation: '',
  context: '',
}

export function usePropertyCommercialForm(propertyId: string, onSaved?: () => void) {
  const { t } = useTranslation('imoveis')
  const queryClient = useQueryClient()
  const { promisePopup } = usePromisePopup()
  const { draft, setDraftBlock } = usePropertyDraft()
  const { data: rows, isLoading } = usePropertyCommercialDetailControllerFind({
    filter: { where: { propertyId }, limit: 1 },
  }, { query: { enabled: !!propertyId } })
  const existingRow = rows?.[0]
  const existing = propertyId ? existingRow : draft.commercialDetail
  const { mutateAsync: create, isPending: creating } = usePropertyCommercialDetailControllerCreate()
  const { mutateAsync: update, isPending: updating } = usePropertyCommercialDetailControllerUpdateById()

  const form = useForm<CommercialFormValues>({
    defaultValues: emptyValues,
    // recarregar os dados não apaga o que a pessoa digitou e ainda não salvou
    resetOptions: { keepDirtyValues: true },
  })

  useEffect(() => {
    if (!existing) return
    form.reset({
      scope: existing.scope ?? '',
      mainActivity: existing.mainActivity ?? '',
      alternativeActivities: existing.alternativeActivities ?? '',
      activityValue: existing.activityValue != null ? String(existing.activityValue) : '',
      averageRevenueFrom: existing.averageRevenueFrom != null ? String(existing.averageRevenueFrom) : '',
      averageRevenueTo: existing.averageRevenueTo != null ? String(existing.averageRevenueTo) : '',
      monthlyRent: existing.monthlyRent != null ? String(existing.monthlyRent) : '',
      manageable: existing.manageable ?? false,
      weeklyRestDay: existing.weeklyRestDay ?? '',
      showcaseCount: existing.showcaseCount != null ? String(existing.showcaseCount) : '',
      showcaseExposure: existing.showcaseExposure ?? '',
      coveredAreaSqm: existing.coveredAreaSqm != null ? String(existing.coveredAreaSqm) : '',
      uncoveredAreaSqm: existing.uncoveredAreaSqm != null ? String(existing.uncoveredAreaSqm) : '',
      coverableAreaSqm: existing.coverableAreaSqm != null ? String(existing.coverableAreaSqm) : '',
      roomSeparation: existing.roomSeparation ?? '',
      context: existing.context ?? '',
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [existing])

  function onSubmit(values: CommercialFormValues) {
    const from = Number(values.averageRevenueFrom)
    const to = Number(values.averageRevenueTo)
    if (values.averageRevenueFrom && values.averageRevenueTo && from > to) {
      form.setError('averageRevenueTo', { message: t('options.validation.minMaxRange') })
      return
    }

    const cleaned = emptyStringsToNull(values)
    const data = {
      ...cleaned,
      // scope é enum: a API rejeita null, então campo vazio precisa ser omitido (undefined)
      scope: values.scope ? (values.scope as PropertyCommercialDetailPartialScope) : undefined,
      activityValue: toNumberOrNull(values.activityValue),
      averageRevenueFrom: toNumberOrNull(values.averageRevenueFrom),
      averageRevenueTo: toNumberOrNull(values.averageRevenueTo),
      monthlyRent: toNumberOrNull(values.monthlyRent),
      showcaseCount: toNumberOrNull(values.showcaseCount),
      coveredAreaSqm: toNumberOrNull(values.coveredAreaSqm),
      uncoveredAreaSqm: toNumberOrNull(values.uncoveredAreaSqm),
      coverableAreaSqm: toNumberOrNull(values.coverableAreaSqm),
      manageable: values.manageable
    }

    // Sem imóvel ainda: guarda no rascunho para ir junto no POST /properties
    const promise = !propertyId
      ? Promise.resolve(setDraftBlock('commercialDetail', { ...draft.commercialDetail, ...data }))
      : existingRow?.id
        ? update({ id: existingRow.id, data: { ...data, propertyId } })
        : create({ data: { ...data, propertyId } }).then((created) => {
          queryClient.invalidateQueries({ queryKey: getPropertyCommercialDetailControllerFindQueryKey() })
          return created
        })

    promise.then(() => onSaved?.(), () => undefined)

    promisePopup(promise, {
      pending: t('toasts.commercialForm.pending'),
      success: t('toasts.commercialForm.success'),
      error: (error: AxiosError<ApiErrorResponse>) =>
        getErrorMessageFromRequest(error, t('toasts.commercialForm.error')),
    })
  }

  return { form, isLoading, isSubmitting: creating || updating, onSubmit: form.handleSubmit(onSubmit) }
}
