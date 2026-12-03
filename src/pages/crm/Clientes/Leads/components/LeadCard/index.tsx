import { ACTION_COLORS } from '@/shared/lib/actionColors'
import { PencilIcon, Trash2Icon } from 'lucide-react'
import { useDraggable } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import { Button } from '@/components/ui/display/button'
import { cn } from '@/shared/lib/utils'
import type { LeadWithRelations } from '@/api/generated/models'
import { leadStatusColors } from '@/pages/crm/Clientes/Leads/schemas/leadSchema'
import LeadCriteriaSummary from '@/pages/crm/Clientes/Leads/components/matches/LeadCriteriaSummary'

type LeadCardProps = {
  lead: LeadWithRelations
  onEdit: (lead: LeadWithRelations) => void
  onDelete: (lead: LeadWithRelations) => void
  isOverlay?: boolean
}

function LeadCard({ lead, onEdit, onDelete, isOverlay = false }: LeadCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: lead.id ?? '',
    disabled: isOverlay,
  })

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.4 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={cn(
        'grid touch-none gap-2 rounded-lg border-l-4 bg-card p-3 ring-1 ring-border transition-shadow',
        lead.status && leadStatusColors[lead.status].border,
        isOverlay ? 'cursor-grabbing shadow-lg' : 'cursor-grab hover:shadow-md'
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="line-clamp-2 min-w-0 break-words text-sm font-medium">{lead.name}</p>
        <div className="flex shrink-0">
          <Button variant="ghost" size="icon-xs" onClick={() => onEdit(lead)}>
            <PencilIcon className="size-3.5" color={ACTION_COLORS.edit} />
          </Button>
          <Button variant="ghost" size="icon-xs" onClick={() => onDelete(lead)}>
            <Trash2Icon className="size-3.5" color={ACTION_COLORS.delete} />
          </Button>
        </div>
      </div>

      {lead.phone && <p className="text-xs text-muted-foreground">{lead.phone}</p>}
      {lead.email && <p className="text-xs text-muted-foreground">{lead.email}</p>}

      <LeadCriteriaSummary lead={lead} />
    </div>
  )
}

export default LeadCard
