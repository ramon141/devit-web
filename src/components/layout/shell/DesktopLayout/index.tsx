import type { ReactNode } from 'react'
import { useLocation } from 'react-router'
import Sidebar from '@/components/layout/nav/Sidebar'
import DesktopHeader from '@/components/layout/header/DesktopHeader'
import SectionTitleBox from '@/components/layout/page/SectionTitleBox'
import SidebarProvider from '@/components/layout/context/SidebarProvider'

type DesktopLayoutProps = {
  title: string
  description?: string
  children: ReactNode
}

function DesktopLayout({ title, description, children }: DesktopLayoutProps) {
  const { pathname } = useLocation()

  return (
    <SidebarProvider>
      <div className="flex h-screen overflow-hidden bg-muted/40">
        <Sidebar />

        <div className="flex min-w-0 flex-1 flex-col px-5">
          <DesktopHeader />

          <div
            key={pathname}
            className="mb-4 flex flex-1 flex-col overflow-y-auto overflow-x-hidden px-1 -mx-1 pb-20 animate-in fade-in slide-in-from-bottom-2 duration-300"
          >
            <SectionTitleBox title={title} description={description} />

            {children}
          </div>
        </div>
      </div>
    </SidebarProvider>
  )
}

export default DesktopLayout
