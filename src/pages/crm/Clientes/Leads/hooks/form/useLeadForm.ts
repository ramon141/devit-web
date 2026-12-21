import { normalizePhone } from '@/shared/utils/format/formatPhone'
import { useEffect } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import type { AxiosError } from 'axios'
import {
  getLeadControllerFindQueryKey,
  getLeadPropertyControllerFindQueryKey,
  useLeadControllerCreate,
  useLeadMatchControllerRun,
  useLeadControllerUpdateById,
} from '@/api/generated/api'
import type { Lead } from '@/api/generated/models'
import { usePromisePopup } from '@/app/contexts/PromisePopupContext'
import { getErrorMessageFromRequest, type ApiErrorResponse } from '@/shared/utils/errors/getErrorMessageFromRequest'
import { emptyStringsToNull } from '@/shared/utils/convert/emptyStringsToNull'
import { toISODateOrNull } from '@/shared/utils/convert/toISODateOrNull'
import { toNumberOrNull } from '@/shared/utils/convert/toNumberOrNull'
import { useLeadCities } from '@/pages/crm/Clientes/Leads/hooks/form/useLeadCities'
import { useLeadNeighborhoods } from '@/pages/crm/Clientes/Leads/hooks/form/useLeadNeighborhoods'
import { assigneeToPayload } from '@/pages/crm/Clientes/Leads/schemas/leadAssignee'
import { buildLeadCriteriaPayload } from '@/pages/crm/Clientes/Leads/schemas/leadCriteriaPayload'
import { createLeadSchema, type LeadFormValues } from '@/pages/crm/Clientes/Leads/schemas/leadSchema'
import { emptyLeadFormValues, leadToFormValues } from '@/pages/crm/Clientes/Leads/schemas/leadFormValues'

type UseLeadFormProps = {
  open?: boolean
  lead?: Lead | null
  onSaved: () => void
}

export function useLeadForm({ open, lead, onSaved }: UseLeadFormProps) {
  const { t } = useTranslation('clientes')
  const queryClient = useQueryClient()
  const { promisePopup } = usePromisePopup()
  const { mutateAsync: create, isPending: creating } = useLeadControllerCreate()
  const { mutateAsync: update, isPending: updating } = useLeadControllerUpdateById()
  const { mutateAsync: runMatch } = useLeadMatchControllerRun()
  const { neighborhoodIds, sync } = useLeadNeighborhoods(lead?.id)
  const { cityIds, sync: syncCities } = useLeadCities(lead?.id)

  const form = useForm<LeadFormValues>({
    resolver: zodResolver(createLeadSchema(t)),
    defaultValues: emptyLeadFormValues,
  })

  useEffect(() => {
    form.reset(lead ? leadToFormValues(lead, neighborhoodIds, cityIds) : emptyLeadFormValues)
  }, [lead, neighborhoodIds, cityIds, form, open])

  function invalidateList() {
    queryClient.invalidateQueries({ queryKey: getLeadControllerFindQueryKey() })
    queryClient.invalidateQueries({ queryKey: getLeadPropertyControllerFindQueryKey() })
  }

  // Depois de gravar richiesta, cidades e zonas, cruza com os imóveis disponíveis
  async function syncAndMatch(leadId: string, selectedNeighborhoodIds: string[], selectedCityIds: string[]) {
    await sync(leadId, selectedNeighborhoodIds)
    await syncCities(leadId, selectedCityIds)
    await runMatch({ id: leadId })
  }

  function onSubmit(values: LeadFormValues) {
    const { neighborhoodIds: selectedNeighborhoodIds, cityIds: selectedCityIds, ...leadValues } = values
    const cleaned = emptyStringsToNull({ ...leadValues, phone: normalizePhone(leadValues.phone ?? '') })

    const data = {
      ...cleaned,
      firstContactAt: toISODateOrNull(values.firstContactAt),
      expiresAt: toISODateOrNull(values.expiresAt),
      maxBudget: toNumberOrNull(values.maxBudget),
      ...buildLeadCriteriaPayload(values),
      ...assigneeToPayload(values.assignedToId),
    }

    const promise = lead?.id
      ? update({ id: lead.id, data }).then(() => syncAndMatch(lead.id ?? '', selectedNeighborhoodIds, selectedCityIds))
      : create({ data }).then((created) => syncAndMatch(created.id ?? '', selectedNeighborhoodIds, selectedCityIds))

    promisePopup(promise, {
      pending: lead ? t('useLeadForm.pendingUpdate') : t('useLeadForm.pendingCreate'),
      success: () => {
        invalidateList()
        onSaved()
        return lead ? t('useLeadForm.successUpdate') : t('useLeadForm.successCreate')
      },
      error: (error: AxiosError<ApiErrorResponse>) =>
        getErrorMessageFromRequest(error, t('useLeadForm.error')),
    })
  }

  return {
    form,
    isSubmitting: creating || updating,
    onSubmit: form.handleSubmit(onSubmit),
  }
}
