import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import type { AxiosError } from 'axios'
import {
  getPropertyCadastralInfoControllerFindQueryKey,
  usePropertyCadastralInfoControllerFind,
  usePropertyCadastralInfoControllerCreate,
  usePropertyCadastralInfoControllerUpdateById,
} from '@/api/generated/api'
import { usePromisePopup } from '@/app/contexts/PromisePopupContext'
import { usePropertyDraft } from '@/pages/crm/Imoveis/contexts/PropertyDraftContext'
import { getErrorMessageFromRequest, type ApiErrorResponse } from '@/shared/utils/errors/getErrorMessageFromRequest'
import { emptyStringsToNull } from '@/shared/utils/convert/emptyStringsToNull'
import { toNumberOrNull } from '@/shared/utils/convert/toNumberOrNull'

export type CadastralFormValues = {
  registeredAt: string
  partita: string
  mappali: string
  category: string
  foglio: string
  particella: string
  subalterno: string
  rendita: string
}

const emptyValues: CadastralFormValues = {
  registeredAt: '',
  partita: '',
  mappali: '',
  category: '',
  foglio: '',
  particella: '',
  subalterno: '',
  rendita: '',
}

export function usePropertyCadastralForm(propertyId: string) {
  const { t } = useTranslation('imoveis')
  const queryClient = useQueryClient()
  const { promisePopup } = usePromisePopup()
  const { draft, setDraftBlock } = usePropertyDraft()
  const { data: rows, isLoading } = usePropertyCadastralInfoControllerFind({
    filter: { where: { propertyId }, limit: 1 },
  }, { query: { enabled: !!propertyId } })
  const existingRow = rows?.[0]
  const existing = propertyId ? existingRow : draft.cadastralInfo
  const { mutateAsync: create, isPending: creating } = usePropertyCadastralInfoControllerCreate()
  const { mutateAsync: update, isPending: updating } = usePropertyCadastralInfoControllerUpdateById()

  const form = useForm<CadastralFormValues>({
    defaultValues: emptyValues,
    // recarregar os dados não apaga o que a pessoa digitou e ainda não salvou
    resetOptions: { keepDirtyValues: true },
  })

  useEffect(() => {
    if (!existing) return
    form.reset({
      registeredAt: existing.registeredAt ?? '',
      partita: existing.partita ?? '',
      mappali: existing.mappali ?? '',
      category: existing.category ?? '',
      foglio: existing.foglio ?? '',
      particella: existing.particella ?? '',
      subalterno: existing.subalterno ?? '',
      rendita: existing.rendita != null ? String(existing.rendita) : '',
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [existing])

  function onSubmit(values: CadastralFormValues) {
    const cleaned = emptyStringsToNull(values)
    const data = { ...cleaned, rendita: toNumberOrNull(values.rendita) }

    // Sem imóvel ainda: guarda no rascunho para ir junto no POST /properties
    const promise = !propertyId
      ? Promise.resolve(setDraftBlock('cadastralInfo', { ...draft.cadastralInfo, ...data }))
      : existingRow?.id
        ? update({ id: existingRow.id, data: { ...data, propertyId } })
        : create({ data: { ...data, propertyId } }).then((created) => {
          queryClient.invalidateQueries({ queryKey: getPropertyCadastralInfoControllerFindQueryKey() })
          return created
        })

    // Seção salva junto com a etapa: o toast de sucesso vem do formulário principal
    promisePopup(promise, {
      pending: '',
      success: '',
      error: (error: AxiosError<ApiErrorResponse>) =>
        getErrorMessageFromRequest(error, t('toasts.cadastralForm.error')),
    })
  }

  return { form, isLoading, isSubmitting: creating || updating, onSubmit: form.handleSubmit(onSubmit) }
}
