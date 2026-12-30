import { useState } from 'react'
import dayjs from 'dayjs'
import { useCalendarEventControllerFind } from '@/api/generated/api'
import { CalendarEventType } from '@/api/generated/models'
import type { CalendarEventWithRelations } from '@/api/generated/models'
import { UserInfo } from '@/app/auth'
import { KEEP_PREVIOUS_DATA } from '@/shared/constants/ui/queryOptions'
import { toLikePattern } from '@/shared/utils/text/toLikePattern'

const VISIBLE_USER_IDS_KEY = 'agenda.visibleUserIds'

function loadVisibleUserIds(): string[] {
  try {
    const stored = localStorage.getItem(VISIBLE_USER_IDS_KEY)
    if (stored) return JSON.parse(stored)
  } catch {
    // localStorage indisponível — mantém só em memória
  }

  const currentUserId = UserInfo.getUserId()
  return currentUserId ? [currentUserId] : []
}

function saveVisibleUserIds(ids: string[]) {
  try {
    localStorage.setItem(VISIBLE_USER_IDS_KEY, JSON.stringify(ids))
  } catch {
    // localStorage indisponível — segue sem persistir
  }
}

type DateRange = {
  start: string
  end: string
}

export type CalendarEventFilters = {
  type: string
  onlyCalls: boolean
  search: string
  visibleUserIds: string[]
}

export const emptyCalendarEventFilters: CalendarEventFilters = {
  type: '',
  onlyCalls: false,
  search: '',
  visibleUserIds: [],
}

// referência fixa: um [] novo a cada render faria o FullCalendar recriar os eventos
const EMPTY_EVENTS: CalendarEventWithRelations[] = []

const CALL_TYPES = [CalendarEventType.call_scheduled, CalendarEventType.call_completed]

const defaultRange: DateRange = {
  start: dayjs().startOf('month').toISOString(),
  end: dayjs().endOf('month').toISOString(),
}

function buildWhere(range: DateRange, filters: CalendarEventFilters) {
  const conditions: Record<string, unknown>[] = [
    { startAt: { between: [range.start, range.end] } },
  ]

  if (filters.onlyCalls) {
    conditions.push({ type: { inq: CALL_TYPES } })
  } else if (filters.type) {
    conditions.push({ type: filters.type })
  }

  if (filters.search) {
    conditions.push({ title: { ilike: toLikePattern(filters.search) } })
  }

  if (filters.visibleUserIds.length) {
    // eventos com created_by_id NULL (criador removido) ficavam
    // escondidos pra sempre — o filtro `inq` exclui NULL por padrão
    conditions.push({
      or: [{ createdById: { inq: filters.visibleUserIds } }, { createdById: null }],
    })
  }

  return { and: conditions }
}

export function useCalendarEventList() {
  const [range, setRange] = useState<DateRange>(defaultRange)
  const [filters, setFiltersState] = useState<CalendarEventFilters>({
    ...emptyCalendarEventFilters,
    visibleUserIds: loadVisibleUserIds(),
  })

  function setFilters(next: CalendarEventFilters) {
    if (next.visibleUserIds !== filters.visibleUserIds) {
      saveVisibleUserIds(next.visibleUserIds)
    }
    setFiltersState(next)
  }

  const { data: events, isLoading } = useCalendarEventControllerFind({
    filter: {
      where: buildWhere(range, filters),
      order: ['startAt ASC'],
      include: ['lead', 'owner', 'createdBy', 'broker'],
    },
  }, KEEP_PREVIOUS_DATA)

  return {
    events: events ?? EMPTY_EVENTS,
    isLoading,
    setRange,
    filters,
    setFilters,
  }
}
