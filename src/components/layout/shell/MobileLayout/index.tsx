import type { ReactNode } from 'react'
import { useLocation } from 'react-router'
import MobileHeader from '@/components/layout/header/MobileHeader'

type MobileLayoutProps = {
  title: string
  children: ReactNode
}

function MobileLayout({ title, children }: MobileLayoutProps) {
  const { pathname } = useLocation()

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-muted/40">
      <MobileHeader title={title} />

      <main
        key={pathname}
        className="m-4 flex-1 overflow-auto rounded-2xl animate-in fade-in slide-in-from-bottom-2 duration-300"
        style={{ marginBottom: 'calc(1rem + env(safe-area-inset-bottom))' }}
      >
        {children}
      </main>
    </div>
  )
}

export default MobileLayout
