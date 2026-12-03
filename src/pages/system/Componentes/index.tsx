import { useTranslation } from 'react-i18next'
import { AppLayout } from '@/components/layout'
import LayoutSection from '@/pages/system/Componentes/components/layout/LayoutSection'
import ButtonsSection from '@/pages/system/Componentes/components/actions/ButtonsSection'
import InputsSection from '@/pages/system/Componentes/components/inputs/InputsSection'
import SelectSection from '@/pages/system/Componentes/components/inputs/SelectSection'
import SearchableSelectSection from '@/pages/system/Componentes/components/inputs/SearchableSelectSection'
import InputMoneySection from '@/pages/system/Componentes/components/inputs/InputMoneySection'
import FileUploadSection from '@/pages/system/Componentes/components/actions/FileUploadSection'
import FormSection from '@/pages/system/Componentes/components/inputs/FormSection'
import ConfirmPopupSection from '@/pages/system/Componentes/components/actions/ConfirmPopupSection'
import TableSection from '@/pages/system/Componentes/components/layout/TableSection'

function Componentes() {
  const { t } = useTranslation('componentes')

  return (
    <AppLayout
      title={t('page.title')}
      description={t('page.description')}
    >
      <div className="grid gap-4">
        <LayoutSection />
        <ButtonsSection />
        <InputsSection />
        <SelectSection />
        <SearchableSelectSection />
        <InputMoneySection />
        <FileUploadSection />
        <FormSection />
        <ConfirmPopupSection />
        <TableSection />
      </div>
    </AppLayout>
  )
}

export default Componentes
