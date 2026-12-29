import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PlusIcon } from 'lucide-react'
import { Button } from '@/components/ui/display/button'
import { useOptOutList } from '@/pages/crm/Marketing/hooks/optout/useOptOutList'
import OptOutTable from '@/pages/crm/Marketing/components/optout/OptOutTable'
import OptOutSummary from '@/pages/crm/Marketing/components/optout/OptOutSummary'
import OptOutFormModal from '@/pages/crm/Marketing/components/optout/OptOutFormModal'

// Sub-aba RIMOZIONI: opt-out de comunicações. Sem link de auto-descadastro
// ainda — criação manual pelo admin, conforme diretiva do W3-F4.
function RimozioniTab() {
  const { t } = useTranslation('marketing')
  const { optOuts, isLoading } = useOptOutList()
  const [open, setOpen] = useState(false)

  return (
    <div className="grid gap-4">
      <OptOutSummary optOuts={optOuts} isLoading={isLoading} />

      <div className="flex justify-end">
        <Button onClick={() => setOpen(true)} className="gap-1.5">
          <PlusIcon className="size-4" />
          {t('rimozioniTab.newLabel')}
        </Button>
      </div>

      <OptOutTable optOuts={optOuts} isLoading={isLoading} />

      <OptOutFormModal open={open} onOpenChange={setOpen} />
    </div>
  )
}

export default RimozioniTab
