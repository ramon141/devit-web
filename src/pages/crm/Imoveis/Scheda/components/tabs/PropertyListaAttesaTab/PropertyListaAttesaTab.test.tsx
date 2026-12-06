import { describe, expect, it } from 'vitest'
import type { PropertyWaitlistEntryView } from '@/api/generated/models'
import {
  getLeadControllerFindMockHandler,
  getPersonControllerFindMockHandler,
  getPropertyWaitlistControllerListMockHandler,
  getPropertyWaitlistControllerRemoveMockHandler,
} from '@/api/generated/api.msw'
import { screen, server, userEvent, waitFor } from '@/test'
import { renderFicha } from '@/pages/crm/Imoveis/Scheda/test/fichaTestUtils'
import PropertyListaAttesaTab from './index'

const PROPERTY_ID = 'p1'

type RemoveRequest = { params: Record<string, string | readonly string[] | undefined> }

function entry(overrides: Partial<PropertyWaitlistEntryView>): PropertyWaitlistEntryView {
  return {
    id: 'e1',
    propertyId: PROPERTY_ID,
    position: 1,
    status: 'waiting',
    kind: 'person',
    subject: { id: 's1', name: 'Mario Rossi', phone: '+39 333 123 4567', email: null },
    responsibleBroker: { id: 'b1', name: 'Carmen', color: '#ec4899' },
    notes: 'Vuole visitare sabato',
    notifiedAt: null,
    createdAt: '2026-12-01T10:00:00.000Z',
    ...overrides,
  }
}

function mockSearchHandlers() {
  return [getPersonControllerFindMockHandler([]), getLeadControllerFindMockHandler([])]
}

describe('PropertyListaAttesaTab', () => {
  it('mostra a fila em ordem, com tipo, nota, corretor e aviso já enviado', async () => {
    const entries = [
      entry({}),
      entry({
        id: 'e2',
        position: 2,
        kind: 'lead',
        status: 'notified',
        notifiedAt: '2026-12-05T10:00:00.000Z',
        notes: null,
        subject: { id: 's2', name: 'Giulia Bianchi', phone: null, email: 'giulia@email.it' },
        responsibleBroker: null,
      }),
    ]

    server.use(...mockSearchHandlers(), getPropertyWaitlistControllerListMockHandler(entries))

    renderFicha(<PropertyListaAttesaTab propertyId={PROPERTY_ID} />)

    expect(await screen.findByText('Mario Rossi')).toBeInTheDocument()
    expect(screen.getByText('Giulia Bianchi')).toBeInTheDocument()
    expect(screen.getByText('Cliente')).toBeInTheDocument()
    expect(screen.getByText('Richiesta')).toBeInTheDocument()
    expect(screen.getByText(/Vuole visitare sabato/)).toBeInTheDocument()
    expect(screen.getByText(/Avvisato · /)).toBeInTheDocument()
    expect(screen.getByText(/Lista d'attesa \(2\)/)).toBeInTheDocument()
  })

  it('fila vazia mostra o estado vazio com o botão de adicionar', async () => {
    server.use(...mockSearchHandlers(), getPropertyWaitlistControllerListMockHandler([]))

    renderFicha(<PropertyListaAttesaTab propertyId={PROPERTY_ID} />)

    expect(await screen.findByText(/Nessuno in lista d'attesa/)).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /Aggiungi/ }).length).toBeGreaterThan(0)
  })

  it('primeiro não sobe e último não desce', async () => {
    const entries = [entry({}), entry({ id: 'e2', position: 2, subject: { id: 's2', name: 'Anna Verdi' } })]

    server.use(...mockSearchHandlers(), getPropertyWaitlistControllerListMockHandler(entries))

    renderFicha(<PropertyListaAttesaTab propertyId={PROPERTY_ID} />)

    await screen.findByText('Mario Rossi')

    const up = screen.getAllByTitle('Sposta su')
    const down = screen.getAllByTitle('Sposta giù')

    expect(up[0]).toBeDisabled()
    expect(up[1]).toBeEnabled()
    expect(down[0]).toBeEnabled()
    expect(down[1]).toBeDisabled()
  })

  it('remover pede confirmação e chama o DELETE da entrada', async () => {
    const removed: string[] = []

    server.use(
      ...mockSearchHandlers(),
      getPropertyWaitlistControllerListMockHandler([entry({})]),
      getPropertyWaitlistControllerRemoveMockHandler((info: RemoveRequest) => {
        removed.push(String(info.params.entryId))
      }),
    )

    renderFicha(<PropertyListaAttesaTab propertyId={PROPERTY_ID} />)

    await screen.findByText('Mario Rossi')
    await userEvent.click(screen.getByTitle('Azioni'))
    await userEvent.click(await screen.findByText('Rimuovi'))

    expect(await screen.findByText(/Rimuovere dalla lista d'attesa\?/)).toBeInTheDocument()

    await userEvent.click(screen.getAllByRole('button', { name: 'Rimuovi' }).at(-1)!)

    await waitFor(() => expect(removed).toEqual(['e1']))
  })
})
