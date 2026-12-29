import SiteFieldBadge from '@/components/form/SiteFieldBadge'
import { toggleBoxClass } from '@/shared/lib/toggleBox'
import { InfoIcon } from 'lucide-react'
import { Controller, type UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Input } from '@/components/ui/form/input'
import { Switch } from '@/components/ui/form/switch'
import { Separator } from '@/components/ui/display/separator'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/overlay/tooltip'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import type { PriceDetailFormValues } from '@/pages/crm/Imoveis/Scheda/hooks/forms/usePropertyPriceDetailForm'

type PropertyPriceDetailSectionProps = {
  form: UseFormReturn<PriceDetailFormValues>
}

// Campos de "opções de preço": sem <form noValidate>/botão próprio, o submit é
// disparado junto com o botão "Próximo" do wizard (ver PropertyPriceTab)
function PropertyPriceDetailSection({ form }: PropertyPriceDetailSectionProps) {
  const { t } = useTranslation('imoveis')
  const { register, control } = form

  const flagFields = ([
    'negotiable',
    'priceFrom',
    'hiddenOnPrint',
    'hiddenOnInternet',
    'boxIncludedInPrice',
    'auction',
  ] as const).map((name) => ({
    name,
    label: t(`scheda.priceDetailSection.flags.${name}`),
    hint: t(`scheda.priceDetailSection.flags.${name}Hint`),
  }))

  return (
    <div className="grid gap-4 @sm:col-span-2 @sm:grid-cols-2">
      <Separator className="@sm:col-span-2" />
      <p className="text-sm font-medium @sm:col-span-2">{t('scheda.priceDetailSection.title')}</p>

      <div className="@sm:col-span-2">
        <FormFieldWrapper label={t('scheda.priceDetailSection.estimatedValueLabel')}>
          <Input {...register('estimatedValue')} type="number" />
        </FormFieldWrapper>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] gap-2 @sm:col-span-2">
        {flagFields.map((flag) => (
          <Controller
            key={flag.name}
            control={control}
            name={flag.name}
            render={({ field }) => (
              <label className={toggleBoxClass}>
                <Switch checked={field.value} onCheckedChange={field.onChange} />
                {flag.label}
                <SiteFieldBadge siteField={`detail.${flag.name}`} />

                <Tooltip>
                  <TooltipTrigger render={<InfoIcon className="size-4 text-muted-foreground" />} />
                  <TooltipContent className="max-w-xs">{flag.hint}</TooltipContent>
                </Tooltip>
              </label>
            )}
          />
        ))}
      </div>
    </div>
  )
}

export default PropertyPriceDetailSection
