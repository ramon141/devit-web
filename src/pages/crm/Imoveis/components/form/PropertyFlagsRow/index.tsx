import SiteFieldBadge from '@/components/form/SiteFieldBadge'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import { toggleBoxClass } from '@/shared/lib/toggleBox'
import { Controller, useWatch, type Control } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Switch } from '@/components/ui/form/switch'
import { Input } from '@/components/ui/form/input'
import FieldHint from '@/components/form/FieldHint'
import { PropertyStatus } from '@/api/generated/models'
import type { PropertyFormValues } from '@/pages/crm/Imoveis/schemas/propertySchema'

type PropertyFlagsRowProps = {
  control: Control<PropertyFormValues>
}

function PropertyFlagsRow({ control }: PropertyFlagsRowProps) {
  const { t } = useTranslation('imoveis')
  const featured = useWatch({ control, name: 'featured' })
  const status = useWatch({ control, name: 'status' })
  const useInChatbot = useWatch({ control, name: 'useInChatbot' })
  const publishedOnSite = useWatch({ control, name: 'publishedOnSite' })
  const isAvailable = status === PropertyStatus.available

  return (
    <div id="property-field-flags" className="grid grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] gap-2 @sm:col-span-2">
      <Controller
        control={control}
        name="featured"
        render={({ field }) => (
          <label className={toggleBoxClass}>
            <Switch checked={field.value} onCheckedChange={field.onChange} />
            {t('flagsRow.featured')}
            <SiteFieldBadge siteField="featured" />
          </label>
        )}
      />
      {featured && (
        <Controller
          control={control}
          name="featuredOrder"
          render={({ field }) => (
            <FormFieldWrapper label={t('flagsRow.featuredOrderLabel')}>
              <Input
                {...field}
                type="number"
                placeholder={t('flagsRow.featuredOrderPlaceholder')}
                className="w-40"
              />
            </FormFieldWrapper>
          )}
        />
      )}
      <Controller
        control={control}
        name="publishedOnSite"
        render={({ field }) => (
          <label className={toggleBoxClass}>
            <Switch checked={field.value} onCheckedChange={field.onChange} />
            {t('flagsRow.publishedOnSite')}
          </label>
        )}
      />
      <Controller
        control={control}
        name="useInChatbot"
        render={({ field }) => (
          <label className={toggleBoxClass}>
            <Switch checked={field.value} onCheckedChange={field.onChange} />
            {t('flagsRow.useInChatbot')}
          </label>
        )}
      />

      {!isAvailable && useInChatbot && (
        <FieldHint warning className="w-full">
          {t('hints.chatbotHidden')}
        </FieldHint>
      )}

      {!isAvailable && publishedOnSite && (
        <FieldHint className="w-full">{t('hints.siteStillVisible')}</FieldHint>
      )}
    </div>
  )
}

export default PropertyFlagsRow
