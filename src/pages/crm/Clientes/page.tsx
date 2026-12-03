import { useTranslation } from 'react-i18next'
import SectionPage from '@/components/layout/page/SectionPage'
import Anagrafica from '@/pages/crm/Clientes/Anagrafica'

function ClientiPage() {
  const { t } = useTranslation('clientes')

  return (
    <SectionPage
      title={t('page.title')}
      description={t('page.description')}
    >
      <Anagrafica />
    </SectionPage>
  )
}

export default ClientiPage
