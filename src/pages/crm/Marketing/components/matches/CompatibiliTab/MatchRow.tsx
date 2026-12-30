import type { LeadPropertyWithRelations } from '@/api/generated/models'
import { Checkbox } from '@/components/ui/form/checkbox'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/overlay/tooltip'
import MatchScore from './MatchScore'

type MatchRowProps = {
  match: LeadPropertyWithRelations
  checked: boolean
  disabled: boolean
  onToggle: () => void
}

function MatchRow({ match, checked, disabled, onToggle }: MatchRowProps) {
  return (
    <li>
      <label
        className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 transition-colors
          ${checked ? 'bg-accent' : 'hover:bg-accent'}`}
      >
        <Checkbox disabled={disabled} checked={checked} onCheckedChange={onToggle} />

        <span className="shrink-0 rounded-md border bg-card px-2 py-0.5 text-xs font-semibold">
          {match.property?.code}
        </span>

        <Tooltip>
          <TooltipTrigger render={<span className="min-w-0 flex-1 truncate text-sm" />}>
            {match.property?.title}
          </TooltipTrigger>
          <TooltipContent>{match.property?.title}</TooltipContent>
        </Tooltip>

        {match.matchTotal != null && (
          <MatchScore score={match.matchScore ?? 0} total={match.matchTotal} />
        )}
      </label>
    </li>
  )
}

export default MatchRow
