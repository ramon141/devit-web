import { useContext } from 'react'
import { ToastContext } from '@/app/contexts/toastContextValue'
import type { ToastContextValue } from '@/app/contexts/toastContextValue'

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast deve ser usado dentro de ToastProvider')

  return context
}
