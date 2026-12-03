import type { ReactNode } from 'react'
import { Badge } from '@/components/ui/display/badge'
import { getChipColor } from '@/shared/constants/ui/chipColors'

type StatusBadgeProps = {
  // Chave do valor (ex.: "sold", "delete"): define a cor, igual em todas as telas
  value?: string | null
  children: ReactNode
}

function StatusBadge({ value, children }: StatusBadgeProps) {
  return <Badge className={getChipColor(value).badge}>{children}</Badge>
}

export { StatusBadge }
