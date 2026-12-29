import { describe, expect, it, vi } from 'vitest'
import { Route, Routes } from 'react-router'
import { renderWithProviders, screen, waitFor } from '@/test'
import { markWelcomeScreenPending } from '@/shared/lib/welcomeScreenFlag'
import PrivateShell from '@/components/layout/shell/PrivateShell'

// Os layouts reais carregam o menu, a busca e as notificações (muito pesado para este teste);
// aqui só interessa a decisão do PrivateShell de mostrar ou não a boas-vindas.
vi.mock('@/components/layout/shell/ShellLayout', () => ({
  default: ({ children }: { children: React.ReactNode }) => <main>{children}</main>,
}))

const WELCOME_WORD = 'Benvenuto'

function renderPrivateShell() {
  return renderWithProviders(
    <Routes>
      <Route element={<PrivateShell />}>
        <Route path="/" element={<p>Conteudo interno</p>} />
      </Route>
    </Routes>,
  )
}

describe('Shell (boas-vindas)', () => {
  it('T014 boas-vindas aparece uma única vez após o login e some sozinha', async () => {
    markWelcomeScreenPending()
    renderPrivateShell()

    expect(await screen.findByText(WELCOME_WORD)).toBeInTheDocument()
    expect(sessionStorage.getItem('devit:show-welcome-screen')).toBeNull()

    await waitFor(() => expect(screen.queryByText(WELCOME_WORD)).not.toBeInTheDocument(), {
      timeout: 10000,
    })
    expect(await screen.findByText('Conteudo interno')).toBeInTheDocument()
  })

  it('T014 ao recarregar (nova montagem) a boas-vindas não reaparece', async () => {
    markWelcomeScreenPending()

    const first = renderPrivateShell()

    expect(await screen.findByText(WELCOME_WORD)).toBeInTheDocument()
    first.unmount()

    renderPrivateShell()

    expect(await screen.findByText('Conteudo interno')).toBeInTheDocument()
    expect(screen.queryByText(WELCOME_WORD)).not.toBeInTheDocument()
  })
})
