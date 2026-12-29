import { Avatar, AvatarFallback } from '@/components/ui/display/avatar'

interface PersonCellProps {
  name?: string
}

function PersonCell({ name }: PersonCellProps) {
  const initials = (name ?? '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')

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
