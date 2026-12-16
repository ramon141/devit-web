import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import type { AxiosError } from 'axios'
import {
  getPropertyDetailControllerFindQueryKey,
  usePropertyDetailControllerFind,
  usePropertyDetailControllerCreate,
  usePropertyDetailControllerUpdateById,
} from '@/api/generated/api'
import { usePromisePopup } from '@/app/contexts/PromisePopupContext'
import { usePropertyDraft } from '@/pages/crm/Imoveis/contexts/PropertyDraftContext'
import { getErrorMessageFromRequest, type ApiErrorResponse } from '@/shared/utils/errors/getErrorMessageFromRequest'
import { emptyStringsToNull } from '@/shared/utils/convert/emptyStringsToNull'
import { toNumberOrNull } from '@/shared/utils/convert/toNumberOrNull'
import { toISODateOrNull } from '@/shared/utils/convert/toISODateOrNull'
import type {
  PropertyDetailPartialRating,
  PropertyDetailPartialMediationType,
  PropertyDetailPartialAvailability,
  PropertyDetailPartialCondition,
  PropertyDetailPartialFurnished,
} from '@/api/generated/models'

export type DettagliFormValues = {
  acquisitionDate: string
  rating: string
  mediationType: string
  mediationExpiresAt: string
  mediationRenewable: string
  mediationRenewalMonths: string
  mediationFeeClientPct: string
  mediationFeeOwnerPct: string
  subtype: string
  bareOwnership: boolean
  prestige: boolean
  newConstruction: boolean
  availability: string
  availableImmediately: boolean
  condition: string
  furnished: string
  exposure: string
  internalNote: string
  sharedNote: string
}

const emptyValues: DettagliFormValues = {
  acquisitionDate: '',
  rating: 'standard',
  mediationType: '',
  mediationExpiresAt: '',
  mediationRenewable: 'no',
  mediationRenewalMonths: '',
  mediationFeeClientPct: '',
  mediationFeeOwnerPct: '',
  subtype: '',
  bareOwnership: false,
  prestige: false,
  newConstruction: false,
  availability: '',
  availableImmediately: false,
  condition: '',
  furnished: '',
  exposure: '',
  internalNote: '',
  sharedNote: '',
}

export function usePropertyDetailForm(propertyId: string, onSaved?: () => void) {
  const { t } = useTranslation('imoveis')
  const queryClient = useQueryClient()
  const { promisePopup } = usePromisePopup()
  const { draft, setDraftBlock } = usePropertyDraft()
  const { data: rows, isLoading } = usePropertyDetailControllerFind({
    filter: { where: { propertyId }, limit: 1 },
  }, { query: { enabled: !!propertyId } })
  const existingRow = rows?.[0]
  const existing = propertyId ? existingRow : draft.detail
  const { mutateAsync: create, isPending: creating } = usePropertyDetailControllerCreate()
  const { mutateAsync: update, isPending: updating } = usePropertyDetailControllerUpdateById()

  const form = useForm<DettagliFormValues>({
    defaultValues: emptyValues,
    // recarregar os dados não apaga o que a pessoa digitou e ainda não salvou
    resetOptions: { keepDirtyValues: true },
  })

  useEffect(() => {
    if (!existing) return
    form.reset({
      acquisitionDate: existing.acquisitionDate?.slice(0, 10) ?? '',
      rating: existing.rating ?? 'standard',
      mediationType: existing.mediationType ?? '',
      mediationExpiresAt: existing.mediationExpiresAt?.slice(0, 10) ?? '',
      mediationRenewable: existing.mediationRenewable ? 'yes' : 'no',
      mediationRenewalMonths: existing.mediationRenewalMonths != null ? String(existing.mediationRenewalMonths) : '',
      mediationFeeClientPct: existing.mediationFeeClientPct != null ? String(existing.mediationFeeClientPct) : '',
      mediationFeeOwnerPct: existing.mediationFeeOwnerPct != null ? String(existing.mediationFeeOwnerPct) : '',
      subtype: existing.subtype ?? '',
      bareOwnership: existing.bareOwnership ?? false,
      prestige: existing.prestige ?? false,
      newConstruction: existing.newConstruction ?? false,
      availability: existing.availability ?? '',
      availableImmediately: existing.availableImmediately ?? false,
      condition: existing.condition ?? '',
      furnished: existing.furnished ?? '',
      exposure: existing.exposure ?? '',
      internalNote: existing.internalNote ?? '',
      sharedNote: existing.sharedNote ?? '',
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [existing])

  function validatePercent(field: 'mediationFeeClientPct' | 'mediationFeeOwnerPct', value: string) {
    if (!value) return true
    const parsed = Number(value)
    if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 100) return true

    form.setError(field, { message: t('options.validation.percentRange') })
    return false
  }

  function onSubmit(values: DettagliFormValues) {
    const clientPctValid = validatePercent('mediationFeeClientPct', values.mediationFeeClientPct)
    const ownerPctValid = validatePercent('mediationFeeOwnerPct', values.mediationFeeOwnerPct)
    if (!clientPctValid || !ownerPctValid) return

    const cleaned = emptyStringsToNull(values)
    const data = {
      ...cleaned,
      rating: cleaned.rating as PropertyDetailPartialRating,
      mediationType: cleaned.mediationType as PropertyDetailPartialMediationType,
      availability: cleaned.availability as PropertyDetailPartialAvailability,
      condition: cleaned.condition as PropertyDetailPartialCondition,
      furnished: cleaned.furnished as PropertyDetailPartialFurnished,
      acquisitionDate: toISODateOrNull(values.acquisitionDate),
      mediationExpiresAt: toISODateOrNull(values.mediationExpiresAt),
      mediationRenewable: values.mediationRenewable === 'yes',
      mediationRenewalMonths:
        values.mediationRenewable === 'yes' ? toNumberOrNull(values.mediationRenewalMonths) : null,
      mediationFeeClientPct: toNumberOrNull(values.mediationFeeClientPct),
      mediationFeeOwnerPct: toNumberOrNull(values.mediationFeeOwnerPct)
    }

    // Sem imóvel ainda: guarda no rascunho para ir junto no POST /properties
    const promise = !propertyId
      ? Promise.resolve(setDraftBlock('detail', { ...draft.detail, ...data }))
      : existingRow?.id
        ? update({ id: existingRow.id, data: { ...data, propertyId } })
        : create({ data: { ...data, propertyId } }).then((created) => {
          queryClient.invalidateQueries({ queryKey: getPropertyDetailControllerFindQueryKey() })
          return created
        })

    promise.then(() => onSaved?.(), () => undefined)

    promisePopup(promise, {
      pending: t('toasts.detailForm.pending'),
      success: t('toasts.detailForm.success'),
      error: (error: AxiosError<ApiErrorResponse>) =>
        getErrorMessageFromRequest(error, t('toasts.detailForm.error')),
    })
  }

  return { form, isLoading, isSubmitting: creating || updating, onSubmit: form.handleSubmit(onSubmit) }
}
