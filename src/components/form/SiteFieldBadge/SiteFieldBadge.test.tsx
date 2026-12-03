import { describe, expect, it } from 'vitest'
import { getPublicSiteFieldsControllerFindMockHandler } from '@/api/generated/api.msw'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import { renderWithProviders, screen, server, waitFor } from '@/test'

describe('indicador "Será exibido no site"', () => {
  it('aparece só nos campos que a API diz que vão para o site', async () => {
    server.use(
      getPublicSiteFieldsControllerFindMockHandler([{ key: 'title', apiPaths: ['title'] }]),
    )

    renderWithProviders(
      <>
        <FormFieldWrapper label="Titolo" siteField="title">
          <input />
        </FormFieldWrapper>

        <FormFieldWrapper label="Proprietario" siteField="ownerId">
          <input />
        </FormFieldWrapper>

        <FormFieldWrapper label="Note">
          <input />
        </FormFieldWrapper>
      </>,
    )

    await waitFor(() => expect(document.querySelectorAll('[data-site-field]')).toHaveLength(1))

    expect(document.querySelector('[data-site-field="title"]')).toBeInTheDocument()
    expect(screen.getByLabelText('Sarà visibile sul sito')).toBeInTheDocument()
  })
})
