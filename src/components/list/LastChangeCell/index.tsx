import BrokerChip from '@/components/fields/BrokerChip'
import { formatDateShort } from '@/shared/utils/format/formatDate'
import { resolveLastChangeDate, type RecordDates } from '@/shared/utils/record/recordDates'

type LastChangeCellProps = {
  record: RecordDates
}

// Célula de tabela: data e hora (DD/MM/YY HH:mm) e, abaixo, o usuário (chip na cor dele) da última alteração
function LastChangeCell({ record }: LastChangeCellProps) {
  const author = record.lastChangedBy

  return (
    <div className="flex flex-col">
      <span>{formatDateShort(resolveLastChangeDate(record))}</span>
      {author && <BrokerChip broker={author} className="mt-0.5 w-fit" />}
    </div>
  )
}

export default LastChangeCell
