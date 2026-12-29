import { toggleBoxClass } from '@/shared/lib/toggleBox'
import { Controller, type UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Checkbox } from '@/components/ui/form/checkbox'
import { Label } from '@/components/ui/form/label'
import type { LeadFormValues } from '@/pages/crm/Clientes/Leads/schemas/leadSchema'

type FeatureName = keyof Pick<
  LeadFormValues,
  | 'wantsElevator'
  | 'wantsParking'
  | 'wantsTerrace'
  | 'wantsBalcony'
  | 'wantsGarden'
  | 'wantsCondominium'
  | 'wantsLowFloor'
  | 'wantsMidFloor'
  | 'wantsHighFloor'
  | 'wantsTopFloor'
  | 'wantsBarrierFree'
>

const FEATURES: FeatureName[] = [
  'wantsElevator',
  'wantsParking',
  'wantsTerrace',
  'wantsBalcony',
  'wantsGarden',
  'wantsCondominium',
  'wantsLowFloor',
  'wantsMidFloor',
  'wantsHighFloor',
  'wantsTopFloor',
  'wantsBarrierFree',
]

type LeadFeatureFieldsProps = {
  form: UseFormReturn<LeadFormValues>
}

// Características exigidas pelo cliente; desmarcado = indiferente
function LeadFeatureFields({ form }: LeadFeatureFieldsProps) {
  const { t } = useTranslation('clientes')

  return (
    <div id="modal-field-features" className="grid gap-2 sm:col-span-2">
      <span className="text-sm font-medium">{t('leadFormFields.features')}</span>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {FEATURES.map((feature) => (
          <Controller
            key={feature}
            control={form.control}
            name={feature}
            render={({ field }) => (
              <Label className={toggleBoxClass}>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={(checked) => field.onChange(checked === true)}
                />
                {t(`leadFormFields.${feature}`)}
              </Label>
            )}
          />
        ))}
      </div>
    </div>
  )
}

export default LeadFeatureFields
