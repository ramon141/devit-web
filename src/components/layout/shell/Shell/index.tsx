import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { useIsDesktop } from '@/shared/hooks/ui/useIsDesktop'
import { usePageHeader } from '@/app/hooks/usePageHeader'
import ShellLayout from '@/components/layout/shell/ShellLayout'
import PageLoader from '@/components/layout/page/PageLoader'

// Sidebar/Header persistenti: renderizzati una sola volta per la sessione privata,
// non rimontano ad ogni navigazione (a differenza delle pagine dentro <Outlet/>)
function Shell() {
  const isDesktop = useIsDesktop()
  const { header } = usePageHeader()

  return (
    <ShellLayout
      isDesktop={isDesktop}
      title={header.title}
      description={header.description}
      hideTitleBox={header.hideTitleBox}
    >
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </ShellLayout>
  )
}

export default Shell
