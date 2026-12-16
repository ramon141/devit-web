import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import type { AxiosError } from 'axios'
import {
  getPropertyHeatingDetailControllerFindQueryKey,
  usePropertyHeatingDetailControllerFind,
  usePropertyHeatingDetailControllerCreate,
  usePropertyHeatingDetailControllerUpdateById,
} from '@/api/generated/api'
import { usePromisePopup } from '@/app/contexts/PromisePopupContext'
import { usePropertyDraft } from '@/pages/crm/Imoveis/contexts/PropertyDraftContext'
import { getErrorMessageFromRequest, type ApiErrorResponse } from '@/shared/utils/errors/getErrorMessageFromRequest'
import { emptyStringsToNull } from '@/shared/utils/convert/emptyStringsToNull'
import { toNumberOrNull } from '@/shared/utils/convert/toNumberOrNull'
import type { PropertyHeatingDetailPartialHeatingType } from '@/api/generated/models'

export type HeatingFormValues = {
  heatingType: string
  fuel: string
  system: string
  hasRadiators: boolean
  monthlyCost: string
}

const emptyValues: HeatingFormValues = {
  heatingType: '',
  fuel: '',
  system: '',
  hasRadiators: false,
  monthlyCost: '',
}

export function usePropertyHeatingForm(propertyId: string, onSaved?: () => void) {
  const { t } = useTranslation('imoveis')
  const queryClient = useQueryClient()
  const { promisePopup } = usePromisePopup()
  const { draft, setDraftBlock } = usePropertyDraft()
  const { data: rows, isLoading } = usePropertyHeatingDetailControllerFind({
    filter: { where: { propertyId }, limit: 1 },
  }, { query: { enabled: !!propertyId } })
  const existingRow = rows?.[0]
  const existing = propertyId ? existingRow : draft.heatingDetail
  const { mutateAsync: create, isPending: creating } = usePropertyHeatingDetailControllerCreate()
  const { mutateAsync: update, isPending: updating } = usePropertyHeatingDetailControllerUpdateById()

  const form = useForm<HeatingFormValues>({
    defaultValues: emptyValues,
    // recarregar os dados não apaga o que a pessoa digitou e ainda não salvou
    resetOptions: { keepDirtyValues: true },
  })

  useEffect(() => {
    if (!existing) return
    form.reset({
      heatingType: existing.heatingType ?? '',
      fuel: existing.fuel ?? '',
      system: existing.system ?? '',
      hasRadiators: existing.hasRadiators ?? false,
      monthlyCost: existing.monthlyCost != null ? String(existing.monthlyCost) : '',
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [existing])

  function onSubmit(values: HeatingFormValues) {
    const cleaned = emptyStringsToNull(values)
    const data = {
      ...cleaned,
      heatingType: cleaned.heatingType as PropertyHeatingDetailPartialHeatingType,
      monthlyCost: toNumberOrNull(values.monthlyCost)
    }

    // Sem imóvel ainda: guarda no rascunho para ir junto no POST /properties
    const promise = !propertyId
      ? Promise.resolve(setDraftBlock('heatingDetail', { ...draft.heatingDetail, ...data }))
      : existingRow?.id
        ? update({ id: existingRow.id, data: { ...data, propertyId } })
        : create({ data: { ...data, propertyId } }).then((created) => {
          queryClient.invalidateQueries({ queryKey: getPropertyHeatingDetailControllerFindQueryKey() })
          return created
        })

    // Seção salva junto com a etapa: o toast de sucesso vem do formulário principal
    promise.then(() => onSaved?.(), () => undefined)

    promisePopup(promise, {
      pending: '',
      success: '',
      error: (error: AxiosError<ApiErrorResponse>) =>
        getErrorMessageFromRequest(error, t('toasts.heatingForm.error')),
    })
  }

  return { form, isLoading, isSubmitting: creating || updating, onSubmit: form.handleSubmit(onSubmit) }
}
