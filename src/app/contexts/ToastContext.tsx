import { useCallback, useState } from 'react'
import type { ReactNode } from 'react'
import type { AxiosError } from 'axios'
import type { ApiErrorResponse } from '@/shared/utils/errors/getErrorMessageFromRequest'
import { getErrorMessageFromRequest } from '@/shared/utils/errors/getErrorMessageFromRequest'
import { TOAST_AUTO_DISMISS_MS } from '@/shared/constants/ui/ui'
import { ToastContext } from '@/app/contexts/toastContextValue'
import type { ToastEntry, ToastPromiseMessages, ToastVariant } from '@/app/contexts/toastContextValue'

export type { ToastEntry, ToastPromiseMessages, ToastVariant }

function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastEntry[]>([])

  const dismissToast = useCallback((id: string) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  // Atualiza o toast de loading; sem loading (pending vazio) cria o toast já pronto
  const settleToast = useCallback(
    (id: string, variant: ToastVariant, message?: string, hasLoading = true) => {
      if (!message) {
        dismissToast(id)
        return
      }

      setToasts((current) =>
        hasLoading
          ? current.map((toast) => (toast.id === id ? { ...toast, variant, message } : toast))
          : [...current, { id, variant, message }]
      )
      setTimeout(() => dismissToast(id), TOAST_AUTO_DISMISS_MS)
    },
    [dismissToast]
  )

  const toastPromise = useCallback(
    <TData,>(promise: Promise<TData>, messages: ToastPromiseMessages<TData>) => {
      const id = crypto.randomUUID()
      const hasLoading = !!messages.pending

      // pending vazio = sem toast de loading; só aparece o resultado
      if (hasLoading) {
        setToasts((current) => [...current, { id, variant: 'loading', message: messages.pending }])
      }

      promise
        .then((data) => {
          const message =
            typeof messages.success === 'string' ? messages.success : messages.success(data)
          settleToast(id, 'success', message, hasLoading)
        })
        .catch((error: AxiosError<ApiErrorResponse>) => {
          const message =
            typeof messages.error === 'string' ? messages.error : messages.error(error)
          settleToast(id, 'error', message ?? getErrorMessageFromRequest(error), hasLoading)
        })
    },
    [settleToast]
  )

  return (
    <ToastContext.Provider value={{ toasts, dismissToast, toastPromise }}>
      {children}
    </ToastContext.Provider>
  )
}

export { ToastProvider }
