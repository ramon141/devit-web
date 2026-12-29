import { usePropertyDetailForm } from '@/pages/crm/Imoveis/Scheda/hooks/forms/usePropertyDetailForm'
import DettagliMainFields from '@/pages/crm/Imoveis/Scheda/components/fields/DettagliMainFields'
import DettagliStatoFields from '@/pages/crm/Imoveis/Scheda/components/fields/DettagliStatoFields'

type PropertyDettagliTabProps = {
  propertyId: string
  categoryId: string
  canSeeInternalNote: boolean
  onNext: () => void
}

function PropertyDettagliTab({ propertyId, categoryId, canSeeInternalNote, onNext }: PropertyDettagliTabProps) {
  const { form, isLoading, onSubmit } = usePropertyDetailForm(propertyId, onNext)

  if (isLoading) return null

  return (
    <form id="property-tab-form-dettagli" noValidate onSubmit={onSubmit} className="flex h-full min-h-0 flex-col">
      <div className="grid flex-1 min-h-0 content-start gap-4 overflow-y-auto p-1 pb-16 @sm:grid-cols-2">
        <DettagliMainFields form={form} categoryId={categoryId} />
        <DettagliStatoFields form={form} canSeeInternalNote={canSeeInternalNote} />
      </div>
    </form>
  )
}

export default PropertyDettagliTab
