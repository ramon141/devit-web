import { useTranslation } from 'react-i18next'
import type { Announcements, ScreenReaderInstructions } from '@dnd-kit/core'
import type { LeadWithRelations } from '@/api/generated/models'

type Column = { status: string; label: string; leads: LeadWithRelations[] }

// Textos do leitor de tela traduzidos; sem expor o UUID do lead/coluna
export function useLeadDndAccessibility(columns: Column[]) {
  const { t } = useTranslation('clientes')

  function leadName(id: string | number) {
    const lead = columns.flatMap((column) => column.leads).find((item) => item.id === String(id))

    return lead?.name ?? ''
  }

  function columnLabel(id: string | number) {
    return columns.find((column) => column.status === String(id))?.label ?? ''
  }

  const announcements: Announcements = {
    onDragStart: ({ active }) => t('leads.dnd.start', { name: leadName(active.id) }),
    onDragOver: ({ active, over }) =>
      over
        ? t('leads.dnd.over', { name: leadName(active.id), column: columnLabel(over.id) })
        : undefined,
    onDragEnd: ({ active, over }) =>
      over
        ? t('leads.dnd.end', { name: leadName(active.id), column: columnLabel(over.id) })
        : t('leads.dnd.endOutside', { name: leadName(active.id) }),
    onDragCancel: ({ active }) => t('leads.dnd.cancel', { name: leadName(active.id) }),
  }

  const screenReaderInstructions: ScreenReaderInstructions = {
    draggable: t('leads.dnd.instructions'),
  }

  return { announcements, screenReaderInstructions }
}
