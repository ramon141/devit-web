import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import ShellLayout from '@/components/layout/shell/ShellLayout'

// Menu e cabeçalhos são pesados e não importam aqui: só a permanência do conteúdo
vi.mock('@/components/layout/nav/Sidebar', () => ({ default: () => null }))
vi.mock('@/components/layout/header/DesktopHeader', () => ({ default: () => null }))
vi.mock('@/components/layout/header/MobileHeader', () => ({ default: () => null }))
vi.mock('@/components/layout/page/SectionTitleBox', () => ({ default: () => null }))

function layout(isDesktop: boolean) {
  return (
    <MemoryRouter>
      <ShellLayout isDesktop={isDesktop} title="Titulo">
        <input aria-label="campo" />
      </ShellLayout>
    </MemoryRouter>
  )
}

describe('ShellLayout', () => {
  it('mantém o que foi digitado quando a largura da janela muda', async () => {
    const view = render(layout(true))
    await userEvent.type(screen.getByLabelText('campo'), 'abc')

    view.rerender(layout(false))
    expect(screen.getByLabelText('campo')).toHaveValue('abc')

    view.rerender(layout(true))
    expect(screen.getByLabelText('campo')).toHaveValue('abc')
  })
})
