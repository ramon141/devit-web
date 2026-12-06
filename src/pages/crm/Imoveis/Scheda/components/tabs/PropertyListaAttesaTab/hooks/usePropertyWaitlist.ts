import { useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import type { AxiosError } from 'axios'
import {
  getPropertyWaitlistControllerListQueryKey,
  usePropertyWaitlistControllerCreate,
  usePropertyWaitlistControllerList,
  usePropertyWaitlistControllerNotify,
  usePropertyWaitlistControllerRemove,
  usePropertyWaitlistControllerUpdate,
} from '@/api/generated/api'
import { usePromisePopup } from '@/app/contexts/PromisePopupContext'
import { getErrorMessageFromRequest, type ApiErrorResponse } from '@/shared/utils/errors/getErrorMessageFromRequest'
import type { WaitlistSubjectRef } from '../types'

type ApiError = AxiosError<ApiErrorResponse>
type Action = 'Add' | 'Remove' | 'Notify' | 'Move' | 'Note'

export function usePropertyWaitlist(propertyId: string) {
  const { t } = useTranslation('imoveis')
  const queryClient = useQueryClient()
  const { promisePopup } = usePromisePopup()

  const { data, isLoading } = usePropertyWaitlistControllerList(propertyId, {
    query: { enabled: !!propertyId },
  })
  const { mutateAsync: createEntry } = usePropertyWaitlistControllerCreate()
  const { mutateAsync: updateEntry } = usePropertyWaitlistControllerUpdate()
  const { mutateAsync: removeEntry } = usePropertyWaitlistControllerRemove()
  const { mutateAsync: notifyEntry } = usePropertyWaitlistControllerNotify()

  function invalidate() {
    queryClient.invalidateQueries({ queryKey: getPropertyWaitlistControllerListQueryKey(propertyId) })
  }

  // Toda ação usa o mesmo ciclo: aviso pendente, sucesso (recarrega a fila) ou erro do servidor
  function run(promise: Promise<unknown>, action: Action, onDone?: () => void) {
    const key = `scheda.waitlistTab.`

    promisePopup(promise, {
      pending: t(`${key}pending${action}`),
      success: () => {
        invalidate()
        onDone?.()
        return t(`${key}success${action}`)
      },
      error: (error: ApiError) => getErrorMessageFromRequest(error, t(`${key}error${action}`)),
    })
  }

  function add(subject: WaitlistSubjectRef, notes: string, onDone: () => void) {
    const body = subject.kind === 'lead' ? { leadId: subject.id } : { personId: subject.id }

    run(createEntry({ id: propertyId, data: { ...body, notes: notes.trim() || undefined } }), 'Add', onDone)
  }

  function remove(entryId: string) {
    run(removeEntry({ id: propertyId, entryId }), 'Remove')
  }

  function notify(entryId: string) {
    run(notifyEntry({ id: propertyId, entryId }), 'Notify')
  }

  function move(entryId: string, position: number) {
    run(updateEntry({ id: propertyId, entryId, data: { position } }), 'Move')
  }

  function saveNote(entryId: string, notes: string, onDone: () => void) {
    run(updateEntry({ id: propertyId, entryId, data: { notes: notes.trim() || null } }), 'Note', onDone)
  }

  return { entries: data ?? [], isLoading, add, remove, notify, move, saveNote }
}
