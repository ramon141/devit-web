import { useTranslation } from 'react-i18next'
import { formatDateTime } from '@/shared/utils/format/formatDate'
import { resolveLastChangeDate, type RecordDates } from '@/shared/utils/record/recordDates'

type RecordInfoProps = {
  record: RecordDates
}

// Bloco "Registro": quando foi criado e quando/por quem foi alterado por último
function RecordInfo({ record }: RecordInfoProps) {
  const { t } = useTranslation('common')
  const createdAuthor = record.createdBy?.fullName
  const lastChangeDate = resolveLastChangeDate(record)
  const lastChangeAuthor = record.lastChangedBy?.fullName

  const created = createdAuthor
    ? t('recordInfo.registeredBy', {
        date: formatDateTime(record.createdAt),
        author: createdAuthor,
      })
    : t('recordInfo.registeredOn', { date: formatDateTime(record.createdAt) })

  const lastChange = lastChangeAuthor
    ? t('recordInfo.lastChangeBy', {
        date: formatDateTime(lastChangeDate),
        author: lastChangeAuthor,
      })
    : t('recordInfo.lastChangeOn', { date: formatDateTime(lastChangeDate) })

  return (
    <div className="flex flex-col gap-0.5 text-xs text-muted-foreground">
      <p>{created}</p>
      {lastChangeDate && <p>{lastChange}</p>}
    </div>
  )
}

export default RecordInfo
