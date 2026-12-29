import type { ReactNode } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/display/card'

interface StepCardProps {
  step: number
  title: string
  className?: string
  children: ReactNode
}

function StepCard({ step, title, className, children }: StepCardProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <span
            className="flex size-8 items-center justify-center rounded-full
              bg-primary text-sm font-semibold text-primary-foreground"
          >
            {step}
          </span>
          {title}
        </CardTitle>
      </CardHeader>

      <CardContent className="grid content-start gap-4">{children}</CardContent>
    </Card>
  )
}

export default StepCard
