import { afterEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import UpdateBanner from '@/app/components/UpdateBanner'

function loadPage(published: string) {
  const script = document.createElement('script')
  script.type = 'module'
  script.setAttribute('src', '/assets/index-antigo.js')
  document.head.append(script)
  window.history.pushState({}, '', '/gestionale')

  const html = `<script type="module" src="${published}"></script>`
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(html)))
}

describe('UpdateBanner', () => {
  afterEach(() => {
    document.head.querySelector('script')?.remove()
  })

  it('avisa quando a versão publicada é outra', async () => {
    loadPage('/assets/index-novo.js')
    render(<UpdateBanner />)

    expect(await screen.findByRole('status')).toBeInTheDocument()
  })

  it('não avisa quando a versão é a mesma', async () => {
    loadPage('/assets/index-antigo.js')
    render(<UpdateBanner />)

    await new Promise((resolve) => setTimeout(resolve, 50))
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })
})
