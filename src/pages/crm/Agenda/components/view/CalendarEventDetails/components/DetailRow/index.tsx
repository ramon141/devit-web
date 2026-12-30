import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

type DetailRowProps = {
  icon: LucideIcon
  label: string
  children: ReactNode
}

// Linha com ícone, rótulo pequeno e o valor logo abaixo
function DetailRow({ icon: Icon, label, children }: DetailRowProps) {
  return (
    <div className="flex items-start gap-3 text-sm">
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-muted">
        <Icon className="size-4" />
      </span>

      <div className="grid min-w-0 gap-0.5">
        <span className="text-xs text-muted-foreground">{label}</span>
        {children}
      </div>
    </div>
  )
}

export default DetailRow
