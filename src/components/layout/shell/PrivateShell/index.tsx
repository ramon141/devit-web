import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import WelcomeScreen from '@/components/feedback/WelcomeScreen'
import { consumeWelcomeScreenPending } from '@/shared/lib/welcomeScreenFlag'

const Shell = lazy(() => import('@/components/layout/shell/Shell'))

// Montado junto com o Shell: só roda quando o download dele termina
function ReadySignal({ onReady }: { onReady: () => void }) {
  useEffect(onReady, [onReady])

  return null
}

// A boas-vindas fica fora do Suspense: aparece logo após o login e cobre a tela
// até o Shell terminar de baixar
function PrivateShell() {
  const [showWelcome, setShowWelcome] = useState(consumeWelcomeScreenPending)
  const [ready, setReady] = useState(false)
  const handleReady = useCallback(() => setReady(true), [])
  const handleComplete = useCallback(() => setShowWelcome(false), [])

  return (
    <>
      {showWelcome && <WelcomeScreen ready={ready} onComplete={handleComplete} />}

      <Suspense fallback={null}>
        <Shell />
        <ReadySignal onReady={handleReady} />
      </Suspense>
    </>
  )
}

export default PrivateShell
