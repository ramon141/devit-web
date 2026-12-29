import { SparklesIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Skeleton } from '@/components/ui/display/skeleton'
import type { MatchGroup } from '@/pages/crm/Marketing/hooks/matches/useCompatibleMatches'
import type { useMatchSelection } from '@/pages/crm/Marketing/hooks/matches/useMatchSelection'
import ClientGroup from './ClientGroup'

type MatchesListProps = {
  groups: MatchGroup[]
  isLoading: boolean
  isEmail: boolean
  selection: ReturnType<typeof useMatchSelection>
}

function MatchesList({ groups, isLoading, isEmail, selection }: MatchesListProps) {
  const { t } = useTranslation('marketing')

  if (isLoading) {
    return [0, 1, 2].map((key) => <Skeleton key={key} className="h-16 rounded-xl" />)
  }

  if (groups.length === 0) {
    return (
      <div className="grid justify-items-center gap-2 rounded-xl border border-dashed bg-card p-10">
        <SparklesIcon className="size-6 text-muted-foreground" />
        <p className="text-center text-sm text-muted-foreground">{t('matches.empty')}</p>
      </div>
    )
  }

  return groups.map((group) => (
    <ClientGroup
      key={group.leadId}
      group={group}
      isEmail={isEmail}
      selected={selection.selected}
      reachable={group.items.every(selection.isReachable)}
      onToggle={selection.toggle}
      onToggleGroup={selection.toggleGroup}
    />
  ))
}

export default MatchesList
