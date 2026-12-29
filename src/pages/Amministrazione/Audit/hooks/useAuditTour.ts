import { useTranslation } from 'react-i18next'
import type { Step } from 'react-joyride'
import { useTour } from '@/shared/hooks/tour/useTour'

export function useAuditTour() {
  const { t } = useTranslation('amministrazione')

  const steps: Step[] = [
    {
      target: '#page-section-title',
      title: t('tour.audit.title.title'),
      content: t('tour.audit.title.content'),
      placement: 'bottom',
    },
    {
      target: '#audit-filters',
      title: t('tour.audit.filters.title'),
      content: t('tour.audit.filters.content'),
      placement: 'bottom',
    },
    {
      target: '#audit-table',
      title: t('tour.audit.table.title'),
      content: t('tour.audit.table.content'),
      placement: 'top',
    },
  ]

  return useTour({ steps })
}
