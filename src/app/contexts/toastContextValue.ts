import { createContext } from 'react'
import type { AxiosError } from 'axios'
import type { ApiErrorResponse } from '@/shared/utils/errors/getErrorMessageFromRequest'

export type ToastVariant = 'loading' | 'success' | 'error'

export type ToastEntry = {
  id: string
  variant: ToastVariant
  message: string
}

export type ToastPromiseMessages<TData> = {
  pending: string
  success: string | ((data: TData) => string | undefined)
  error: string | ((error: AxiosError<ApiErrorResponse>) => string | undefined)
}

export type ToastContextValue = {
  toasts: ToastEntry[]
  dismissToast: (id: string) => void
  toastPromise: <TData>(
    promise: Promise<TData>,
    messages: ToastPromiseMessages<TData>
  ) => void
}

export const ToastContext = createContext<ToastContextValue | undefined>(undefined)
