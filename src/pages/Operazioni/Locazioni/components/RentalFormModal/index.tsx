import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import ModalRegister from '@/components/feedback/ModalRegister'
import RecordInfo from '@/components/form/RecordInfo'
import FormModalFooter from '@/components/form/FormModalFooter'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/display/tabs'
import type { RentalContractWithRelations } from '@/api/generated/models'
import { useRentalContractForm } from '@/pages/Operazioni/Locazioni/hooks/useRentalContractForm'
import RentalFormFields from '@/pages/Operazioni/Locazioni/components/RentalFormFields'
import RentalContractAttachmentsManager from '@/pages/Operazioni/Locazioni/components/RentalContractAttachmentsManager'
import RentalContractRenewalsHistory from '@/pages/Operazioni/Locazioni/components/RentalContractRenewalsHistory'

type RentalFormModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  contract?: RentalContractWithRelations | null
  tourActiveTab?: string
}

function RentalFormModal({ open, onOpenChange, contract, tourActiveTab }: RentalFormModalProps) {
  const { t } = useTranslation('operazioni')
  const { form, isSubmitting, onSubmit, ownerIds, setOwnerIds, tenantIds, setTenantIds } =
    useRentalContractForm({ open,
      contract,
      onSaved: () => onOpenChange(false),
    })
  const [activeTab, setActiveTab] = useState('dati')

  const [prevTourTab, setPrevTourTab] = useState<string | undefined>(undefined)
  if (prevTourTab !== tourActiveTab) {
    setPrevTourTab(tourActiveTab)
    if (tourActiveTab) setActiveTab(tourActiveTab)
  }

  return (
    <ModalRegister
      open={open}
      onOpenChange={onOpenChange}
      title={contract ? t('locazioni.formModal.editTitle') : t('locazioni.formModal.newTitle')}
    >
      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as string)} className="w-full">
        <TabsList>
          <TabsTrigger value="dati">{t('locazioni.formModal.dataTab')}</TabsTrigger>
          <TabsTrigger value="allegati" disabled={!contract?.id}>
            {t('locazioni.formModal.attachmentsTab')}
          </TabsTrigger>
          <TabsTrigger value="storico" disabled={!contract?.id}>
            {t('locazioni.formModal.historyTab')}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="dati">
          <form noValidate id="modal-locazioni-form" onSubmit={onSubmit} className="grid gap-4">
            <RentalFormFields
              form={form}
              ownerIds={ownerIds}
              setOwnerIds={setOwnerIds}
              tenantIds={tenantIds}
              setTenantIds={setTenantIds}
            />

            {contract?.id && <RecordInfo record={contract} />}

            <FormModalFooter
              id="modal-btn-actions"
              onCancel={() => onOpenChange(false)}
              isSubmitting={isSubmitting}
            />
          </form>
        </TabsContent>

        {contract?.id && (
          <TabsContent id="modal-locazioni-tab-allegati" value="allegati">
            <RentalContractAttachmentsManager contractId={contract.id} />
          </TabsContent>
        )}

        {contract?.id && (
          <TabsContent id="modal-locazioni-tab-storico" value="storico">
            <RentalContractRenewalsHistory contractId={contract.id} />
          </TabsContent>
        )}
      </Tabs>
    </ModalRegister>
  )
}

export default RentalFormModal
