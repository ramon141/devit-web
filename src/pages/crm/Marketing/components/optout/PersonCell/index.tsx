import { Avatar, AvatarFallback } from '@/components/ui/display/avatar'
import { getInitials } from '@/shared/utils/format/getInitials'

interface PersonCellProps {
  name?: string
}

function PersonCell({ name }: PersonCellProps) {
  const initials = name ? getInitials(name) : ''

  return (
    <span className="flex items-center gap-3">
      <Avatar>
        <AvatarFallback className="bg-accent text-xs font-semibold text-amber-700">
          {initials || '—'}
        </AvatarFallback>
      </Avatar>

      <span className="font-medium">{name ?? '—'}</span>
    </span>
  )
}

export default PersonCell
