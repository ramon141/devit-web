import { describe, expect, it } from 'vitest'
import type { SiteDetail } from '@/shared/lib/site/types'
import { validValues } from '@/pages/crm/Imoveis/schemas/imoveisTestHelpers'
import {
  buildSitePreview,
  getSiteVisibility,
  SITE_DETAIL_KEYS,
} from '@/pages/crm/Imoveis/Scheda/preview/buildSitePreview'
import type { SitePreviewInput } from '@/pages/crm/Imoveis/Scheda/preview/sitePreviewTypes'

// Se o contrato da API pública mudar (cliente regenerado), este objeto deixa de compilar:
// é o aviso para atualizar SITE_DETAIL_KEYS e o preview junto
const API_DETAIL_KEYS: Record<keyof SiteDetail, true> = {
  id: true, slug: true, instagramUrl: true, tiktokUrl: true, code: true, title: true,
  purpose: true, price: true, areaSqm: true, bedrooms: true, bathrooms: true, featured: true,
  coverPhotoUrl: true, category: true, description: true, condoFee: true, parkingSpots: true,
  zone: true, address: true, photos: true, documents: true, features: true, detail: true,
  additionalDetail: true, locationDetail: true,
}

const SECRET = 'SEGREDO-NAO-PODE-APARECER'

function buildInput(overrides: Partial<SitePreviewInput> = {}): SitePreviewInput {
  return {
    values: {
      ...validValues,
      description: 'Descrizione pubblica',
      street: 'Via Picenna',
      areaSqm: '100',
    },
    category: { name: 'Appartamento', slug: 'appartamento' },
    neighborhood: { name: 'Centro', zoneName: 'San Giorgio a Cremano' },
    features: [{ category: 'amenity', featureKey: 'elevator' }],
    photos: [],
    ...overrides,
  }
}

describe('buildSitePreview', () => {
  it('tem exatamente as chaves que a API pública devolve no detalhe', () => {
    const preview = buildSitePreview(buildInput())

    expect(Object.keys(preview).sort()).toEqual([...SITE_DETAIL_KEYS].sort())
    expect(Object.keys(API_DETAIL_KEYS).sort()).toEqual([...SITE_DETAIL_KEYS].sort())
  })

  it('usa os dados do formulário e do que ainda não foi salvo', () => {
    const preview = buildSitePreview(buildInput())

    expect(preview).toMatchObject({
      code: 'AP-100',
      title: 'Bilocale Vomero',
      price: 300000,
      areaSqm: 100,
      bedrooms: 2,
      description: 'Descrizione pubblica',
      category: { name: 'Appartamento', slug: 'appartamento' },
      zone: { slug: 'san-giorgio-a-cremano', name: 'San Giorgio a Cremano' },
    })
    expect(preview.address).toMatchObject({ street: 'Via Picenna', city: 'Napoli', neighborhood: 'Centro' })
  })

  it('não deixa sair número, complemento, CAP, legenda, documentos nem coordenada', () => {
    const preview = buildSitePreview(
      buildInput({
        values: { ...validValues, street: 'Via Picenna' },
        locationDetail: { floorNumber: 4, totalFloors: 5, hasElevator: true },
        photos: [{ url: 'http://foto.jpg', cover: true }],
      })
    )

    expect(preview.address?.number).toBeNull()
    expect(preview.address?.complement).toBeNull()
    expect(preview.address?.postalCode).toBeNull()
    expect(preview.photos?.[0]?.caption).toBeNull()
    expect(preview.documents).toEqual([])
    expect(preview.locationDetail).toMatchObject({
      floorNumber: 4,
      totalUnitsInBuilding: null,
      latitude: null,
      longitude: null,
    })
  })

  it('campos privados do formulário (descrição interna, número, CAP) não entram no resultado', () => {
    const preview = buildSitePreview(
      buildInput({
        values: {
          ...validValues,
          internalDescription: SECRET,
          number: SECRET,
          complement: SECRET,
          postalCode: SECRET,
          ownerId: SECRET,
        } as SitePreviewInput['values'],
      })
    )

    expect(JSON.stringify(preview)).not.toContain(SECRET)
  })

  it('preço oculto na internet não aparece; aluguel usa o preço de aluguel', () => {
    const hidden = buildSitePreview(buildInput({ detail: { hiddenOnInternet: true } }))
    const rent = buildSitePreview(
      buildInput({ values: { ...validValues, purpose: 'rent', rentPrice: '900', salePrice: '300000' } })
    )

    expect(hidden.price).toBeNull()
    expect(rent.price).toBe(900)
  })

  it('a capa é a foto marcada como capa, senão a primeira', () => {
    const withCover = buildSitePreview(
      buildInput({ photos: [{ url: 'a.jpg' }, { url: 'b.jpg', cover: true }] })
    )
    const withoutCover = buildSitePreview(buildInput({ photos: [{ url: 'a.jpg' }, { url: 'b.jpg' }] }))

    expect(withCover.coverPhotoUrl).toBe('b.jpg')
    expect(withoutCover.coverPhotoUrl).toBe('a.jpg')
  })
})

describe('getSiteVisibility', () => {
  it('segue a regra da API pública: publicado e com situação que aparece', () => {
    expect(getSiteVisibility('available', true)).toBe('visible')
    expect(getSiteVisibility('reserved', true)).toBe('visible')
    expect(getSiteVisibility('available', false)).toBe('notPublished')
    expect(getSiteVisibility('unavailable', true)).toBe('hiddenStatus')
    expect(getSiteVisibility('to_republish', true)).toBe('hiddenStatus')
  })
})
