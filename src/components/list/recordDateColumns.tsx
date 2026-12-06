import type { TFunction } from 'i18next'
import type { DataTableColumn } from '@/components/list/DataTable'
import LastChangeCell from '@/components/list/LastChangeCell'
import { formatDateTime } from '@/shared/utils/format/formatDate'
import type { RecordDates } from '@/shared/utils/record/recordDates'

// Colunas padrão "Cadastrado em" / "Última alteração", iguais em todas as listas
export function buildRecordDateColumns<TRow extends RecordDates>(
  t: TFunction
): DataTableColumn<TRow>[] {
  return [
    {
      header: t('common:recordInfo.createdAt'),
      cell: (row) => formatDateTime(row.createdAt),
    },
    {
      header: t('common:recordInfo.lastChange'),
      cell: (row) => <LastChangeCell record={row} />,
    },
  ]
}
