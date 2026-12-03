import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import type { AxiosError } from 'axios'
import {
  getPropertyRoomControllerFindQueryKey,
  usePropertyRoomControllerCreate,
  usePropertyRoomControllerDeleteById,
  usePropertyRoomControllerFind,
} from '@/api/generated/api'
import type { PropertyRoomRoomType } from '@/api/generated/models'
import { usePromisePopup } from '@/app/contexts/PromisePopupContext'
import { usePropertyDraft } from '@/pages/crm/Imoveis/contexts/PropertyDraftContext'
import { getErrorMessageFromRequest, type ApiErrorResponse } from '@/shared/utils/errors/getErrorMessageFromRequest'
import { toNumberOrNull } from '@/shared/utils/convert/toNumberOrNull'

export function usePropertyRooms(propertyId: string) {
  const { t } = useTranslation('imoveis')
  const queryClient = useQueryClient()
  const { promisePopup } = usePromisePopup()
  const { draft, setDraftBlock } = usePropertyDraft()
  const [roomType, setRoomType] = useState<PropertyRoomRoomType | ''>('')
  const [quantity, setQuantity] = useState('')
  const [widthM, setWidthM] = useState('')
  const [lengthM, setLengthM] = useState('')
  const [equipment, setEquipment] = useState('')

  const { data: rooms } = usePropertyRoomControllerFind(
    { filter: { where: { propertyId } } },
    { query: { enabled: !!propertyId } }
  )

  const draftRooms = draft.rooms.map((room, index) => ({ ...room, id: String(index) }))
  const { mutateAsync: create } = usePropertyRoomControllerCreate()
  const { mutateAsync: remove } = usePropertyRoomControllerDeleteById()

  function invalidate() {
    queryClient.invalidateQueries({ queryKey: getPropertyRoomControllerFindQueryKey() })
  }

  function addRoom() {
    if (!roomType) return

    const width = toNumberOrNull(widthM)
    const length = toNumberOrNull(lengthM)
    const areaSqm = width && length ? width * length : null
    const quantityValue = toNumberOrNull(quantity)

    const room = {
      roomType,
      quantity: quantityValue ?? undefined,
      widthM: width,
      lengthM: length,
      areaSqm,
      equipment: equipment || null,
    }

    const promise = propertyId
      ? create({ data: { ...room, propertyId } }).then(() => undefined)
      : Promise.resolve(setDraftBlock('rooms', [...draft.rooms, room]))

    promisePopup(promise, {
      pending: t('toasts.rooms.addPending'),
      success: () => {
        invalidate()
        setRoomType('')
        setQuantity('')
        setWidthM('')
        setLengthM('')
        setEquipment('')
        return t('toasts.rooms.addSuccess')
      },
      error: (error: AxiosError<ApiErrorResponse>) =>
        getErrorMessageFromRequest(error, t('toasts.rooms.addError')),
    })
  }

  function removeRoom(id: string) {
    const promise = propertyId
      ? remove({ id })
      : Promise.resolve(setDraftBlock('rooms', draft.rooms.filter((_, index) => String(index) !== id)))

    promisePopup(promise, {
      pending: t('toasts.rooms.removePending'),
      success: () => {
        invalidate()
        return t('toasts.rooms.removeSuccess')
      },
      error: (error: AxiosError<ApiErrorResponse>) =>
        getErrorMessageFromRequest(error, t('toasts.rooms.removeError')),
    })
  }

  return {
    rooms: propertyId ? (rooms ?? []) : draftRooms,
    roomType,
    setRoomType,
    quantity,
    setQuantity,
    widthM,
    setWidthM,
    lengthM,
    setLengthM,
    equipment,
    setEquipment,
    addRoom,
    removeRoom,
  }
}
