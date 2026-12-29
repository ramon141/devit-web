import { Controller, useFormState, type UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useState, type FormEvent } from 'react'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import SelectField from '@/components/fields/SelectField'
import ControlledInput from '@/components/form/ControlledInput'
import PropertyCategoryOwnerFields from '@/pages/crm/Imoveis/components/form/PropertyCategoryOwnerFields'
import PersonFormModal from '@/pages/crm/Clientes/components/PersonFormModal'
import { NewPersonRole } from '@/api/generated/models'
import { Auth } from '@/app/auth'
import PropertyResponsibleBrokerField from '@/pages/crm/Imoveis/components/form/PropertyResponsibleBrokerField'
import PropertyCodeField from '@/pages/crm/Imoveis/components/form/PropertyCodeField'
import PropertyFlagsRow from '@/pages/crm/Imoveis/components/form/PropertyFlagsRow'
import PropertyOwnersManager from '@/pages/crm/Imoveis/Scheda/components/managers/PropertyOwnersManager'
import {
  getPurposeOptions,
  getStatusOptions,
  type PropertyFormValues,
} from '@/pages/crm/Imoveis/schemas/propertySchema'

type PropertyGeneralTabProps = {
  form: UseFormReturn<PropertyFormValues>
  onSubmit: (event: FormEvent) => void
  propertyId?: string
}

function PropertyGeneralTab({ form, onSubmit, propertyId }: PropertyGeneralTabProps) {
  const { t } = useTranslation('imoveis')
  const { control } = form
  const { errors } = useFormState({ control })
  const [newOwnerOpen, setNewOwnerOpen] = useState(false)
  const showBroker = Auth.isAdmin() && !propertyId

  return (
    <>
      <form id="property-tab-form-generale" noValidate onSubmit={onSubmit} className="flex h-full min-h-0 flex-col">
        <div className="grid flex-1 min-h-0 content-start gap-4 overflow-y-auto p-1 pb-16 @sm:grid-cols-2">
          <FormFieldWrapper
            id="property-field-code"
            siteField="code"
            label={t('generalTab.codeLabel')}
            required
            error={errors.code?.message}
          >
            <PropertyCodeField form={form} />
          </FormFieldWrapper>

          <FormFieldWrapper
            id="property-field-title"
            siteField="title"
            label={t('generalTab.titleLabel')}
            required
            error={errors.title?.message}
          >
            <ControlledInput control={control} name="title" placeholder={t('generalTab.titlePlaceholder')} />
          </FormFieldWrapper>

          <PropertyCategoryOwnerFields control={control} errors={errors} onNewOwner={() => setNewOwnerOpen(true)} />

          {showBroker && (
            <div className="@sm:col-span-2 @2xl:col-span-1">
              <PropertyResponsibleBrokerField control={control} errors={errors} />
            </div>
          )}

          <FormFieldWrapper
            id="property-field-purpose"
            siteField="purpose"
            label={t('generalTab.purposeLabel')}
            required
            error={errors.purpose?.message}
          >
            <Controller
              control={control}
              name="purpose"
              render={({ field }) => (
                <SelectField value={field.value} onValueChange={field.onChange} options={getPurposeOptions(t)} />
              )}
            />
          </FormFieldWrapper>

          <div className={showBroker ? '@2xl:col-span-2' : undefined}>
            <FormFieldWrapper
              id="property-field-status"
              label={t('generalTab.statusLabel')}
              required
              error={errors.status?.message}
            >
              <Controller
                control={control}
                name="status"
                render={({ field }) => (
                  <SelectField value={field.value} onValueChange={field.onChange} options={getStatusOptions(t)} />
                )}
              />
            </FormFieldWrapper>
          </div>

          <PropertyFlagsRow control={control} />

          <PropertyOwnersManager propertyId={propertyId ?? ''} />
        </div>
      </form>

      {/* fora do <form>: o submit do cadastro borbulha pelo portal e salvaria o imóvel */}
      <PersonFormModal
        open={newOwnerOpen}
        onOpenChange={setNewOwnerOpen}
        defaultRole={NewPersonRole.owner}
        onCreated={(created) => {
          if (!created.id) return

          form.setValue('ownerId', created.id, {
            shouldDirty: true,
            shouldValidate: true,
          })
        }}
      />
    </>
  )
}

export default PropertyGeneralTab
