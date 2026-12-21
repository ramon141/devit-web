import type { PatchInfo } from '@/pages/types/mswInfoTypes'
import { describe, expect, it } from 'vitest'
import {
  getAddressControllerCreateMockHandler,
  getCityControllerFindMockHandler,
  getAddressControllerCreateResponseMock,
  getPersonControllerCreateMockHandler,
  getPersonControllerCreateResponseMock,
  getPersonControllerUpdateByIdMockHandler,
} from '@/api/generated/api.msw'
import { screen, server, userEvent, waitFor, within } from '@/test'
import Anagrafica from '@/pages/crm/Clientes/Anagrafica'
import { makeOptOut, makePerson, mockOptOuts, mockPeopleList } from '@/pages/crm/Clientes/test/clientesApiMocks'
import { renderWithToasts } from '@/pages/crm/Clientes/test/clientesTestUtils'

type Body = Record<string, string | boolean | null | undefined>

const NAPLES = {
  id: 'city-napoli',
  name: 'Napoli',
  province: 'NA',
  active: true,
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
}

async function pickCity(user: ReturnType<typeof userEvent.setup>, name: string) {
  const field = document.getElementById('modal-field-city') as HTMLElement

  await user.click(within(field).getByRole('button'))
  await user.click(await screen.findByRole('option', { name }))
}

async function openNewForm() {
  const user = userEvent.setup()

  server.use(getCityControllerFindMockHandler([NAPLES]))

  renderWithToasts(<Anagrafica />)
  await user.click(await screen.findByRole('button', { name: /Nuovo cliente/ }))
  await screen.findByPlaceholderText('Mario Rossi')

  return user
}

function captureCreates() {
  const bodies = { person: undefined as Body | undefined, address: undefined as Body | undefined }

  server.use(
    getPersonControllerCreateMockHandler(async ({ request }) => {
      bodies.person = (await request.json()) as Body

      return getPersonControllerCreateResponseMock()
    }),
    getAddressControllerCreateMockHandler(async ({ request }) => {
      bodies.address = (await request.json()) as Body

      return getAddressControllerCreateResponseMock({ id: 'addr-1' })
    }),
  )

  return bodies
}

