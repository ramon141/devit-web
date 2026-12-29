import { CalendarPlusIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import ListToolbar from '@/components/list/ListToolbar'
import AgendaFilters from '@/pages/crm/Agenda/components/view/AgendaFilters'
import type { CalendarEventFilters } from '@/pages/crm/Agenda/hooks/useCalendarEventList'

type AgendaHeaderProps = {
  filters: CalendarEventFilters
  onChange: (filters: CalendarEventFilters) => void
  onGoToDate: (date: string) => void
  onClearDate: () => void
  onNewClick: () => void
}

// Cabeçalho da agenda: busca por título, novo compromisso e filtros
function AgendaHeader({ onNewClick, ...filterProps }: AgendaHeaderProps) {
  const { t } = useTranslation('agenda')
  const { filters, onChange } = filterProps

  return (
    <ListToolbar
      search={filters.search}
      onSearchChange={(search) => onChange({ ...filters, search })}
      searchPlaceholder={t('filters.searchPlaceholder')}
      searchWrapperId="agenda-search-filter"
      onNewClick={onNewClick}
      newLabel={t('page.newLabel')}
      newIcon={CalendarPlusIcon}
      newButtonId="agenda-new-btn"
      filters={<AgendaFilters {...filterProps} />}
    />
  )
}

export default AgendaHeader
