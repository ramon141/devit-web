import { useEffect, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useQueryClient } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import {
  getRentalContractControllerCountQueryKey,
  getRentalContractControllerFindQueryKey,
  useRentalContractControllerCreate,
  useRentalContractControllerUpdateById,
} from '@/api/generated/api'
import type { RentalContractWithRelations } from '@/api/generated/models'
import { usePromisePopup } from '@/app/contexts/PromisePopupContext'
import { getErrorMessageFromRequest, type ApiErrorResponse } from '@/shared/utils/errors/getErrorMessageFromRequest'
import { emptyStringsToNull } from '@/shared/utils/convert/emptyStringsToNull'
import { toNumberOrNull } from '@/shared/utils/convert/toNumberOrNull'
import { toISODateOrNull } from '@/shared/utils/convert/toISODateOrNull'
import {
  createRentalContractSchema,
  type RentalContractFormValues,
} from '@/pages/Operazioni/Locazioni/schemas/rentalContractSchema'

const emptyValues: RentalContractFormValues = {
  number: '',
  propertyId: '',
  tenantId: '',
  ownerId: '',
  startDate: '',
  endDate: '',
  dueDay: '',
  rentAmount: '',
  condoFee: '',
  depositAmount: '',
  adjustmentIndex: '',
  situation: 'active',
  noticeDays: '',
  notes: '',
  stipulaDate: '',
  renewalDueDate: '',
}

function contractToFormValues(contract: RentalContractWithRelations): RentalContractFormValues {
  return {
    number: contract.number,
    propertyId: contract.propertyId,
    tenantId: contract.tenantId,
    ownerId: contract.ownerId,
    startDate: contract.startDate?.slice(0, 10) ?? '',
    endDate: contract.endDate?.slice(0, 10) ?? '',
    dueDay: String(contract.dueDay),
    rentAmount: String(contract.rentAmount),
    condoFee: contract.condoFee != null ? String(contract.condoFee) : '',
    depositAmount: contract.depositAmount != null ? String(contract.depositAmount) : '',
    adjustmentIndex: contract.adjustmentIndex ?? '',
    situation: contract.situation ?? 'active',
    noticeDays: contract.noticeDays != null ? String(contract.noticeDays) : '',
    notes: contract.notes ?? '',
    stipulaDate: contract.stipulaDate?.slice(0, 10) ?? '',
    renewalDueDate: contract.renewalDueDate?.slice(0, 10) ?? '',
  }
}

function partyIds(parties?: {personId: string}[] | null, fallbackId?: string): string[] {
  if (parties?.length) return parties.map((party) => party.personId)
  return fallbackId ? [fallbackId] : []
}

type UseRentalContractFormProps = {
  open?: boolean
  contract?: RentalContractWithRelations | null
  onSaved: () => void
}

export function useRentalContractForm({ open, contract, onSaved }: UseRentalContractFormProps) {
  const { t } = useTranslation('operazioni')
  const queryClient = useQueryClient()
  const { promisePopup } = usePromisePopup()
  const { mutateAsync: create, isPending: creating } = useRentalContractControllerCreate()
  const { mutateAsync: update, isPending: updating } = useRentalContractControllerUpdateById()
  const [ownerIds, setOwnerIds] = useState<string[]>([])
  const [tenantIds, setTenantIds] = useState<string[]>([])

  const form = useForm<RentalContractFormValues>({
    resolver: zodResolver(createRentalContractSchema(t)),
    defaultValues: emptyValues,
  })

  // Ao abrir o modal ou trocar o contrato, o formulário e as partes voltam ao estado inicial
  useEffect(() => {
    form.reset(contract ? contractToFormValues(contract) : emptyValues)
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset de formulário externo (react-hook-form) junto com o estado local
    setOwnerIds(partyIds(contract?.rentalContractOwners, contract?.ownerId))
    setTenantIds(partyIds(contract?.rentalContractTenants, contract?.tenantId))
  }, [contract, form, open])

  function invalidateList() {
    queryClient.invalidateQueries({ queryKey: getRentalContractControllerFindQueryKey() })
    queryClient.invalidateQueries({ queryKey: getRentalContractControllerCountQueryKey() })
  }

  function onSubmit(values: RentalContractFormValues) {
    const cleaned = emptyStringsToNull(values)
    const validOwnerIds = ownerIds.filter(Boolean)
    const validTenantIds = tenantIds.filter(Boolean)
    const data = {
      ...cleaned,
      dueDay: toNumberOrNull(values.dueDay) ?? 1,
      rentAmount: toNumberOrNull(values.rentAmount) ?? 0,
      condoFee: toNumberOrNull(values.condoFee),
      depositAmount: toNumberOrNull(values.depositAmount),
      noticeDays: toNumberOrNull(values.noticeDays),
      startDate: toISODateOrNull(values.startDate)!,
      endDate: toISODateOrNull(values.endDate),
      stipulaDate: toISODateOrNull(values.stipulaDate),
      renewalDueDate: toISODateOrNull(values.renewalDueDate),
      ownerId: validOwnerIds[0] ?? values.ownerId,
      tenantId: validTenantIds[0] ?? values.tenantId,
      owners: validOwnerIds.map((personId) => ({ personId })),
      tenants: validTenantIds.map((personId) => ({ personId })),
    }

    const promise = contract?.id ? update({ id: contract.id, data }) : create({ data })

    promisePopup(promise, {
      pending: contract ? t('locazioni.hooks.form.saving') : t('locazioni.hooks.form.creating'),
      success: () => {
        invalidateList()
        onSaved()
        return contract
          ? t('locazioni.hooks.form.updateSuccess')
          : t('locazioni.hooks.form.createSuccess')
      },
      error: (error: AxiosError<ApiErrorResponse>) =>
        getErrorMessageFromRequest(error, t('locazioni.hooks.form.error')),
    })
  }

  return {
    form,
    isSubmitting: creating || updating,
    onSubmit: form.handleSubmit(onSubmit),
    ownerIds,
    setOwnerIds,
    tenantIds,
    setTenantIds,
  }
}
