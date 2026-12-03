import { describe, expect, it } from 'vitest'
import { http, HttpResponse } from 'msw'
import {
  getPropertyCategoryControllerFindMockHandler,
  getPropertyTypeControllerFindMockHandler,
} from '@/api/generated/api.msw'
import { renderHookWithProviders, server, waitFor } from '@/test'
import { usePropertyTypeOptions } from '@/pages/crm/Imoveis/hooks/form/usePropertyTypeOptions'

const CATEGORIES = [
  { id: 'cat-res', name: 'Residenziale', slug: 'residenziale', kind: 'residential' },
  { id: 'cat-com', name: 'Commerciale', slug: 'commerciale', kind: 'commercial' },
  { id: 'cat-ind', name: 'Industriale', slug: 'industriale', kind: 'industrial' },
] as const

const RESIDENTIAL = [{ id: 't1', kind: 'residential', nameIt: 'Appartamento', namePt: 'Apartamento' }] as const
const COMMERCIAL = [{ id: 't2', kind: 'commercial', nameIt: 'Negozio', namePt: 'Loja' }] as const

// Responde só com as tipologias do tipo (kind) pedido no filtro, como faz a API
function useTypesByKind() {
  server.use(
    getPropertyCategoryControllerFindMockHandler([...CATEGORIES]),
    http.get('*/property-types', ({ request }) => {
      const filter = new URL(request.url).searchParams.get('filter') ?? ''

      if (filter.includes('commercial')) return HttpResponse.json(COMMERCIAL)
      if (filter.includes('residential')) return HttpResponse.json(RESIDENTIAL)

      return HttpResponse.json([...RESIDENTIAL, ...COMMERCIAL])
    }),
  )
}

describe('usePropertyTypeOptions', () => {
  it('categoria Residenziale mostra só as tipologias residenciais', async () => {
    useTypesByKind()

    const { result } = renderHookWithProviders(() => usePropertyTypeOptions('cat-res'))

    await waitFor(() => expect(result.current.hasTypes).toBe(true))

    expect(result.current.options.map((option) => option.value)).toEqual(['Appartamento'])
  })

  it('categoria Commerciale mostra só as tipologias comerciais', async () => {
    useTypesByKind()

    const { result } = renderHookWithProviders(() => usePropertyTypeOptions('cat-com'))

    await waitFor(() => expect(result.current.hasTypes).toBe(true))

    expect(result.current.options.map((option) => option.value)).toEqual(['Negozio'])
  })

  it('categoria sem tipologias cadastradas cai para o texto livre', async () => {
    server.use(
      getPropertyCategoryControllerFindMockHandler([...CATEGORIES]),
      getPropertyTypeControllerFindMockHandler([]),
    )

    const { result } = renderHookWithProviders(() => usePropertyTypeOptions('cat-ind'))

    await waitFor(() => expect(result.current.options).toEqual([]))

    expect(result.current.hasTypes).toBe(false)
  })

  it('valor antigo fora da lista continua selecionável', async () => {
    useTypesByKind()

    const { result } = renderHookWithProviders(() => usePropertyTypeOptions('cat-res', 'Bilocale'))

    await waitFor(() => expect(result.current.hasTypes).toBe(true))

    expect(result.current.options.map((option) => option.value)).toEqual(['Appartamento', 'Bilocale'])
  })

  it('tipologia de outra categoria é marcada para limpeza e não vira opção', async () => {
    useTypesByKind()

    const { result } = renderHookWithProviders(() => usePropertyTypeOptions('cat-com', 'Appartamento'))

    await waitFor(() => expect(result.current.isOtherKindValue).toBe(true))

    expect(result.current.options.map((option) => option.value)).toEqual(['Negozio'])
  })

  it('tipologia da própria categoria não é marcada para limpeza', async () => {
    useTypesByKind()

    const { result } = renderHookWithProviders(() => usePropertyTypeOptions('cat-res', 'Appartamento'))

    await waitFor(() => expect(result.current.hasTypes).toBe(true))

    expect(result.current.isOtherKindValue).toBe(false)
  })
})
