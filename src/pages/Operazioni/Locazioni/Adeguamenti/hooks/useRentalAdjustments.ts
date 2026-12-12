import { useState } from 'react'
import type { AxiosError } from 'axios'
import { useTranslation } from 'react-i18next'
import {
  getRentalAdjustmentControllerFindQueryKey,
  getRentalContractControllerFindQueryKey,
  useRentalAdjustmentControllerFind,
  useRentalAdjustmentControllerGenerate,
  useRentalContractControllerFind,
} from '@/api/generated/api'
import { useContractSelection } from '@/pages/Operazioni/Locazioni/Adeguamenti/hooks/useContractSelection'
import { useQueryClient } from '@tanstack/react-query'
import { usePromisePopup } from '@/app/contexts/PromisePopupContext'
import { getErrorMessageFromRequest, type ApiErrorResponse } from '@/shared/utils/errors/getErrorMessageFromRequest'

const MAX_INDEX_PERCENT = 100

export function useRentalAdjustments() {
  const { t } = useTranslation('operazioni')
  const queryClient = useQueryClient()
  const { promisePopup } = usePromisePopup()
  const [indexPercent, setIndexPercent] = useState('')

  const percentValue = Number(indexPercent)
  const hasIndexPercent = indexPercent !== ''
  const isIndexPercentValid = percentValue > 0 && percentValue <= MAX_INDEX_PERCENT

  const { data: contracts, isLoading } = useRentalContractControllerFind({
    filter: {
      where: { situation: 'active' },
      include: [{ relation: 'property' }, { relation: 'tenant' }, { relation: 'owner' }],
      order: ['startDate DESC'],
    },
  })

  const { data: generated } = useRentalAdjustmentControllerFind({
    filter: { include: [{ relation: 'rentalContract' }], order: ['createdAt DESC'], limit: 20 },
  })

  const selection = useContractSelection(contracts ?? [])
  const { selectedIds } = selection

  const { mutateAsync: generate, isPending } = useRentalAdjustmentControllerGenerate()

  function generateAdjustments() {
    if (!isIndexPercentValid || selectedIds.length === 0) return

    const promise = generate({
      data: {
        indexPercent: percentValue,
        rentalContractIds: selectedIds,
      },
    })

    promisePopup(promise, {
      pending: t('locazioni.adeguamenti.toasts.pending'),
      success: () => {
        queryClient.invalidateQueries({ queryKey: getRentalAdjustmentControllerFindQueryKey() })
        queryClient.invalidateQueries({ queryKey: getRentalContractControllerFindQueryKey() })
        selection.clearSelection()
        setIndexPercent('')
        return t('locazioni.adeguamenti.toasts.success')
      },
      error: (error: AxiosError<ApiErrorResponse>) =>
        getErrorMessageFromRequest(error, t('locazioni.adeguamenti.toasts.error')),
    })
  }

  return {
    ...selection,
    contracts: contracts ?? [],
    isLoading: isLoading || selection.isLoading,
    previewPercent: isIndexPercentValid ? percentValue : null,
    generated: generated ?? [],
    indexPercent,
    setIndexPercent,
    indexPercentError: hasIndexPercent && !isIndexPercentValid,
    isIndexPercentValid,
    generateAdjustments,
    isGenerating: isPending,
  }
}
