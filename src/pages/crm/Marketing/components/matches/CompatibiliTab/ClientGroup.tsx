import { useState } from 'react'
import type { LeadPropertyWithRelations } from '@/api/generated/models'
import { Checkbox } from '@/components/ui/form/checkbox'
import type { MatchGroup } from '@/pages/crm/Marketing/hooks/matches/useCompatibleMatches'
import AddLeadContact from '@/pages/crm/Marketing/components/matches/AddLeadContact'
import ClientGroupHeader from './ClientGroupHeader'
import ClientMatches from './ClientMatches'
import MatchScore from './MatchScore'

type ClientGroupProps = {
  group: MatchGroup
  isEmail: boolean
  selected: string[]
  reachable: boolean
  onToggle: (id: string) => void
  onToggleGroup: (items: LeadPropertyWithRelations[]) => void
}

function ClientGroup(props: ClientGroupProps) {
  const { group, isEmail, selected, reachable, onToggle, onToggleGroup } = props
  const [isOpen, setIsOpen] = useState(false)
  const count = group.items.filter((match) => selected.includes(match.id ?? '')).length
  const total = group.items.length
  const best = group.items[0]

  return (
    <div
      className={`rounded-xl border bg-card transition-shadow hover:shadow-md
        ${count > 0 ? 'border-primary' : ''}`}
    >
      <div className="flex flex-wrap items-center gap-3 p-3">
        <Checkbox
          aria-label={group.name}
          disabled={!reachable}
          checked={reachable && count === total}
          indeterminate={reachable && count > 0 && count < total}
          onCheckedChange={() => onToggleGroup(group.items)}
        />
        <ClientGroupHeader
          {...{ count, total, isOpen, reachable, isEmail }}
          name={group.name}
          onClick={() => setIsOpen((current) => !current)}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 px-3 pb-3">
        {best?.matchTotal != null && (
          <MatchScore score={best.matchScore ?? 0} total={best.matchTotal} />
        )}

        {!reachable && (
          <div className="ml-auto">
            <AddLeadContact leadId={group.leadId} isEmail={isEmail} />
          </div>
        )}
      </div>

      <ClientMatches {...{ group, isOpen, selected, reachable, onToggle }} />
    </div>
  )
}

export default ClientGroup
