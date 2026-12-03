import { useEffect } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useQueryClient } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import {
  getPurchaseProposalControllerCountQueryKey,
  getPurchaseProposalControllerFindQueryKey,
  usePurchaseProposalControllerCreate,
  usePurchaseProposalControllerUpdateById,
} from '@/api/generated/api'
import type { PurchaseProposalWithRelations } from '@/api/generated/models'
import { usePromisePopup } from '@/app/contexts/PromisePopupContext'
import { getErrorMessageFromRequest, type ApiErrorResponse } from '@/shared/utils/errors/getErrorMessageFromRequest'
import { emptyStringsToNull } from '@/shared/utils/convert/emptyStringsToNull'
import { toNumberOrNull } from '@/shared/utils/convert/toNumberOrNull'
import { toISODateOrNull } from '@/shared/utils/convert/toISODateOrNull'
import { createProposalSchema, type ProposalFormValues } from '@/pages/crm/Proposte/schemas/proposalSchema'

const emptyValues: ProposalFormValues = {
  number: '',
  propertyId: '',
  buyerId: '',
  proposalAmount: '',
  paymentMethod: 'cash',
  status: 'received',
  financed: false,
  proposalDate: '',
  validUntil: '',
  rejectionReason: '',
  notes: '',
  leadId: '',
}

function proposalToFormValues(proposal: PurchaseProposalWithRelations): ProposalFormValues {
  return {
    number: proposal.number,
    propertyId: proposal.propertyId,
    buyerId: proposal.buyerId,
    proposalAmount: String(proposal.proposalAmount),
    paymentMethod: proposal.paymentMethod,
    status: proposal.status ?? 'received',
    financed: proposal.financed ?? false,
    proposalDate: proposal.proposalDate?.slice(0, 10) ?? '',
    validUntil: proposal.validUntil?.slice(0, 10) ?? '',
    rejectionReason: proposal.rejectionReason ?? '',
    notes: proposal.notes ?? '',
    leadId: proposal.leadId ?? '',
  }
}

type UseProposalFormProps = {
  open?: boolean
  proposal?: PurchaseProposalWithRelations | null
  onSaved: () => void
}

export function useProposalForm({ open, proposal, onSaved }: UseProposalFormProps) {
  const { t } = useTranslation('proposte')
  const queryClient = useQueryClient()
  const { promisePopup } = usePromisePopup()
  const { mutateAsync: create, isPending: creating } = usePurchaseProposalControllerCreate()
  const { mutateAsync: update, isPending: updating } = usePurchaseProposalControllerUpdateById()

  const form = useForm<ProposalFormValues>({
    resolver: zodResolver(createProposalSchema(t)),
    defaultValues: emptyValues,
  })

  useEffect(() => {
    form.reset(proposal ? proposalToFormValues(proposal) : emptyValues)
  }, [proposal, form, open])

  function invalidateList() {
    queryClient.invalidateQueries({ queryKey: getPurchaseProposalControllerFindQueryKey() })
    queryClient.invalidateQueries({ queryKey: getPurchaseProposalControllerCountQueryKey() })
  }

  function onSubmit(values: ProposalFormValues) {
    const cleaned = emptyStringsToNull(values)
    const data = {
      ...cleaned,
      proposalAmount: toNumberOrNull(values.proposalAmount) ?? 0,
      proposalDate: toISODateOrNull(values.proposalDate)!,
      validUntil: toISODateOrNull(values.validUntil),
    }

    const promise = proposal?.id
      ? update({ id: proposal.id, data })
      : create({ data })

    promisePopup(promise, {
      pending: proposal ? t('form.pendingUpdate') : t('form.pendingCreate'),
      success: () => {
        invalidateList()
        onSaved()
        return proposal ? t('form.successUpdate') : t('form.successCreate')
      },
      error: (error: AxiosError<ApiErrorResponse>) =>
        getErrorMessageFromRequest(error, t('form.error')),
    })
  }

  return {
    form,
    isSubmitting: creating || updating,
    onSubmit: form.handleSubmit(onSubmit),
  }
}
