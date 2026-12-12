import { useState } from 'react'
import dayjs from 'dayjs'
import { useRentalAdjustmentControllerFind } from '@/api/generated/api'
import type { RentalContractWithRelations } from '@/api/generated/models'

// Mesmo intervalo mínimo exigido pela API entre dois reajustes
const MIN_ADJUSTMENT_INTERVAL_DAYS = 330

export function useContractSelection(contracts: RentalContractWithRelations[]) {
  const [selected, setSelected] = useState<string[]>([])
  const [since] = useState(() =>
    dayjs().subtract(MIN_ADJUSTMENT_INTERVAL_DAYS, 'day').toISOString(),
  )

  const { data: recent, isLoading } = useRentalAdjustmentControllerFind({
    filter: { where: { effectiveDate: { gt: since } } },
  })

  const adjustedAt = new Map(
    (recent ?? []).map((item) => [item.rentalContractId, item.effectiveDate]),
  )

  const eligibleIds = contracts.flatMap((contract) =>
    contract.id && !adjustedAt.has(contract.id) ? [contract.id] : [],
  )

  const selectedIds = selected.filter((id) => eligibleIds.includes(id))
  const allSelected = eligibleIds.length > 0 && selectedIds.length === eligibleIds.length

  function toggleSelected(id: string) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  function toggleAll() {
    setSelected(allSelected ? [] : eligibleIds)
  }

  function clearSelection() {
    setSelected([])
  }

  return {
    adjustedAt,
    selectedIds,
    allSelected,
    toggleSelected,
    toggleAll,
    clearSelection,
    isLoading,
  }
}
