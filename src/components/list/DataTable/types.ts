import type { ReactNode } from 'react'

export type DataTableColumn<TRow> = {
  header: ReactNode
  cell: (row: TRow) => ReactNode
  headerClassName?: string
  cellClassName?: string
  isActions?: boolean
  // No card do celular, ocupa a linha inteira (útil para textos longos, como e-mail)
  mobileFullWidth?: boolean
}
