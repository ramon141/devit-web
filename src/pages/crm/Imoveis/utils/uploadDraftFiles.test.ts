import { describe, expect, it } from 'vitest'
import { http, HttpResponse } from 'msw'
import { server } from '@/test/mocks/server'
import { uploadDraftFiles } from '@/pages/crm/Imoveis/utils/uploadDraftFiles'

const file = (originalName: string) => ({ originalName, mimeType: 'image/jpeg', bodyBase64: 'eA==' })

describe('uploadDraftFiles', () => {
  it('envia um arquivo por vez e devolve os nomes dos que falharam', async () => {
    const sent: number[] = []

    server.use(
      http.patch('*/properties/:id', async ({ request }) => {
        const body = (await request.json()) as { photos: Array<{ originalName: string }> }
        sent.push(body.photos.length)

        return new HttpResponse(null, { status: body.photos[0]?.originalName === 'b.jpg' ? 422 : 204 })
      }),
    )

    const failed = await uploadDraftFiles('1', { photos: [file('a.jpg'), file('b.jpg'), file('c.jpg')], documents: [] })

    expect(sent).toEqual([1, 1, 1])
    expect(failed).toEqual(['b.jpg'])
  })
})
