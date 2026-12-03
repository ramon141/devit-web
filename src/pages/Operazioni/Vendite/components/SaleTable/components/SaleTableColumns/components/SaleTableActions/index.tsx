import { ACTION_COLORS } from '@/shared/lib/actionColors'
import type { TFunction } from 'i18next'
import { PencilIcon, Trash2Icon } from 'lucide-react'
import { Button } from '@/components/ui/display/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/overlay/tooltip'
import type { SaleWithRelations } from '@/api/generated/models'

function isLocked(status?: string | null) {
  return status === 'sold' || status === 'canceled'
}

type SaleTableActionsProps = {
  sale: SaleWithRelations
  onEdit: (sale: SaleWithRelations) => void
  onDelete: (sale: SaleWithRelations) => void
  t: TFunction
}

function SaleTableActions({ sale, onEdit, onDelete, t }: SaleTableActionsProps) {
  const locked = isLocked(sale.status)

  const actions = (
    <>
      <Button variant="ghost" size="icon-sm" disabled={locked} onClick={() => onEdit(sale)}>
        <PencilIcon className="size-4" color={ACTION_COLORS.edit} />
      </Button>
      <Button variant="ghost" size="icon-sm" disabled={locked} onClick={() => onDelete(sale)}>
        <Trash2Icon className="size-4" color={ACTION_COLORS.delete} />
      </Button>
    </>
  )

  if (!locked) {
    return actions
  }

  return (
    <Tooltip>
      <TooltipTrigger render={<span className="inline-flex gap-1" />}>{actions}</TooltipTrigger>
      <TooltipContent>{t('operazioni:vendite.tableColumns.lockedTooltip')}</TooltipContent>
    </Tooltip>
  )
}

export default SaleTableActions
