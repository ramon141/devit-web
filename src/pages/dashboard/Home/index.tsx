import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import AppLayout from '@/components/layout/shell/AppLayout'
import JoyrideWrapper from '@/components/feedback/JoyrideWrapper'
import TourFab from '@/components/feedback/TourFab'
import { useHomeTour } from '@/pages/dashboard/Home/hooks/useHomeTour'
import { useDashboardWidgets } from '@/pages/dashboard/Home/hooks/useDashboardWidgets'
import HomeWidgets from '@/pages/dashboard/Home/components/widgets/HomeWidgets'
import WidgetSelectionFab from '@/pages/dashboard/Home/components/widgets/WidgetSelectionFab'
import WidgetSelectionModal from '@/pages/dashboard/Home/components/widgets/WidgetSelectionModal'
import DashboardWindowSelect from '@/pages/dashboard/Home/components/widgets/DashboardWindowSelect'

const DORMANT_DAYS_KEY = 'dashboard.dormantDays'
const DEFAULT_DORMANT_DAYS = 180

function readDormantDays(): number {
  try {
    return Number(localStorage.getItem(DORMANT_DAYS_KEY)) || DEFAULT_DORMANT_DAYS
  } catch {
    return DEFAULT_DORMANT_DAYS
  }
}

function Home() {
  const { t } = useTranslation('home')
  const [dormantDays, setDormantDays] = useState(readDormantDays)
  const { run, stepIndex, tourKey, steps, handleJoyrideCallback, startTour } = useHomeTour()
  const { layout, inactiveWidgets, addWidget, removeWidget, updateWidget, resizeWidget, getWidth } = useDashboardWidgets()
  const [widgetModalOpen, setWidgetModalOpen] = useState(false)

  function handleWindowChange(days: number) {
    setDormantDays(days)
    try {
      localStorage.setItem(DORMANT_DAYS_KEY, String(days))
    } catch {
      // localStorage indisponível — mantém só em memória
    }
  }

  return (
    <AppLayout
      title={t('page.title')}
      description={t('page.description')}
    >
      <JoyrideWrapper
        steps={steps}
        run={run}
        stepIndex={stepIndex}
        tourKey={tourKey}
        onEvent={handleJoyrideCallback}
      />
      <TourFab onClick={startTour} />
      <WidgetSelectionFab onClick={() => setWidgetModalOpen(true)} />

      <WidgetSelectionModal
        open={widgetModalOpen}
        onOpenChange={setWidgetModalOpen}
        inactiveWidgets={inactiveWidgets}
        onAddWidget={addWidget}
      />

      <div id="home-window-select" className="mb-4 flex justify-end">
        <DashboardWindowSelect value={dormantDays} onChange={handleWindowChange} />
      </div>

      <HomeWidgets
        layout={layout}
        dormantDays={dormantDays}
        getWidth={getWidth}
        onResize={resizeWidget}
        onRemove={removeWidget}
        onChange={updateWidget}
      />

      {/* Folga no celular para os botões flutuantes não cobrirem o último cartão */}
      <div aria-hidden className="h-16 shrink-0 lg:hidden" />
    </AppLayout>
  )
}

export default Home