describe('Clientes - formulário de pessoa', () => {
  it('T036 rua sem cidade mostra o aviso no campo cidade e não envia', async () => {
    mockPeopleList([])

    const bodies = captureCreates()
    const user = await openNewForm()

    await user.type(screen.getByPlaceholderText('Mario Rossi'), 'Mario Rossi')
    await user.type(screen.getByPlaceholderText('Via Roma'), 'Via Roma')
    await user.type(screen.getByPlaceholderText('12'), '12')
    await user.click(screen.getByRole('button', { name: 'Salva' }))

    const cityField = document.getElementById('modal-field-city') as HTMLElement
    const message = "Inserisci la città per salvare l'indirizzo"

    expect(await within(cityField).findByText(message)).toBeVisible()
    expect(bodies.person).toBeUndefined()
  })

  it('T037 só a cidade preenchida cria o cadastro com os demais campos vazios', async () => {
    mockPeopleList([])

    const bodies = captureCreates()
    const user = await openNewForm()

    await user.type(screen.getByPlaceholderText('Mario Rossi'), 'Mario Rossi')
    await pickCity(user, 'Napoli')
    await user.click(screen.getByRole('button', { name: 'Salva' }))

    await waitFor(() => expect(bodies.person).toBeDefined())
    expect(bodies.address).toEqual({ cityId: 'city-napoli' })
    expect(bodies.person?.addressId).toBe('addr-1')
    expect(await screen.findByText('Cliente creato con successo!')).toBeInTheDocument()
  })

  it('T040 e-mail, telefone e nascimento vazios seguem como nulos', async () => {
    mockPeopleList([])

    const bodies = captureCreates()
    const user = await openNewForm()

    await user.type(screen.getByPlaceholderText('Mario Rossi'), 'Mario Rossi')
    await user.click(screen.getByRole('button', { name: 'Salva' }))

    await waitFor(() => expect(bodies.person).toBeDefined())
    expect(bodies.person?.email).toBeNull()
    expect(bodies.person?.phone).toBeNull()
    expect(bodies.person?.birthDate).toBeNull()
    expect(Object.values(bodies.person ?? {})).not.toContain('')
    expect(await screen.findByText('Cliente creato con successo!')).toBeInTheDocument()
  })

  it('T041 telefones, PEC, website e profissão vazios seguem como nulos', async () => {
    mockPeopleList([])
    mockOptOuts()

    const bodies = captureCreates()
    const user = await openNewForm()

    await user.type(screen.getByPlaceholderText('Mario Rossi'), 'Mario Rossi')
    await user.click(screen.getByRole('button', { name: 'Salva' }))

    await waitFor(() => expect(bodies.person).toBeDefined())
    expect(bodies.person?.tertiaryPhone).toBeNull()
    expect(bodies.person?.pec).toBeNull()
    expect(bodies.person?.website).toBeNull()
    expect(bodies.person?.profession).toBeNull()
    expect(bodies.person?.nickname).toBeNull()
    expect(bodies.person?.ageRange).toBeNull()
    expect(bodies.person?.personType).toBe('individual')
    expect(bodies.person).not.toHaveProperty('consentEmail')
    expect(bodies.person).not.toHaveProperty('consentWhatsapp')
  })

  it('T042 PEC, website e terceiro telefone inválidos mostram aviso e não enviam', async () => {
    mockPeopleList([])
    mockOptOuts()

    const bodies = captureCreates()
    const user = await openNewForm()

    await user.type(screen.getByPlaceholderText('Mario Rossi'), 'Mario Rossi')
    await user.type(screen.getByPlaceholderText('mario@pec.it'), 'mario@')
    await user.type(screen.getByPlaceholderText('https://www.esempio.it'), 'esempio')
    await user.type(screen.getAllByPlaceholderText('+39 333 1234567')[2] as HTMLElement, '123')
    await user.click(screen.getByRole('button', { name: 'Salva' }))

    expect(await screen.findByText('PEC non valida')).toBeVisible()
    expect(screen.getByText('Indirizzo del sito non valido')).toBeVisible()
    expect(screen.getByText('Numero di telefono non valido')).toBeVisible()
    expect(bodies.person).toBeUndefined()
  })

  it('T043 nova pessoa com e-mail desligado cria só o opt-out de e-mail', async () => {
    mockPeopleList([])

    const calls = mockOptOuts()
    const bodies = captureCreates()
    const user = await openNewForm()

    await user.type(screen.getByPlaceholderText('Mario Rossi'), 'Mario Rossi')
    await user.click(screen.getByRole('switch', { name: 'Autorizza e-mail' }))
    await user.click(screen.getByRole('button', { name: 'Salva' }))

    await waitFor(() => expect(calls.created).toHaveLength(1))
    expect(bodies.person).toBeDefined()
    expect(calls.created[0]?.channel).toBe('email')
    expect(calls.created[0]).not.toHaveProperty('reason')
    expect(calls.deleted).toEqual([])
  })

  it('T044 ligar de novo um canal com opt-out remove a linha; sem mudança não grava nada', async () => {
    mockPeopleList([makePerson({ id: 'p1', name: 'Mario Rossi', role: 'owner', addressId: null })])

    const calls = mockOptOuts([makeOptOut({ id: 'opt-1', personId: 'p1', channel: 'whatsapp' })])

    server.use(getPersonControllerUpdateByIdMockHandler(() => undefined))
    renderWithToasts(<Anagrafica />)

    const user = userEvent.setup()
    const row = (await screen.findByText('Mario Rossi')).closest('tr') as HTMLElement

    await user.click(within(row).getByRole('button', { name: 'Azioni' }))
    await user.click(await screen.findByRole('menuitem', { name: 'Modifica' }))

    const whatsapp = await screen.findByRole('switch', { name: 'Autorizza WhatsApp' })

    await waitFor(() => expect(whatsapp).not.toBeChecked())
    expect(screen.getByRole('switch', { name: 'Autorizza e-mail' })).toBeChecked()

    await user.click(whatsapp)
    await user.click(screen.getByRole('button', { name: 'Salva' }))

    await waitFor(() => expect(calls.deleted).toEqual(['opt-1']))
    expect(calls.created).toEqual([])
  })

  it('T039 editar e salvar sem mudar nada é aceito e mantém os vazios como nulos', async () => {
    let updated: Body | undefined

    mockPeopleList([
      makePerson({
        id: 'p1',
        name: 'Mario Rossi',
        role: 'owner',
        secondaryPhone: null,
        documentType: null,
        documentNumber: null,
        notes: null,
        birthDate: null,
        acquisitionSource: null,
        addressId: null,
      }),
    ])
    mockOptOuts()
    server.use(
      getPersonControllerUpdateByIdMockHandler(async ({ request }: PatchInfo) => {
        updated = (await request.json()) as Body
      }),
    )
    renderWithToasts(<Anagrafica />)

    const user = userEvent.setup()
    const row = (await screen.findByText('Mario Rossi')).closest('tr') as HTMLElement

    await user.click(within(row).getByRole('button', { name: 'Azioni' }))
    await user.click(await screen.findByRole('menuitem', { name: 'Modifica' }))
    await user.click(await screen.findByRole('button', { name: 'Salva' }))

    await waitFor(() => expect(updated).toBeDefined())
    expect(updated?.name).toBe('Mario Rossi')
    expect(updated?.email).toBeNull()
    expect(updated?.birthDate).toBeNull()
    expect(updated?.notes).toBeNull()
    expect(JSON.stringify(updated)).not.toContain('undefined')
    expect(await screen.findByText('Cliente aggiornato con successo!')).toBeInTheDocument()
  })
})
