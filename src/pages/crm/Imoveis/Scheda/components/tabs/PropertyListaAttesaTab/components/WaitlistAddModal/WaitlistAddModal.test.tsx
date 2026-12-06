import { describe, expect, it, vi } from 'vitest'
import type { LeadWithRelations } from '@/api/generated/models'
import { getLeadControllerFindMockHandler, getPersonControllerFindMockHandler } from '@/api/generated/api.msw'
import { screen, server, userEvent, waitFor } from '@/test'
import { renderFicha } from '@/pages/crm/Imoveis/Scheda/test/fichaTestUtils'
import WaitlistAddModal from './index'

// Tempo para o debounce da busca (300 ms) zerar o termo e a lista voltar ao padrão
const DEBOUNCE_WAIT_MS = 700

const SEARCHED_LEAD = { id: 'lead-9', name: 'Giulia Bianchi' } as LeadWithRelations

// Só devolve a solicitação quando há busca por nome, como o servidor faz com o limite de 30
function leadsOnlyWhenSearching(info: { request: Request }) {
  return info.request.url.includes('ilike') ? [SEARCHED_LEAD] : []
}

describe('WaitlistAddModal', () => {
  it('envia a pessoa escolhida mesmo quando a lista volta ao padrão e ela some das opções', async () => {
    const onSubmit = vi.fn()

    server.use(
      getPersonControllerFindMockHandler([]),
      getLeadControllerFindMockHandler(leadsOnlyWhenSearching),
    )

    renderFicha(<WaitlistAddModal open onOpenChange={() => {}} takenKeys={[]} onSubmit={onSubmit} />)

    await userEvent.click(screen.getByRole('button', { name: /Cliente o richiesta/ }))
    await userEvent.type(await screen.findByPlaceholderText(/Cerca per nome/), 'Giu')
    await userEvent.click(await screen.findByRole('option', { name: /Giulia Bianchi/ }))

    // Fechar o seletor zera a busca: depois do debounce a solicitação deixa de vir na lista
    await new Promise((resolve) => setTimeout(resolve, DEBOUNCE_WAIT_MS))

    // O rótulo escolhido continua visível (não volta para "Seleziona…")
    expect(screen.getByText(/Giulia Bianchi/)).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Aggiungi' }))

    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({ kind: 'lead', id: 'lead-9' }, ''))
  })

  it('sem escolher ninguém mostra o erro e não envia', async () => {
    const onSubmit = vi.fn()

    server.use(getPersonControllerFindMockHandler([]), getLeadControllerFindMockHandler([]))

    renderFicha(<WaitlistAddModal open onOpenChange={() => {}} takenKeys={[]} onSubmit={onSubmit} />)

    await userEvent.click(screen.getByRole('button', { name: 'Aggiungi' }))

    expect(await screen.findByText('Seleziona un cliente o una richiesta')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })
})
