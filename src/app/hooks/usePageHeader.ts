import { useContext } from 'react'
import { PageHeaderContext } from '@/app/contexts/pageHeaderContextValue'

export function usePageHeader() {
  const context = useContext(PageHeaderContext)
  if (!context) throw new Error('usePageHeader deve essere usato dentro PageHeaderProvider')
  return context
}
