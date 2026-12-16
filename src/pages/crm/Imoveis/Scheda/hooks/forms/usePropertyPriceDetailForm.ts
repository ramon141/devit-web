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
import { toNumberOrNull } from '@/shared/utils/convert/toNumberOrNull'

export type PriceDetailFormValues = {
  estimatedValue: string
  negotiable: boolean
  priceFrom: boolean
  hiddenOnPrint: boolean
  hiddenOnInternet: boolean
  boxIncludedInPrice: boolean
  auction: boolean
}

const emptyValues: PriceDetailFormValues = {
  estimatedValue: '',
  negotiable: false,
  priceFrom: false,
  hiddenOnPrint: false,
  hiddenOnInternet: false,
  boxIncludedInPrice: false,
  auction: false,
}

export function usePropertyPriceDetailForm(propertyId: string) {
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

  const form = useForm<PriceDetailFormValues>({
    defaultValues: emptyValues,
    // recarregar os dados não apaga o que a pessoa digitou e ainda não salvou
    resetOptions: { keepDirtyValues: true },
  })

  useEffect(() => {
    if (!existing) return
    form.reset({
      estimatedValue: existing.estimatedValue != null ? String(existing.estimatedValue) : '',
      negotiable: existing.negotiable ?? false,
      priceFrom: existing.priceFrom ?? false,
      hiddenOnPrint: existing.hiddenOnPrint ?? false,
      hiddenOnInternet: existing.hiddenOnInternet ?? false,
      boxIncludedInPrice: existing.boxIncludedInPrice ?? false,
      auction: existing.auction ?? false,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [existing])

  function onSubmit(values: PriceDetailFormValues) {
    const estimated = Number(values.estimatedValue)
    if (values.estimatedValue && (!Number.isFinite(estimated) || estimated < 0)) {
      form.setError('estimatedValue', { message: t('options.validation.nonNegativeNumber') })
      return
    }

    const data = { ...values, estimatedValue: toNumberOrNull(values.estimatedValue) }

    // Sem imóvel ainda: guarda no rascunho para ir junto no POST /properties
    const promise = !propertyId
      ? Promise.resolve(setDraftBlock('detail', { ...draft.detail, ...data }))
      : existingRow?.id
        ? update({ id: existingRow.id, data: { ...data, propertyId } })
        : create({ data: { ...data, propertyId } }).then((created) => {
          queryClient.invalidateQueries({ queryKey: getPropertyDetailControllerFindQueryKey() })
          return created
        })

    // Seção salva junto com a etapa: o toast de sucesso vem do formulário principal
    promisePopup(promise, {
      pending: '',
      success: '',
      error: (error: AxiosError<ApiErrorResponse>) =>
        getErrorMessageFromRequest(error, t('toasts.priceDetailForm.error')),
    })
  }

  return { form, isLoading, isSubmitting: creating || updating, onSubmit: form.handleSubmit(onSubmit) }
}
