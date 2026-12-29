import { useLayoutEffect } from 'react'
import type { ReactNode } from 'react'
import { usePageHeader } from '@/app/hooks/usePageHeader'

type AppLayoutProps = {
  title: string
  description?: string
  hideTitleBox?: boolean
  children: ReactNode
}

// Pubblica titolo/descrizione alla Shell persistente (vedi PageHeaderContext) e
// renderizza il contenuto della pagina
function AppLayout({ title, description, hideTitleBox, children }: AppLayoutProps) {
  const { setPageHeader } = usePageHeader()

  useLayoutEffect(() => {
    setPageHeader({ title, description, hideTitleBox })
  }, [title, description, hideTitleBox, setPageHeader])

  return (
    <>
      {children}
    </>
  )
}

export default AppLayout
