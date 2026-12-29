import type { LucideIcon } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/display/card'
import { Skeleton } from '@/components/ui/display/skeleton'
import { cn } from '@/shared/lib/utils'

export type StatTile = {
  label: string
  value: string | number
  icon: LucideIcon
  tone: string
}

interface StatTilesProps {
  stats: StatTile[]
  isLoading: boolean
  className?: string
}

function StatTiles({ stats, isLoading, className }: StatTilesProps) {
  return (
    <div className={cn('grid gap-4', className)}>
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardContent className="@container">
            <div className="flex flex-col items-start gap-2 @[11rem]:flex-row @[11rem]:items-center @[11rem]:gap-3">
              <span
                className={cn(
                  'flex size-11 shrink-0 items-center justify-center rounded-xl',
                  stat.tone
                )}
              >
                <stat.icon className="size-5" />
              </span>

              <div className="min-w-0">
                <p className="break-words text-xs leading-tight text-muted-foreground">{stat.label}</p>

                {isLoading ? (
                  <Skeleton className="h-7 w-12" />
                ) : (
                  <p className="text-2xl font-semibold">{stat.value}</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

export default StatTiles
