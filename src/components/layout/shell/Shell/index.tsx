import { Suspense, useState } from 'react'
import { Outlet } from 'react-router'
import { useIsDesktop } from '@/shared/hooks/ui/useIsDesktop'
import { usePageHeader } from '@/app/hooks/usePageHeader'
import ShellLayout from '@/components/layout/shell/ShellLayout'
import WelcomeScreen from '@/components/feedback/WelcomeScreen'
import { consumeWelcomeScreenPending } from '@/shared/lib/welcomeScreenFlag'

// Sidebar/Header persistenti: renderizzati una sola volta per la sessione privata,
// non rimontano ad ogni navigazione (a differenza delle pagine dentro <Outlet/>)
function Shell() {
  const isDesktop = useIsDesktop()
  const { header } = usePageHeader()
  const [showWelcome, setShowWelcome] = useState(consumeWelcomeScreenPending)

  return (
    <>
      {showWelcome && <WelcomeScreen onComplete={() => setShowWelcome(false)} />}

      <ShellLayout isDesktop={isDesktop} title={header.title} description={header.description}>
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
      </ShellLayout>
    </>
  )
}

export default Shell
