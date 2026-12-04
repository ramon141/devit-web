import { useNavigate } from 'react-router'
import { useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import type { AxiosError } from 'axios'
import {
  getPropertyControllerFindQueryKey,
  getPropertyControllerCountQueryKey,
  usePropertyControllerCreate,
} from '@/api/generated/api'
import type { PropertyWithRelations } from '@/api/generated/models'
import { usePromisePopup } from '@/app/contexts/PromisePopupContext'
import { CRM_BASE_PATH } from '@/shared/lib/crmBasePath'
import { getErrorMessageFromRequest, type ApiErrorResponse } from '@/shared/utils/errors/getErrorMessageFromRequest'

// O Postgres devolve campos `numeric` como string; reenviar sem converter
// fazia a API rejeitar com 422 ("deve essere di tipo number") em qualquer
// imóvel com preço.
function toNumberOrUndefined(value?: number | null): number | undefined {
  if (value == null) return undefined
  const parsed = Number(value)
  return Number.isNaN(parsed) ? undefined : parsed
}

const MAX_CODE_LENGTH = 20
const COPY_SUFFIX_LENGTH = 6

// A API limita o código a 20 caracteres: trunca a base e acrescenta um sufixo
// curto e único, para não estourar o limite nem colidir em duplicações repetidas.
function buildCopyCode(code: string): string {
  const suffix = Date.now().toString(36).slice(-COPY_SUFFIX_LENGTH).toUpperCase()
  const baseLength = MAX_CODE_LENGTH - COPY_SUFFIX_LENGTH - 1

  return `${code.slice(0, baseLength)}-${suffix}`
}

// ponytail: duplica reaproveitando o mesmo addressId (não clona o endereço)
export function useDuplicateProperty() {
  const { t } = useTranslation('imoveis')
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { promisePopup } = usePromisePopup()
  const { mutateAsync: create } = usePropertyControllerCreate()

  function handleDuplicate(property: PropertyWithRelations) {
    const promise = create({
      data: {
        code: buildCopyCode(property.code),
        title: `${property.title} (copia)`,
        purpose: property.purpose,
        status: property.status,
        categoryId: property.categoryId,
        addressId: property.addressId,
        ownerId: property.ownerId,
        rentPrice: toNumberOrUndefined(property.rentPrice),
        salePrice: toNumberOrUndefined(property.salePrice),
        condoFee: toNumberOrUndefined(property.condoFee),
        bedrooms: property.bedrooms,
        bathrooms: property.bathrooms,
        parkingSpots: property.parkingSpots,
        areaSqm: toNumberOrUndefined(property.areaSqm),
        description: property.description,
      },
    })

    promisePopup(promise, {
      pending: t('toasts.duplicateProperty.pending'),
      success: (created) => {
        queryClient.invalidateQueries({ queryKey: getPropertyControllerFindQueryKey() })
        queryClient.invalidateQueries({ queryKey: getPropertyControllerCountQueryKey() })
        if (created.id) navigate(`${CRM_BASE_PATH}/proprieta/${created.id}`)
        return t('toasts.duplicateProperty.success')
      },
      error: (error: AxiosError<ApiErrorResponse>) =>
        getErrorMessageFromRequest(error, t('toasts.duplicateProperty.error')),
    })
  }

  return { handleDuplicate }
}
