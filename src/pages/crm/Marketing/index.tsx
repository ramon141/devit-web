import { useTranslation } from 'react-i18next'
import { useParams } from 'react-router'
import AppLayout from '@/components/layout/shell/AppLayout'
import JoyrideWrapper from '@/components/feedback/JoyrideWrapper'
import TourFab from '@/components/feedback/TourFab'
import { useMarketingTour } from '@/pages/crm/Marketing/hooks/useMarketingTour'
import DashboardSection from '@/pages/crm/Marketing/components/DashboardSection'
import CompatibiliTab from '@/pages/crm/Marketing/components/matches/CompatibiliTab'
import SendCampagnaTab from '@/pages/crm/Marketing/components/campaigns/SendCampagnaTab'
import ModelliTab from '@/pages/crm/Marketing/components/templates/ModelliTab'
import RimozioniTab from '@/pages/crm/Marketing/components/optout/RimozioniTab'
import StoricoTab from '@/pages/crm/Marketing/components/campaigns/StoricoTab'

// Cada seção é um subitem de Marketing na sidebar; a chave é o trecho final da URL
const SECTIONS = {
  dashboard: DashboardSection,
  invia: SendCampagnaTab,
  compativeis: CompatibiliTab,
  storico: StoricoTab,
  modelli: ModelliTab,
  rimozioni: RimozioniTab,
}

function isSection(value: string): value is keyof typeof SECTIONS {
  return value in SECTIONS
}

function Marketing() {
  const { t } = useTranslation('marketing')
  const { section = '' } = useParams()
  const sectionKey = isSection(section) ? section : 'dashboard'
  const Section = SECTIONS[sectionKey]
  const { run, stepIndex, tourKey, steps, handleJoyrideCallback, startTour } = useMarketingTour()

  return (
    <AppLayout
      title={t(`sections.${sectionKey}.title`)}
      description={t(`sections.${sectionKey}.description`)}
    >
      <JoyrideWrapper
        steps={steps}
        run={run}
        stepIndex={stepIndex}
        tourKey={tourKey}
        onEvent={handleJoyrideCallback}
      />
      <TourFab onClick={startTour} />

      <Section />
    </AppLayout>
  )
}

export default Marketing
