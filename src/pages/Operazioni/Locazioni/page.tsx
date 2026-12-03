import { useTranslation } from 'react-i18next'
import SectionPage from '@/components/layout/page/SectionPage'
import Locazioni from '@/pages/Operazioni/Locazioni'

function LocazioniPage() {
  const { t } = useTranslation('operazioni')

  return (
    <SectionPage
      title={t('locazioni.page.title')}
      description={t('locazioni.page.description')}
    >
      <Locazioni />
    </SectionPage>
  )
}

export default LocazioniPage
