import { Avatar, AvatarFallback } from '@/components/ui/display/avatar'
import { Checkbox } from '@/components/ui/form/checkbox'
import { Label } from '@/components/ui/form/label'
import { cn } from '@/shared/lib/utils'
import { getInitials } from '@/shared/utils/format/getInitials'
import type { CheckboxListItem } from '.'

interface CheckboxListRowProps {
  item: CheckboxListItem
  checked: boolean
  withAvatar: boolean
  onToggle: () => void
}

function CheckboxListRow({ item, checked, withAvatar, onToggle }: CheckboxListRowProps) {
  return (
    <Label
      className={cn(
        'flex items-center gap-3 rounded-lg px-2 py-2 text-sm transition-colors',
        item.disabled ? 'opacity-50' : 'cursor-pointer hover:bg-accent',
        checked && 'bg-accent'
      )}
    >
      <Checkbox checked={checked} disabled={item.disabled} onCheckedChange={onToggle} />

      {withAvatar && (
        <Avatar aria-hidden>
          <AvatarFallback className="bg-accent text-xs font-semibold text-amber-700">
            {getInitials(item.label)}
          </AvatarFallback>
        </Avatar>
      )}

      <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-2">
        <span className="min-w-0 flex-1 break-words leading-tight sm:truncate">{item.label}</span>

        {item.sublabel && (
          <span className="break-all text-xs text-muted-foreground sm:shrink-0">
            {item.sublabel}
          </span>
        )}
      </span>
    </Label>
  )
}

export default CheckboxListRow
