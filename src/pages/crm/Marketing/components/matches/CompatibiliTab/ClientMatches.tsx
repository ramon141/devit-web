import { useTranslation } from 'react-i18next'
import type { MatchGroup } from '@/pages/crm/Marketing/hooks/matches/useCompatibleMatches'
import MatchRow from './MatchRow'

type ClientMatchesProps = {
  group: MatchGroup
  isOpen: boolean
  selected: string[]
  reachable: boolean
  onToggle: (id: string) => void
}

function ClientMatches({ group, isOpen, selected, reachable, onToggle }: ClientMatchesProps) {
  const { t } = useTranslation('marketing')

  return (
    <div
      className={`grid transition-[grid-template-rows] duration-300
        ${isOpen ? 'grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'}`}
    >
      <div className="overflow-hidden">
        <ul className="grid grid-cols-1 gap-1 border-t p-2">
          {group.items.map((match) => (
            <MatchRow
              key={match.id}
              match={match}
              disabled={!reachable}
              checked={reachable && selected.includes(match.id ?? '')}
              onToggle={() => onToggle(match.id ?? '')}
            />
          ))}
        </ul>

        {group.hidden > 0 && (
          <p className="px-5 pb-3 text-xs text-muted-foreground">
            {t('matches.hiddenCount', { count: group.hidden })}
          </p>
        )}
      </div>
    </div>
  )
}

export default ClientMatches
