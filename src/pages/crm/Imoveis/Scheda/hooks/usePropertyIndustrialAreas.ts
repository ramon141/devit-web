import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import type { AxiosError } from 'axios'
import {
  getPropertyIndustrialAreaControllerFindQueryKey,
  usePropertyIndustrialAreaControllerCreate,
  usePropertyIndustrialAreaControllerDeleteById,
  usePropertyIndustrialAreaControllerFind,
} from '@/api/generated/api'
import type { PropertyIndustrialAreaAreaType } from '@/api/generated/models'
import { usePromisePopup } from '@/app/contexts/PromisePopupContext'
import { usePropertyDraft } from '@/pages/crm/Imoveis/contexts/PropertyDraftContext'
import { getErrorMessageFromRequest, type ApiErrorResponse } from '@/shared/utils/errors/getErrorMessageFromRequest'
import { toNumberOrNull } from '@/shared/utils/convert/toNumberOrNull'

export function usePropertyIndustrialAreas(propertyId: string) {
  const { t } = useTranslation('imoveis')
  const queryClient = useQueryClient()
  const { promisePopup } = usePromisePopup()
  const { draft, setDraftBlock } = usePropertyDraft()
  const [areaType, setAreaType] = useState<PropertyIndustrialAreaAreaType | ''>('')
  const [areaSqm, setAreaSqm] = useState('')
  const [heightM, setHeightM] = useState('')

  const { data: areas } = usePropertyIndustrialAreaControllerFind(
    { filter: { where: { propertyId } } },
    { query: { enabled: !!propertyId } }
  )

  const draftAreas = draft.industrialAreas.map((area, index) => ({ ...area, id: String(index) }))
  const { mutateAsync: create } = usePropertyIndustrialAreaControllerCreate()
  const { mutateAsync: remove } = usePropertyIndustrialAreaControllerDeleteById()

  function invalidate() {
    queryClient.invalidateQueries({ queryKey: getPropertyIndustrialAreaControllerFindQueryKey() })
  }

  function addArea() {
    if (!areaType) return

    const area = { areaType, areaSqm: toNumberOrNull(areaSqm), heightM: toNumberOrNull(heightM) }

    const promise = propertyId
      ? create({ data: { ...area, propertyId } }).then(() => undefined)
      : Promise.resolve(setDraftBlock('industrialAreas', [...draft.industrialAreas, area]))

    promisePopup(promise, {
      pending: t('toasts.industrialAreas.addPending'),
      success: () => {
        invalidate()
        setAreaType('')
        setAreaSqm('')
        setHeightM('')
        return t('toasts.industrialAreas.addSuccess')
      },
      error: (error: AxiosError<ApiErrorResponse>) =>
        getErrorMessageFromRequest(error, t('toasts.industrialAreas.addError')),
    })
  }

  function removeArea(id: string) {
    const promise = propertyId
      ? remove({ id })
      : Promise.resolve(
          setDraftBlock('industrialAreas', draft.industrialAreas.filter((_, index) => String(index) !== id))
        )

    promisePopup(promise, {
      pending: t('toasts.industrialAreas.removePending'),
      success: () => {
        invalidate()
        return t('toasts.industrialAreas.removeSuccess')
      },
      error: (error: AxiosError<ApiErrorResponse>) =>
        getErrorMessageFromRequest(error, t('toasts.industrialAreas.removeError')),
    })
  }

  return { areas: propertyId ? (areas ?? []) : draftAreas, areaType, setAreaType, areaSqm, setAreaSqm, heightM, setHeightM, addArea, removeArea }
}
