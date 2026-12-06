import { useTranslation } from 'react-i18next'
import ModalRegister from '@/components/feedback/ModalRegister'
import FormModalFooter from '@/components/form/FormModalFooter'
import type { LeadWithRelations } from '@/api/generated/models'
import { useLeadForm } from '@/pages/crm/Clientes/Leads/hooks/form/useLeadForm'
import LeadFormFields from '@/pages/crm/Clientes/Leads/components/form/LeadFormFields'
import LeadCriteriaFields from '@/pages/crm/Clientes/Leads/components/form/LeadCriteriaFields'
import RecordInfo from '@/components/form/RecordInfo'
import LeadMatchesList from '@/pages/crm/Clientes/Leads/components/matches/LeadMatchesList'

type LeadFormModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  lead?: LeadWithRelations | null
}

function LeadFormModal({ open, onOpenChange, lead }: LeadFormModalProps) {
  const { t } = useTranslation('clientes')
  const { form, isSubmitting, onSubmit } = useLeadForm({ open,
    lead,
    onSaved: () => onOpenChange(false),
  })

  return (
    <ModalRegister
      open={open}
      onOpenChange={onOpenChange}
      title={lead ? t('leadFormModal.editTitle') : t('leadFormModal.newTitle')}
    >
      <form noValidate id="modal-leads-form" onSubmit={onSubmit} className="grid gap-4">
        <LeadFormFields form={form} />

        <div id="modal-leads-criteria" className="grid gap-4 border-t pt-4">
          <h3 className="text-sm font-semibold">{t('leadFormModal.criteriaTitle')}</h3>

          <LeadCriteriaFields form={form} />
        </div>

        {lead?.id && <LeadMatchesList leadId={lead.id} />}

        {lead?.id && <RecordInfo record={lead} />}

        <FormModalFooter
          id="modal-btn-actions"
          onCancel={() => onOpenChange(false)}
          isSubmitting={isSubmitting}
        />
      </form>
    </ModalRegister>
  )
}

export default LeadFormModal
