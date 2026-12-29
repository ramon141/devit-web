import { Skeleton } from '@/components/ui/display/skeleton'
import { cn } from '@/shared/lib/utils'
import type { DataTableColumn } from '@/components/list/DataTable/types'

const SKELETON_CARDS = 3

type DataTableCardsProps<TRow> = {
  columns: DataTableColumn<TRow>[]
  data: TRow[]
  keyExtractor: (row: TRow) => string
  isLoading: boolean
  emptyMessage: string
  onRowClick?: (row: TRow) => void
}

type DataTableCardProps<TRow> = {
  row: TRow
  titleColumn?: DataTableColumn<TRow>
  fieldColumns: DataTableColumn<TRow>[]
  actionsColumn?: DataTableColumn<TRow>
  onRowClick?: (row: TRow) => void
}

// Card de uma linha: a primeira coluna vira o título (com as ações ao lado)
// e as demais ficam numa grade compacta de rótulo pequeno + valor
function DataTableCard<TRow>({
  row,
  titleColumn,
  fieldColumns,
  actionsColumn,
  onRowClick,
}: DataTableCardProps<TRow>) {
  return (
    <div
      onClick={onRowClick ? () => onRowClick(row) : undefined}
      className={cn(
        'grid gap-3 rounded-xl border border-border bg-card p-4',
        onRowClick && 'cursor-pointer transition-colors hover:bg-accent/50'
      )}
    >
      {(titleColumn || actionsColumn) && (
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 text-base font-semibold">{titleColumn?.cell(row)}</div>

          {actionsColumn && (
            <div className="-mt-1 -mr-1 flex shrink-0 items-center gap-0.5">
              {actionsColumn.cell(row)}
            </div>
          )}
        </div>
      )}

      {fieldColumns.length > 0 && (
        <dl className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-3 border-t border-border/60 pt-3">
          {fieldColumns.map((column, index) => (
            <div key={index} className={cn('min-w-0', column.mobileFullWidth && 'col-span-2')}>
              <dt className="text-xs text-muted-foreground">{column.header}</dt>
              <dd className="mt-0.5 text-sm font-medium break-words">{column.cell(row)}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  )
}

// Cards de carregamento com o mesmo formato dos cards reais
function DataTableCardsSkeleton({ fieldCount }: { fieldCount: number }) {
  return (
    <div className="grid gap-3">
      {Array.from({ length: SKELETON_CARDS }).map((_, cardIndex) => (
        <div key={cardIndex} className="grid gap-3 rounded-xl border border-border bg-card p-4">
          <Skeleton className="h-5 w-40" />

          <div className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border/60 pt-3">
            {Array.from({ length: Math.max(fieldCount - 1, 1) }).map((_, fieldIndex) => (
              <div key={fieldIndex} className="grid gap-1.5">
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-4 w-28" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function DataTableCards<TRow>({
  columns,
  data,
  keyExtractor,
  isLoading,
  emptyMessage,
  onRowClick,
}: DataTableCardsProps<TRow>) {
  if (isLoading && data.length === 0) {
    const fieldCount = columns.filter((column) => !column.isActions).length

    return <DataTableCardsSkeleton fieldCount={fieldCount} />
  }

  if (data.length === 0) {
    return <p className="py-8 text-center text-sm text-muted-foreground">{emptyMessage}</p>
  }

  const [titleColumn, ...fieldColumns] = columns.filter((column) => !column.isActions)
  const actionsColumn = columns.find((column) => column.isActions)

  return (
    <div className="grid gap-3">
      {data.map((row) => (
        <DataTableCard
          key={keyExtractor(row)}
          row={row}
          titleColumn={titleColumn}
          fieldColumns={fieldColumns}
          actionsColumn={actionsColumn}
          onRowClick={onRowClick}
        />
      ))}
    </div>
  )
}

export default DataTableCards
