import { useTranslation } from 'react-i18next'
import SectionPage from '@/components/layout/page/SectionPage'
import Leads from '@/pages/crm/Clientes/Leads'

function LeadsPage() {
  const { t } = useTranslation('clientes')

  return (
    <SectionPage
      title={t('leadsPage.title')}
      description={t('leadsPage.description')}
    >
      <Leads />
    </SectionPage>
  )
}

export default LeadsPage
