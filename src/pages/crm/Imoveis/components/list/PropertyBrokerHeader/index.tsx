import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ArrowRightLeftIcon } from 'lucide-react'
import { Auth } from '@/app/auth'
import { Button } from '@/components/ui/display/button'
import ResponsibleBroker from '@/components/fields/ResponsibleBroker'
import type { PropertyWithRelations } from '@/api/generated/models'
import PropertyRegistrationInfo from '@/pages/crm/Imoveis/components/form/PropertyRegistrationInfo'
import PropertyTransferBrokerModal from '@/pages/crm/Imoveis/components/modals/PropertyTransferBrokerModal'

type PropertyBrokerHeaderProps = {
  property: PropertyWithRelations
}

// Corretor responsável em destaque no topo da ficha; a gestão pode transferir
function PropertyBrokerHeader({ property }: PropertyBrokerHeaderProps) {
  const { t } = useTranslation('imoveis')
  const [transferOpen, setTransferOpen] = useState(false)

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ResponsibleBroker broker={property.responsibleBroker} since={property.responsibleSince} />

        {Auth.isAdmin() && (
          <>
            <Button type="button" variant="outline" size="sm" onClick={() => setTransferOpen(true)}>
              <ArrowRightLeftIcon className="size-4" />
              {t('broker.transfer.button')}
            </Button>

            <PropertyTransferBrokerModal
              open={transferOpen}
              onOpenChange={setTransferOpen}
              propertyId={property.id ?? ''}
              currentBrokerId={property.responsibleBrokerId}
            />
          </>
        )}
      </div>

      <div className="mt-3 border-t border-border pt-3">
        <PropertyRegistrationInfo property={property} />
      </div>
    </div>
  )
}

export default PropertyBrokerHeader
