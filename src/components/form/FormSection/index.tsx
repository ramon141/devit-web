import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/shared/lib/utils'

type FormSectionProps = {
  icon: LucideIcon
  title: string
  children: ReactNode
  className?: string
}

// Bloco de formulário com cabeçalho (ícone + título) e grid de 2 colunas nos campos
function FormSection({ icon: Icon, title, children, className }: FormSectionProps) {
  return (
    <section className={cn('@container grid gap-4 rounded-xl border border-border/70 p-4', className)}>
      <div className="flex items-center gap-2.5">
        <span className="flex size-8 items-center justify-center rounded-lg bg-primary/20 text-amber-700">
          <Icon className="size-4" />
        </span>

        <h3 className="text-sm font-semibold">{title}</h3>
      </div>

      <div className="grid gap-4 @md:grid-cols-2">{children}</div>
    </section>
  )
}

export default FormSection
