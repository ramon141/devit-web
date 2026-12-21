import { describe, expect, it } from 'vitest'
import {
  getPublicCityControllerFindMockHandler,
  getPublicPropertyControllerFacetsMockHandler,
  getPublicZoneControllerFindMockHandler,
} from '@/api/generated/api.msw'
import { renderWithProviders, screen, server, userEvent, within } from '@/test'
import SearchFilters from '@/pages/Site/components/property/SearchFilters'
import { EMPTY_FILTERS } from '@/pages/Site/components/property/SearchFilters/filterValues'

const zone = (id: string, name: string, city: string, propertiesCount: number) => ({
  id,
  slug: id,
  name,
  city,
  region: 'NA',
  propertiesCount,
})

const city = (id: string, name: string, propertiesCount: number) => ({
  id,
  slug: id,
  name,
  province: 'NA',
  propertiesCount,
})

function mockLocations() {
  server.use(
    getPublicCityControllerFindMockHandler([city('napoli', 'Napoli', 6), city('portici', 'Portici', 18)]),
    getPublicZoneControllerFindMockHandler([zone('chiaia', 'Chiaia', 'Napoli', 3), zone('vomero', 'Vomero', 'Napoli', 0)]),
    getPublicPropertyControllerFacetsMockHandler(),
  )
}

// Ordem dos campos na tela: contrato, cidade, zona, tipologia
const FIELD_POSITION = { city: 1, zone: 2 } as const

async function openSelect(field: keyof typeof FIELD_POSITION) {
  await userEvent.click(screen.getAllByRole('combobox')[FIELD_POSITION[field]] as HTMLElement)
}

describe('Busca do site: cidade e zona', () => {
  it('lista as cidades que a API devolve, com a contagem de imóveis', async () => {
    mockLocations()

    renderWithProviders(<SearchFilters current={EMPTY_FILTERS} />)
    await openSelect('city')

    expect(await screen.findByRole('option', { name: 'Napoli (6)' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Portici (18)' })).toBeInTheDocument()
  })

  it('a zona lista os bairros, inclusive os sem imóveis', async () => {
    mockLocations()

    renderWithProviders(<SearchFilters current={EMPTY_FILTERS} />)
    await openSelect('zone')

    expect(await screen.findByRole('option', { name: 'Chiaia (3)' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Vomero (0)' })).toBeInTheDocument()
  })

  it('com uma cidade sem bairros escolhida, a lista de zonas fica vazia', async () => {
    mockLocations()

    renderWithProviders(<SearchFilters current={{ ...EMPTY_FILTERS, cityId: 'portici' }} />)
    await screen.findByText('Portici (18)')
    await openSelect('zone')

    expect(within(document.body).queryByRole('option', { name: /Chiaia/ })).not.toBeInTheDocument()
  })
})
