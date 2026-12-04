import { useEffect, useRef } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { isAxiosError, type AxiosError } from 'axios'
import { useToast } from '@/app/hooks/useToast'
import {
  getErrorMessageFromRequest,
  type ApiErrorResponse,
} from '@/shared/utils/errors/getErrorMessageFromRequest'

const UNAUTHORIZED_STATUS = 401
const TOAST_THROTTLE_MS = 5000

// Falha ao carregar dados (listas, telas) não pode parecer "lista vazia":
// avisa com toast. O 401 é tratado pelo logout automático.
function QueryErrorToaster() {
  const queryClient = useQueryClient()
  const { toastPromise } = useToast()
  const lastToastAt = useRef(0)

  useEffect(() => {
    return queryClient.getQueryCache().subscribe((event) => {
      if (event.type !== 'updated' || event.action.type !== 'error') return

      const error = event.action.error

      if (!isAxiosError(error) || error.response?.status === UNAUTHORIZED_STATUS) return

      const now = Date.now()

      if (now - lastToastAt.current < TOAST_THROTTLE_MS) return

      lastToastAt.current = now

      toastPromise(Promise.reject(error), {
        pending: '',
        success: '',
        error: (err: AxiosError<ApiErrorResponse>) => getErrorMessageFromRequest(err),
      })
    })
  }, [queryClient, toastPromise])

  return null
}

export default QueryErrorToaster
