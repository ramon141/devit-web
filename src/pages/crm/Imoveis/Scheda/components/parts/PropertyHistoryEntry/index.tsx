import { useTranslation } from 'react-i18next'
import { formatHistoryValue } from '@/pages/crm/Imoveis/Scheda/utils/historyLabels'
import type { PropertyHistoryControllerHistory200ItemsItem } from '@/api/generated/models/propertyHistoryControllerHistory200ItemsItem'

type HistoryEntryProps = {
  item: PropertyHistoryControllerHistory200ItemsItem
}

export function HistoryEntry({ item }: HistoryEntryProps) {
  const { t, i18n } = useTranslation('imoveis')

  // Campos técnicos (identificadores sem nome amigável) não dizem nada ao usuário
  const visibleChanges = item.changes.filter(
    (change) =>
      !change.field.endsWith('Id') ||
      i18n.exists(`imoveis:scheda.storicoTab.fields.${change.field}`),
  )
  const author = item.user?.name ?? t('scheda.storicoTab.unknownOrigin')

  return (
    <div className="rounded-lg bg-card px-3 py-2 ring-1 ring-border">
      <p className="text-sm font-medium">
        {t(`scheda.storicoTab.categories.${item.category}`)} · {t(`scheda.storicoTab.actions.${item.action}`)}
      </p>
      <p className="text-xs text-muted-foreground">
        {item.occurredAtLocal} · {author} · {t(`scheda.storicoTab.sources.${item.source}`)}
      </p>
      {visibleChanges.map((change) => (
        <p key={change.field} className="text-sm">
          <span className="text-muted-foreground">{t(`scheda.storicoTab.fields.${change.field}`, change.field)}:</span>{' '}
          {formatHistoryValue(t, change.field, change.previous)} →{' '}
          {formatHistoryValue(t, change.field, change.new)}
        </p>
      ))}
      {item.reason && <p className="text-xs text-muted-foreground">{item.reason}</p>}
    </div>
  )
}
