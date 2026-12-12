import type { ReactNode } from 'react'

type StepSectionProps = {
  number: number
  title: string
  hint: string
  children: ReactNode
}

function StepSection({ number, title, hint, children }: StepSectionProps) {
  return (
    <section className="mb-6">
      <div className="mb-3 flex items-start gap-3">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
          {number}
        </span>

        <div>
          <h3 className="text-sm font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground">{hint}</p>
        </div>
      </div>

      {children}
    </section>
  )
}

export default StepSection
