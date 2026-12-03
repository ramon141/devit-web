import { describe, expect, it } from 'vitest'
import { useForm } from 'react-hook-form'
import { renderWithProviders, userEvent } from '@/test'
import type { PersonFormValues } from '@/pages/crm/Clientes/schemas/personSchema'
import PersonContactSection from '@/pages/crm/Clientes/components/PersonFormFields/components/PersonContactSection'

let currentValues: () => PersonFormValues = () => ({}) as PersonFormValues

function Harness() {
  const form = useForm<PersonFormValues>({ defaultValues: { phone: '', secondaryPhone: '' } })
  currentValues = () => form.getValues()

  return <PersonContactSection form={form} />
}

describe('Contato do cliente: máscara de telefone', () => {
  it('formata o telefone enquanto digita e guarda o valor formatado no formulário', async () => {
    renderWithProviders(<Harness />)
    const input = document.querySelector<HTMLInputElement>('input[name="phone"]')!

    await userEvent.type(input, '3331125732')

    expect(input.value).toBe('333 1125732')
    expect(currentValues().phone).toBe('333 1125732')
  })

  it('formata o telefone secundário com o prefixo do país', async () => {
    renderWithProviders(<Harness />)
    const input = document.querySelector<HTMLInputElement>('input[name="secondaryPhone"]')!

    await userEvent.type(input, '+393331234567')

    expect(input.value).toBe('+39 333 1234567')
  })
})
