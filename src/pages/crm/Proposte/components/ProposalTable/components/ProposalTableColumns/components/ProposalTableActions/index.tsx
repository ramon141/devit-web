import { ACTION_COLORS } from '@/shared/lib/actionColors'
import { ArrowRightLeftIcon, PencilIcon, Trash2Icon } from 'lucide-react'
import { Button } from '@/components/ui/display/button'
import type { PurchaseProposalWithRelations } from '@/api/generated/models'

function isLocked(status?: string | null) {
  return status === 'accepted' || status === 'rejected'
}

type ProposalTableActionsProps = {
  proposal: PurchaseProposalWithRelations
  onEdit: (proposal: PurchaseProposalWithRelations) => void
  onDelete: (proposal: PurchaseProposalWithRelations) => void
  onConvert: (proposal: PurchaseProposalWithRelations) => void
  convertLabel: string
}

function ProposalTableActions({
  proposal,
  onEdit,
  onDelete,
  onConvert,
  convertLabel,
}: ProposalTableActionsProps) {
  const locked = isLocked(proposal.status)
  const canConvert = proposal.status === 'accepted' && !proposal.sale

  return (
    <>
      {canConvert && (
        <Button
          variant="ghost"
          size="icon-sm"
          title={convertLabel}
          onClick={() => onConvert(proposal)}
        >
          <ArrowRightLeftIcon className="size-4" />
        </Button>
      )}
      <Button variant="ghost" size="icon-sm" disabled={locked} onClick={() => onEdit(proposal)}>
        <PencilIcon className="size-4" color={ACTION_COLORS.edit} />
      </Button>
      <Button variant="ghost" size="icon-sm" disabled={locked} onClick={() => onDelete(proposal)}>
        <Trash2Icon className="size-4" color={ACTION_COLORS.delete} />
      </Button>
    </>
  )
}

export default ProposalTableActions
