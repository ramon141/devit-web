import type { CSSProperties } from 'react'
import type { Property, PropertyWithRelations, User } from '@/api/generated/models'
import { formatBroker } from '@/shared/utils/format/formatBroker'
import { cn } from '@/shared/lib/utils'

type BrokerChipProps = {
  broker?: Pick<User, 'fullName' | 'brokerCode' | 'calendarColor'> | null
  className?: string
}

const TINT_PERCENT = 16
const BORDER_PERCENT = 45

// Chip do corretor na cor dele (calendarColor); sem cor definida usa o estilo neutro
function BrokerChip({ broker, className }: BrokerChipProps) {
  if (!broker) return <span>{formatBroker(broker)}</span>

  const color = broker.calendarColor || undefined
  const style: CSSProperties | undefined = color
    ? {
        backgroundColor: `color-mix(in srgb, ${color} ${TINT_PERCENT}%, transparent)`,
        borderColor: `color-mix(in srgb, ${color} ${BORDER_PERCENT}%, transparent)`,
      }
    : undefined

  return (
    <span
      style={style}
      className={cn(
        'inline-flex max-w-full items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-medium text-foreground',
        !color && 'border-dashed border-muted-foreground/40 bg-muted',
        className
      )}
    >
      <span
        className="size-2 shrink-0 rounded-full"
        style={color ? { backgroundColor: color } : undefined}
      />
      <span className="truncate">{formatBroker(broker)}</span>
    </span>
  )
}

// Propostas, vendas e locações trazem o imóvel com o corretor responsável já carregado
export function PropertyBrokerChip({ property, className }: { property?: Property | null; className?: string }) {
  return <BrokerChip broker={(property as PropertyWithRelations | undefined)?.responsibleBroker} className={className} />
}

export default BrokerChip
