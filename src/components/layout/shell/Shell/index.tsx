import { Suspense, useState } from 'react'
import { Outlet } from 'react-router'
import { useIsDesktop } from '@/shared/hooks/ui/useIsDesktop'
import { usePageHeader } from '@/app/hooks/usePageHeader'
import DesktopLayout from '@/components/layout/shell/DesktopLayout'
import MobileLayout from '@/components/layout/shell/MobileLayout'
import WelcomeScreen from '@/components/feedback/WelcomeScreen'
import { consumeWelcomeScreenPending } from '@/shared/lib/welcomeScreenFlag'

// Sidebar/Header persistenti: renderizzati una sola volta per la sessione privata,
// non rimontano ad ogni navigazione (a differenza delle pagine dentro <Outlet/>)
function Shell() {
  const isDesktop = useIsDesktop()
  const { header } = usePageHeader()
  const [showWelcome, setShowWelcome] = useState(consumeWelcomeScreenPending)

  const content = isDesktop ? (
    <DesktopLayout title={header.title} description={header.description}>
      <Suspense fallback={null}>
        <Outlet />
      </Suspense>
    </DesktopLayout>
  ) : (
    <MobileLayout title={header.title}>
      <Suspense fallback={null}>
        <Outlet />
      </Suspense>
    </MobileLayout>
  )

  return (
    <>
      {showWelcome && <WelcomeScreen onComplete={() => setShowWelcome(false)} />}
      {content}
    </>
  )
}

export default Shell
