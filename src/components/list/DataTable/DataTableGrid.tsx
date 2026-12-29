import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/display/table'
import { Skeleton } from '@/components/ui/display/skeleton'
import { cn } from '@/shared/lib/utils'
import type { DataTableColumn } from '@/components/list/DataTable/types'

const SKELETON_ROWS = 5

type DataTableGridProps<TRow> = {
  columns: DataTableColumn<TRow>[]
  data: TRow[]
  keyExtractor: (row: TRow) => string
  isLoading: boolean
  emptyMessage: string
  onRowClick?: (row: TRow) => void
}

function DataTableGridRow<TRow>({
  row,
  columns,
  keyExtractor,
  onRowClick,
}: {
  row: TRow
  columns: DataTableColumn<TRow>[]
  keyExtractor: (row: TRow) => string
  onRowClick?: (row: TRow) => void
}) {
  return (
    <TableRow
      key={keyExtractor(row)}
      onClick={onRowClick ? () => onRowClick(row) : undefined}
      className={cn('border-border/60 hover:bg-muted/40', onRowClick && 'cursor-pointer hover:bg-accent')}
    >
      {columns.map((column, index) => (
        <TableCell key={index} className={cn('px-4 py-1', column.cellClassName)}>
          {column.isActions ? (
            column.cell(row)
          ) : (
            <div className="max-w-[320px] overflow-hidden truncate">
              {column.cell(row)}
            </div>
          )}
        </TableCell>
      ))}
    </TableRow>
  )
}

// Linhas de carregamento com a mesma quantidade de colunas da tabela
function DataTableGridSkeletonRows({ columnCount }: { columnCount: number }) {
  return (
    <>
      {Array.from({ length: SKELETON_ROWS }).map((_, rowIndex) => (
        <TableRow key={rowIndex}>
          {Array.from({ length: columnCount }).map((_, cellIndex) => (
            <TableCell key={cellIndex}>
              <Skeleton className="h-4 w-full" />
            </TableCell>
          ))}
        </TableRow>
      ))}
    </>
  )
}

function DataTableGrid<TRow>({
  columns,
  data,
  keyExtractor,
  isLoading,
  emptyMessage,
  onRowClick,
}: DataTableGridProps<TRow>) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <Table>
        <TableHeader className="bg-muted/40">
          <TableRow className="border-b border-border hover:bg-transparent">
            {columns.map((column, index) => (
              <TableHead
                key={index}
                className={cn(
                  'h-10 px-4 text-xs font-medium tracking-wide text-muted-foreground uppercase',
                  column.headerClassName,
                )}
              >
                {column.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody className="[&_tr:nth-child(even):not(:hover)]:bg-transparent">
          {isLoading && data.length === 0 && (
            <DataTableGridSkeletonRows columnCount={columns.length} />
          )}

          {!isLoading && data.length === 0 && (
            <TableRow>
              <TableCell colSpan={columns.length} className="py-8 text-center text-muted-foreground">
                {emptyMessage}
              </TableCell>
            </TableRow>
          )}

          {data.map((row) => (
            <DataTableGridRow
              key={keyExtractor(row)}
              row={row}
              columns={columns}
              keyExtractor={keyExtractor}
              onRowClick={onRowClick}
            />
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export default DataTableGrid
