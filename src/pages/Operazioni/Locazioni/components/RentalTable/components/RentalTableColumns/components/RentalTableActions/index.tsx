import { ACTION_COLORS } from '@/shared/lib/actionColors'
import type { TFunction } from 'i18next'
import { BanIcon, PencilIcon, RefreshCwIcon, Trash2Icon } from 'lucide-react'
import type { RentalContractWithRelations } from '@/api/generated/models'
import RentalTableActionButton from '@/pages/Operazioni/Locazioni/components/RentalTable/components/RentalTableColumns/components/RentalTableActions/components/RentalTableActionButton'

function isLocked(situation?: string | null) {
  return situation === 'terminated' || situation === 'closed'
}

type RentalTableActionsProps = {
  contract: RentalContractWithRelations
  t: TFunction
  onEdit: (contract: RentalContractWithRelations) => void
  onRenew: (contract: RentalContractWithRelations) => void
  onTerminate: (contract: RentalContractWithRelations) => void
  onDelete: (contract: RentalContractWithRelations) => void
}

function RentalTableActions({
  contract,
  onEdit,
  onRenew,
  onTerminate,
  onDelete,
  t,
}: RentalTableActionsProps) {
  const locked = isLocked(contract.situation)

  const editLabel = locked
    ? t('operazioni:locazioni.tableColumns.lockedTooltip')
    : t('operazioni:locazioni.tableColumns.editTooltip')
  const renewLabel = locked
    ? t('operazioni:locazioni.tableColumns.lockedTooltip')
    : t('operazioni:locazioni.tableColumns.renewTooltip')
  const terminateLabel = locked
    ? t('operazioni:locazioni.tableColumns.lockedTooltip')
    : t('operazioni:locazioni.tableColumns.terminateTooltip')
  const deleteLabel = locked
    ? t('operazioni:locazioni.tableColumns.lockedTooltip')
    : t('operazioni:locazioni.tableColumns.deleteTooltip')

  return (
    <>
      <RentalTableActionButton label={editLabel} disabled={locked} onClick={() => onEdit(contract)}>
        <PencilIcon className="size-4" color={ACTION_COLORS.edit} />
      </RentalTableActionButton>
      <RentalTableActionButton label={renewLabel} disabled={locked} onClick={() => onRenew(contract)}>
        <RefreshCwIcon className="size-4" />
      </RentalTableActionButton>
      <RentalTableActionButton
        label={terminateLabel}
        disabled={locked}
        onClick={() => onTerminate(contract)}
      >
        <BanIcon className="size-4" />
      </RentalTableActionButton>
      <RentalTableActionButton label={deleteLabel} disabled={locked} onClick={() => onDelete(contract)}>
        <Trash2Icon className="size-4" color={ACTION_COLORS.delete} />
      </RentalTableActionButton>
    </>
  )
}

export default RentalTableActions
