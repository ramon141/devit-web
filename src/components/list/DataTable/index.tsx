import { useIsDesktop } from '@/shared/hooks/ui/useIsDesktop'
import DataTableGrid from '@/components/list/DataTable/DataTableGrid'
import DataTableCards from '@/components/list/DataTable/DataTableCards'
import type { DataTableColumn } from '@/components/list/DataTable/types'

export type { DataTableColumn }

// Com o menu lateral aberto a tabela só cabe inteira a partir desta largura
const TABLE_MIN_WIDTH = 1280

type DataTableProps<TRow> = {
  columns: DataTableColumn<TRow>[]
  data: TRow[]
  keyExtractor: (row: TRow) => string
  isLoading?: boolean
  emptyMessage: string
  onRowClick?: (row: TRow) => void
}

function DataTable<TRow>({ isLoading = false, ...props }: DataTableProps<TRow>) {
  const isDesktop = useIsDesktop(TABLE_MIN_WIDTH)
  const Component = isDesktop ? DataTableGrid : DataTableCards

  return <Component {...props} isLoading={isLoading} />
}

export default DataTable
