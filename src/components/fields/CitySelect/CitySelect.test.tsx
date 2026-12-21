import { describe, expect, it, vi } from 'vitest'
import { getCityControllerFindMockHandler } from '@/api/generated/api.msw'
import { renderWithProviders, screen, server, userEvent } from '@/test'
import CitySelect from '@/components/fields/CitySelect'

const city = (id: string, name: string) => ({
  id,
  name,
  province: 'NA',
  active: true,
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
})

const CITIES = [city('c-portici', 'Portici'), city('c-napoli', 'Napoli')]

describe('CitySelect', () => {
  it('escolher uma cidade devolve o código e o nome dela', async () => {
    server.use(getCityControllerFindMockHandler(CITIES))
    const onChange = vi.fn()

    renderWithProviders(<CitySelect label="Città" cityId="" cityName="" onChange={onChange} />)
    await userEvent.click(screen.getByRole('button', { name: /Città/ }))
    await userEvent.click(await screen.findByRole('option', { name: 'Portici' }))

    expect(onChange).toHaveBeenCalledWith('c-portici', 'Portici')
  })

  it('reconhece a cidade pelo nome quando o registro ainda não tem o código', async () => {
    server.use(getCityControllerFindMockHandler(CITIES))

    renderWithProviders(<CitySelect label="Città" cityId="" cityName=" napoli " onChange={vi.fn()} />)

    expect(await screen.findByText('Napoli')).toBeInTheDocument()
  })

  it('só oferece as cidades que a lista devolve (sem digitar cidade nova)', async () => {
    server.use(getCityControllerFindMockHandler(CITIES))

    renderWithProviders(<CitySelect label="Città" cityId="" cityName="" onChange={vi.fn()} />)
    await userEvent.click(screen.getByRole('button', { name: /Città/ }))
    await screen.findByRole('option', { name: 'Napoli' })

    expect(screen.getAllByRole('option').map((option) => option.textContent)).toEqual(['Portici', 'Napoli'])
  })
})
