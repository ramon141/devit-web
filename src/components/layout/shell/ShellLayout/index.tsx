import type { ReactNode } from 'react'
import { useLocation } from 'react-router'
import Sidebar from '@/components/layout/nav/Sidebar'
import DesktopHeader from '@/components/layout/header/DesktopHeader'
import MobileHeader from '@/components/layout/header/MobileHeader'
import SectionTitleBox from '@/components/layout/page/SectionTitleBox'
import SidebarProvider from '@/components/layout/context/SidebarProvider'
import { cn } from '@/shared/lib/utils'

type ShellLayoutProps = {
  isDesktop: boolean
  title: string
  description?: string
  hideTitleBox?: boolean
  children: ReactNode
}

// Uma estrutura só para tela larga e estreita: se a árvore mudasse ao redimensionar,
// a página seria remontada e o que foi digitado se perderia
function ShellLayout({ isDesktop, title, description, hideTitleBox, children }: ShellLayoutProps) {
  const { pathname } = useLocation()

  return (
    <SidebarProvider>
      <div className={cn('flex overflow-hidden bg-muted/40', isDesktop ? 'h-screen' : 'h-dvh flex-col')}>
        {isDesktop && <Sidebar />}

        <div className={isDesktop ? 'flex min-w-0 flex-1 flex-col px-5' : 'contents'}>
          {isDesktop ? <DesktopHeader /> : <MobileHeader title={title} />}

          <main
            key={pathname}
            className={cn(
              'flex-1 animate-in fade-in slide-in-from-bottom-2 duration-300',
              isDesktop
                // folga à direita: a barra de rolagem não cobre a borda dos cards
                ? 'mb-4 flex flex-col overflow-y-auto overflow-x-hidden -ml-1 -mr-5 pl-1 pr-5 pb-20'
                : 'm-4 mb-[calc(1rem+env(safe-area-inset-bottom))] overflow-auto rounded-b-2xl pb-14',
            )}
          >
            {isDesktop && !hideTitleBox && (
              <SectionTitleBox title={title} description={description} />
            )}

            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}

export default ShellLayout
