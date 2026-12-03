import { SendIcon } from 'lucide-react'
import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import i18n from '@/i18n'
import { Button } from '@/components/ui/display/button'
import { Input } from '@/components/ui/form/input'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import SelectField from '@/components/fields/SelectField'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form/form'
import InputMoney from '@/components/form/InputMoney'
import ComponentSection from '@/pages/system/Componentes/components/layout/ComponentSection'

function createPropertyFormSchema() {
  return z.object({
    title: z.string().min(3, i18n.t('form.titleError', { ns: 'componentes' })),
    type: z.string().min(1, i18n.t('form.typeError', { ns: 'componentes' })),
    price: z.string().optional(),
  })
}

type PropertyFormValues = z.infer<ReturnType<typeof createPropertyFormSchema>>

function FormSection() {
  const { t } = useTranslation('componentes')
  const [submitted, setSubmitted] = useState<PropertyFormValues | null>(null)

  const form = useForm<PropertyFormValues>({
    resolver: zodResolver(createPropertyFormSchema()),
    defaultValues: { title: '', type: '', price: undefined },
  })
  const price = useWatch({ control: form.control, name: 'price' })

  const propertyTypes = [
    { value: 'villa', label: t('propertyTypes.villa') },
    { value: 'appartamento', label: t('propertyTypes.appartamento') },
    { value: 'attico', label: t('propertyTypes.attico') },
  ]

  function onSubmit(values: PropertyFormValues) {
    setSubmitted(values)
  }

  return (
    <ComponentSection
      id="form"
      title={t('form.title')}
      description={t('form.description')}
    >
      <Form {...form}>
        <form noValidate
          onSubmit={form.handleSubmit(onSubmit)}
          className="grid max-w-md gap-4"
        >
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('form.titleField')}</FormLabel>
                <FormControl>
                  <Input placeholder={t('form.titlePlaceholder')} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Controller
            control={form.control}
            name="type"
            render={({ field, fieldState }) => (
              <FormFieldWrapper label={t('form.typeField')}>
                <SelectField
                  value={field.value}
                  onValueChange={field.onChange}
                  options={propertyTypes}
                  placeholder={t('form.typePlaceholder')}
                  error={fieldState.error?.message}
                />
              </FormFieldWrapper>
            )}
          />

          <InputMoney
            name="price"
            label={t('form.priceLabel')}
            value={price}
            setValue={(value) => form.setValue('price', value)}
          />

          <Button type="submit" className="w-fit">
            <SendIcon data-icon="inline-start" />
            {t('form.submit')}
          </Button>
        </form>
      </Form>

      {submitted && (
        <pre className="overflow-x-auto rounded-lg border border-border bg-muted p-3 text-xs">
          {JSON.stringify(submitted, null, 2)}
        </pre>
      )}
    </ComponentSection>
  )
}

export default FormSection
