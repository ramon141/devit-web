import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FileTextIcon, HistoryIcon, HomeIcon, WalletIcon } from 'lucide-react'
import ModalRegister from '@/components/feedback/ModalRegister'
import FormModalFooter from '@/components/form/FormModalFooter'
import { Tabs, TabsContent } from '@/components/ui/display/tabs'
import RecordInfo from '@/components/form/RecordInfo'
import Stepper from '@/components/form/Stepper'
import type { SaleWithRelations } from '@/api/generated/models'
import { useSaleForm } from '@/pages/Operazioni/Vendite/hooks/useSaleForm'
import SaleGeneralStepFields from '@/pages/Operazioni/Vendite/components/SaleGeneralStepFields'
import SalePaymentStepFields from '@/pages/Operazioni/Vendite/components/SalePaymentStepFields'
import SaleDocumentsManager from '@/pages/Operazioni/Vendite/components/SaleDocumentsManager'
import SaleStatusHistoryTab from '@/pages/Operazioni/Vendite/components/SaleStatusHistoryTab'

const PAYMENT_FIELDS = ['status', 'deedDate', 'finalAmount', 'commissionAmount', 'installmentsCount', 'cancellationReason', 'notes']

type SaleFormModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  sale?: SaleWithRelations | null
  tourActiveTab?: string
}

function SaleFormModal({ open, onOpenChange, sale, tourActiveTab }: SaleFormModalProps) {
  const { t } = useTranslation('operazioni')
  const [activeStep, setActiveStep] = useState('generale')
  const { form, isSubmitting, onSubmit } = useSaleForm({
    open,
    sale,
    onSaved: () => onOpenChange(false),
    onInvalid: goToStepWithError,
  })

  // Leva o usuário para a etapa onde está o erro quando a etapa atual está correta
  function goToStepWithError(fields: string[]) {
    const hasPaymentError = fields.some((field) => PAYMENT_FIELDS.includes(field))
    const hasGeneralError = fields.some((field) => !PAYMENT_FIELDS.includes(field))
    const currentHasError = activeStep === 'pagamento' ? hasPaymentError : hasGeneralError
    if (currentHasError) return

    setActiveStep(hasGeneralError ? 'generale' : 'pagamento')
  }

  const [prevTourTab, setPrevTourTab] = useState<string | undefined>(undefined)
  if (prevTourTab !== tourActiveTab) {
    setPrevTourTab(tourActiveTab)
    if (tourActiveTab) setActiveStep(tourActiveTab)
  }

  const steps = [
    { value: 'generale', label: t('vendite.formModal.generalStep'), step: 1, icon: HomeIcon },
    { value: 'pagamento', label: t('vendite.formModal.paymentStep'), step: 2, icon: WalletIcon },
    { value: 'documenti', label: t('vendite.formModal.documentsStep'), step: 3, icon: FileTextIcon, locked: !sale?.id },
    { value: 'storico', label: t('vendite.formModal.historyStep'), step: 4, icon: HistoryIcon, locked: !sale?.id },
  ]
  const isDataStep = activeStep === 'generale' || activeStep === 'pagamento'

  return (
    <ModalRegister
      open={open}
      onOpenChange={onOpenChange}
      title={sale ? t('vendite.formModal.editTitle') : t('vendite.formModal.newTitle')}
    >
      <Tabs value={activeStep} onValueChange={(value) => setActiveStep(value as string)}>
        <Stepper steps={steps} />

        <form noValidate id="modal-vendite-form" onSubmit={onSubmit} className="grid gap-4">
          <TabsContent id="modal-vendite-tab-generale" value="generale">
            <SaleGeneralStepFields form={form} />
          </TabsContent>

          <TabsContent id="modal-vendite-tab-pagamento" value="pagamento">
            <SalePaymentStepFields form={form} />
          </TabsContent>

          {sale?.id && isDataStep && <RecordInfo record={sale} />}

          {isDataStep && (
            <FormModalFooter
              id="modal-btn-actions"
              onCancel={() => onOpenChange(false)}
              isSubmitting={isSubmitting}
            />
          )}
        </form>

        {sale?.id && (
          <TabsContent id="modal-vendite-tab-documenti" value="documenti">
            <SaleDocumentsManager saleId={sale.id} />
          </TabsContent>
        )}

        {sale?.id && (
          <TabsContent id="modal-vendite-tab-storico" value="storico">
            <SaleStatusHistoryTab saleId={sale.id} />
          </TabsContent>
        )}
      </Tabs>
    </ModalRegister>
  )
}

export default SaleFormModal
