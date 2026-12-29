import { HomeIcon, TriangleAlertIcon, UsersIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import StatTiles, { type StatTile } from '@/pages/crm/Marketing/components/StatTiles'
import { MAX_MATCHES, type MatchGroup } from '@/pages/crm/Marketing/hooks/matches/useCompatibleMatches'
import type { useMatchSelection } from '@/pages/crm/Marketing/hooks/matches/useMatchSelection'

interface MatchesSummaryProps {
  groups: MatchGroup[]
  isLoading: boolean
  isEmail: boolean
  isReachable: ReturnType<typeof useMatchSelection>['isReachable']
}

function MatchesSummary({ groups, isLoading, isEmail, isReachable }: MatchesSummaryProps) {
  const { t } = useTranslation('marketing')
  const matches = groups.reduce((sum, group) => sum + group.items.length + group.hidden, 0)
  const unreachable = groups.filter((group) => !group.items.every(isReachable)).length

  const stats: StatTile[] = [
    {
      label: t('matches.summary.clients'),
      value: groups.length,
      icon: UsersIcon,
      tone: 'bg-accent text-amber-700',
    },
    {
      label: t('matches.summary.matches'),
      value: matches >= MAX_MATCHES ? `${matches}+` : matches,
      icon: HomeIcon,
      tone: 'bg-emerald-100 text-emerald-700',
    },
    {
      label: t(isEmail ? 'sendCampaign.missingEmail' : 'sendCampaign.missingPhone'),
      value: unreachable,
      icon: TriangleAlertIcon,
      tone: 'bg-red-100 text-red-700',
    },
  ]

  return <StatTiles stats={stats} isLoading={isLoading} className="sm:grid-cols-3" />
}

export default MatchesSummary
