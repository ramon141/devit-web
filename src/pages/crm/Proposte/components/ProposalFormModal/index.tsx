import { useTranslation } from 'react-i18next'
import ModalRegister from '@/components/feedback/ModalRegister'
import FormModalFooter from '@/components/form/FormModalFooter'
import type { PurchaseProposalWithRelations } from '@/api/generated/models'
import { useProposalForm } from '@/pages/crm/Proposte/hooks/useProposalForm'
import RecordInfo from '@/components/form/RecordInfo'
import ProposalFormFields from '@/pages/crm/Proposte/components/ProposalFormFields'
import ProposalAttachmentsManager from '@/pages/crm/Proposte/components/ProposalAttachmentsManager'
import ProposalBuyersManager from '@/pages/crm/Proposte/components/ProposalBuyersManager'

type ProposalFormModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  proposal?: PurchaseProposalWithRelations | null
}

function ProposalFormModal({ open, onOpenChange, proposal }: ProposalFormModalProps) {
  const { t } = useTranslation('proposte')
  const { form, isSubmitting, onSubmit } = useProposalForm({ open,
    proposal,
    onSaved: () => onOpenChange(false),
  })

  return (
    <ModalRegister
      open={open}
      onOpenChange={onOpenChange}
      title={proposal ? t('formModal.editTitle') : t('formModal.newTitle')}
    >
      <form noValidate id="modal-proposte-form" onSubmit={onSubmit} className="grid gap-4">
        <ProposalFormFields form={form} />

        {proposal?.id && <RecordInfo record={proposal} />}

        <FormModalFooter
          id="modal-btn-actions"
          onCancel={() => onOpenChange(false)}
          isSubmitting={isSubmitting}
        />
      </form>

      {proposal?.id && (
        <div className="mt-4 grid gap-4 border-t pt-4">
          <ProposalBuyersManager proposalId={proposal.id} />
          <ProposalAttachmentsManager proposalId={proposal.id} />
        </div>
      )}
    </ModalRegister>
  )
}

export default ProposalFormModal
