import type { LucideIcon } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/display/card'
import { Skeleton } from '@/components/ui/display/skeleton'

type StatCardProps = {
  title: string
  value: number
  icon: LucideIcon
  tone: string
  isLoading: boolean
}

// Card de indicador: só o valor vira skeleton, o título continua visível
function StatCard({ title, value, icon: Icon, tone, isLoading }: StatCardProps) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4">
        <span className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${tone}`}>
          <Icon className="size-5" />
        </span>

        <div className="min-w-0">
          <p className="truncate text-sm text-muted-foreground">{title}</p>

          {isLoading ? (
            <Skeleton className="h-9 w-16" />
          ) : (
            <p className="text-3xl font-semibold tabular-nums">{value}</p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export default StatCard
