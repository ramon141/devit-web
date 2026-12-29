import { useTranslation } from 'react-i18next'
import type { TFunction } from 'i18next'
import type { Step } from 'react-joyride'
import { useTour } from '@/shared/hooks/tour/useTour'

const STEP_KEYS = ['title', 'dashboardTab', 'inviaTab', 'storicoTab', 'modelliTab', 'rimozioniTab'] as const
// Os passos das seções apontam para os subitens da sidebar
const STEP_TARGETS = [
  '#page-section-title',
  'nav a[href$="/marketing"]',
  'nav a[href$="/marketing/invia"]',
  'nav a[href$="/marketing/storico"]',
  'nav a[href$="/marketing/modelli"]',
  'nav a[href$="/marketing/rimozioni"]',
] as const

function buildSteps(t: TFunction<'marketing'>): Step[] {
  return STEP_TARGETS.map((target, index) => ({
    target,
    title: t(`tour.${STEP_KEYS[index]}.title`),
    content: t(`tour.${STEP_KEYS[index]}.content`),
    placement: (index === 0 ? 'bottom' : 'right') as Step['placement'],
  }))
}

export function useMarketingTour() {
  const { t } = useTranslation('marketing')
  return useTour({ steps: buildSteps(t), onlyExistingTargets: true })
}
