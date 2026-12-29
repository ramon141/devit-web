import type { UseFormReturn } from 'react-hook-form'
import { useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { Auth, UserInfo } from '@/app/auth'
import { propertyControllerFind } from '@/api/generated/api'
import type { PropertyWithRelations } from '@/api/generated/models'
import PropertyBrokerHeader from '@/pages/crm/Imoveis/components/list/PropertyBrokerHeader'
import { cn } from '@/shared/lib/utils'
import { Tabs, TabsContent } from '@/components/ui/display/tabs'
import { usePropertyRequiredFields, type RequiredField } from '@/pages/crm/Imoveis/hooks/form/usePropertyRequiredFields'
import PropertySectionsSidebar from '@/pages/crm/Imoveis/components/form/PropertySectionsSidebar'
import PropertyFloatingMenu from '@/pages/crm/Imoveis/components/form/PropertyFloatingMenu'
import { useFloatingMenuPreference } from '@/pages/crm/Imoveis/hooks/form/useFloatingMenuPreference'
import PropertyGeneralTab from '@/pages/crm/Imoveis/components/tabs/PropertyGeneralTab'
import PropertyPriceTab from '@/pages/crm/Imoveis/components/tabs/PropertyPriceTab'
import PropertyLocationTab from '@/pages/crm/Imoveis/components/tabs/PropertyLocationTab'
import PropertyDescriptionTab from '@/pages/crm/Imoveis/components/tabs/PropertyDescriptionTab'
import PropertyDettagliTab from '@/pages/crm/Imoveis/Scheda/components/tabs/PropertyDettagliTab'
import PropertyCommercialeTab from '@/pages/crm/Imoveis/Scheda/components/tabs/PropertyCommercialeTab'
import PropertyIndustrialeTab from '@/pages/crm/Imoveis/Scheda/components/tabs/PropertyIndustrialeTab'
import PropertyTerrenoTab from '@/pages/crm/Imoveis/Scheda/components/tabs/PropertyTerrenoTab'
import PropertyListaAttesaTab from '@/pages/crm/Imoveis/Scheda/components/tabs/PropertyListaAttesaTab'
import PropertyStoricoTab from '@/pages/crm/Imoveis/Scheda/components/tabs/PropertyStoricoTab'
import PropertyTasseTab from '@/pages/crm/Imoveis/Scheda/components/tabs/PropertyTasseTab'
import PropertyFotoTab from '@/pages/crm/Imoveis/Scheda/components/tabs/PropertyFotoTab'
import PropertyDocumentiTab from '@/pages/crm/Imoveis/Scheda/components/tabs/PropertyDocumentiTab'
import { useState, type FormEvent } from 'react'
import PropertySitePreviewModal from '@/pages/crm/Imoveis/Scheda/components/parts/PropertySitePreviewModal'
import { usePropertySaveMode } from '@/pages/crm/Imoveis/contexts/PropertySaveModeContext'
import { createPropertySchema, type PropertyFormValues } from '@/pages/crm/Imoveis/schemas/propertySchema'
import { getNextStepValue, getPropertySteps, stepFields } from '@/pages/crm/Imoveis/schemas/propertySteps'

type PropertyFormFieldsProps = {
  form: UseFormReturn<PropertyFormValues>
  onSubmit: (event?: FormEvent) => void
  isSubmitting: boolean
  propertyId?: string
  property?: PropertyWithRelations
  responsibleBrokerId?: string
  activeTab: string
  onActiveTabChange: (value: string) => void
}

// Etapas cujo formulário próprio grava tudo (inclusive os formulários extras
// de preço, localização e descrição, que só rodam no submit da própria etapa)
const INDEPENDENT_TABS = [
  'dettagli',
  'commerciale',
  'industriale',
  'terreno',
  'prezzo',
  'localizzazione',
  'descrizione',
]

function PropertyFormFields({
  form,
  onSubmit,
  isSubmitting,
  propertyId,
  property,
  responsibleBrokerId,
  activeTab,
  onActiveTabChange,
}: PropertyFormFieldsProps) {
  const { t } = useTranslation('imoveis')
  const navigate = useNavigate()
  const saveMode = usePropertySaveMode()
  const [previewOpen, setPreviewOpen] = useState(false)
  const { floating, setFloating } = useFloatingMenuPreference()
  const canSeeInternalNote =
    !propertyId || Auth.isAdmin() || responsibleBrokerId === UserInfo.getUserId()

  // Só valida os campos da etapa atual; o save completo só acontece quando o
  // formulário inteiro está válido (campos obrigatórios vivem em etapas diferentes)
  async function isCodeTaken() {
    if (activeTab !== 'generale' || propertyId) return false

    const code = form.getValues('code')
    const found = await propertyControllerFind({ filter: { where: { code }, fields: { id: true }, limit: 1 } })
    if (found.length === 0) return false

    form.setError('code', { message: t('generalTab.codeExists') })
    return true
  }

  async function handleNext(event: FormEvent) {
    event.preventDefault()

    const isStepValid = await form.trigger(stepFields[activeTab])
    if (!isStepValid || (await isCodeTaken())) {
      if (saveMode) saveMode.stayRef.current = false
      return
    }

    const parsed = createPropertySchema(t).safeParse(form.getValues())

    if (parsed.success) {
      onSubmit(event)
      return
    }

    if (saveMode?.stayRef.current) {
      saveMode.stayRef.current = false
      goToInvalidStep(String(parsed.error.issues[0]?.path[0]))
      return
    }

    goToNextStep()
  }

  // Salvar com dados faltando em outra etapa: leva o usuário até o campo com erro
  function goToInvalidStep(field: string) {
    const stepValue = Object.entries(stepFields).find(([, fields]) => fields.some((f) => f === field))?.[0]

    if (stepValue) onActiveTabChange(stepValue)

    form.trigger()
  }

  // "Salvar" mantém a etapa atual aberta; "Próximo" avança
  function goToNextStep() {
    if (saveMode?.stayRef.current) {
      saveMode.stayRef.current = false
      return
    }

    onActiveTabChange(getNextStepValue(t, activeTab))
  }

  const requiredFields = usePropertyRequiredFields(form.control)

  // Leva até a etapa do campo pendente e dá foco nele
  function focusField(item: RequiredField) {
    onActiveTabChange(item.stepValue)

    setTimeout(() => {
      const element = document.getElementById(`property-field-${item.field}`)

      element?.scrollIntoView({ block: 'center' })
      element?.querySelector<HTMLElement>('input, textarea, button')?.focus()
    }, 100)
  }

  // Salvar da lateral: com dados faltando, abre a etapa do primeiro erro
  function handleSidebarSave() {
    const tabForm = document.getElementById(`property-tab-form-${activeTab}`)

    // Etapas com formulário próprio (detalhes, comercial...) gravam pelo próprio formulário
    if (INDEPENDENT_TABS.includes(activeTab) && tabForm instanceof HTMLFormElement) {
      if (saveMode) saveMode.stayRef.current = true

      tabForm.requestSubmit()
      return
    }

    const parsed = createPropertySchema(t).safeParse(form.getValues())

    if (!parsed.success) {
      goToInvalidStep(String(parsed.error.issues[0]?.path[0]))
      return
    }

    if (saveMode) saveMode.stayRef.current = true

    onSubmit()
  }

  const steps = getPropertySteps(t)

  const sections = steps.map((step) => ({
    ...step,
    locked: step.requiresId && !propertyId,
  }))

  const tabContentClassName =
    'flex-1 min-h-0 overflow-y-auto animate-in fade-in slide-in-from-bottom-2 duration-300'

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4 lg:flex-row">
      <div className="@container flex min-h-0 min-w-0 flex-1 flex-col rounded-xl bg-card px-4 pt-4 ring-1 ring-border">
        <h2 className="mb-4 shrink-0 text-sm font-bold text-foreground">
          {sections.find((section) => section.value === activeTab)?.label}
        </h2>

        <Tabs value={activeTab} onValueChange={(value) => onActiveTabChange(String(value))} className="min-w-0 flex-1 min-h-0">

          <TabsContent value="generale" className={tabContentClassName}>
            <PropertyGeneralTab form={form} onSubmit={handleNext} propertyId={propertyId} />
          </TabsContent>
          <TabsContent value="dettagli" className={tabContentClassName}>
            <PropertyDettagliTab
              propertyId={propertyId ?? ''}
              categoryId={form.watch('categoryId')}
              canSeeInternalNote={canSeeInternalNote}
              onNext={goToNextStep}
            />
          </TabsContent>
          <TabsContent value="foto" className={cn(tabContentClassName, 'p-1 pb-16')}>
            <PropertyFotoTab propertyId={propertyId ?? ''} />
          </TabsContent>
          <TabsContent value="documenti" className={cn(tabContentClassName, 'p-1 pb-16')}>
            <PropertyDocumentiTab propertyId={propertyId ?? ''} />
          </TabsContent>
          <TabsContent value="prezzo" className={tabContentClassName}>
            <PropertyPriceTab form={form} onSubmit={handleNext} propertyId={propertyId} />
          </TabsContent>
          <TabsContent value="localizzazione" className={tabContentClassName}>
            <PropertyLocationTab form={form} onSubmit={handleNext} propertyId={propertyId} />
          </TabsContent>
          <TabsContent value="descrizione" className={tabContentClassName}>
            <PropertyDescriptionTab form={form} onSubmit={handleNext} propertyId={propertyId} />
          </TabsContent>
          <TabsContent value="commerciale" className={tabContentClassName}>
            <PropertyCommercialeTab propertyId={propertyId ?? ''} onNext={goToNextStep} />
          </TabsContent>
          <TabsContent value="industriale" className={tabContentClassName}>
            <PropertyIndustrialeTab propertyId={propertyId ?? ''} onNext={goToNextStep} />
          </TabsContent>
          <TabsContent value="terreno" className={tabContentClassName}>
            <PropertyTerrenoTab propertyId={propertyId ?? ''} onNext={goToNextStep} />
          </TabsContent>
          <TabsContent value="tasse" className={cn(tabContentClassName, 'p-1 pb-16')}>
            <PropertyTasseTab propertyId={propertyId ?? ''} />
          </TabsContent>
          <TabsContent value="trasferimento" className={cn(tabContentClassName, 'p-1 pb-16')}>
            {property && (
              <PropertyBrokerHeader property={property} />
            )}
          </TabsContent>
          <TabsContent value="attesa" className={cn(tabContentClassName, 'p-1 pb-16')}>
            {propertyId && <PropertyListaAttesaTab propertyId={propertyId} />}
          </TabsContent>
          <TabsContent value="storico" className={cn(tabContentClassName, 'p-1 pb-16')}>
            {propertyId && <PropertyStoricoTab propertyId={propertyId} />}
          </TabsContent>
        </Tabs>
      </div>

      <PropertySectionsSidebar
        sections={sections}
        activeValue={activeTab}
        requiredFields={requiredFields.fields}
        isSubmitting={isSubmitting}
        onSelect={onActiveTabChange}
        onFocusField={focusField}
        onCancel={() => navigate('/gestionale/proprieta')}
        onSave={handleSidebarSave}
        onPreview={() => setPreviewOpen(true)}
        floating={floating}
        onFloatingChange={setFloating}
      />

      {floating && (
        <PropertyFloatingMenu sections={sections} activeValue={activeTab} onSelect={onActiveTabChange} />
      )}

      <PropertySitePreviewModal
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        form={form}
        propertyId={propertyId}
      />
    </div>
  )
}

export default PropertyFormFields
