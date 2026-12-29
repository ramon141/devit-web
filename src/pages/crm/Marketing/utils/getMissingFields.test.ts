import { describe, expect, it } from 'vitest'
import { getMissingFields } from './getMissingFields'

describe('getMissingFields', () => {
  it('e-mail sem assunto e com editor vazio não pode ser enviado', () => {
    const html = '<html><head><style>p{}</style></head><body><table></table></body></html>'

    expect(getMissingFields(true, ' ', html)).toEqual(['subjectLabel', 'contentLabel'])
  })

  it('aceita e-mail só com imagem e WhatsApp sem assunto', () => {
    expect(getMissingFields(true, 'Oi', '<body><img src="a.png"></body>')).toEqual([])
    expect(getMissingFields(false, '', 'Oi')).toEqual([])
  })
})
