import { useTranslation } from 'react-i18next'
import {
  BadgeCheckIcon,
  BathIcon,
  BedDoubleIcon,
  CarIcon,
  RulerIcon,
  UserRoundIcon,
} from 'lucide-react'
import type { PropertyWithRelations } from '@/api/generated/models'
import BrokerChip from '@/components/fields/BrokerChip'

type PropertyCardFooterProps = {
  property: PropertyWithRelations
}

// Características do imóvel e responsáveis, em uma linha discreta
function PropertyCardFooter({ property }: PropertyCardFooterProps) {
  const { t } = useTranslation('imoveis')

  const features = [
    { label: t('card.area'), icon: RulerIcon, value: property.areaSqm, unit: ' m²' },
    { label: t('card.bedrooms'), icon: BedDoubleIcon, value: property.bedrooms, unit: '' },
    { label: t('card.bathrooms'), icon: BathIcon, value: property.bathrooms, unit: '' },
    { label: t('card.parkingSpots'), icon: CarIcon, value: property.parkingSpots, unit: '' },
  ].filter((feature) => feature.value != null)

  return (
    <div className="mt-auto flex flex-col gap-1 pt-2 text-xs text-muted-foreground">
      {features.length > 0 && (
        <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-foreground">
          {features.map(({ label, icon: Icon, value, unit }) => (
            <span key={label} title={label} className="flex items-center gap-1.5">
              <Icon className="size-4 text-muted-foreground" />
              {value}
              {unit}
            </span>
          ))}
        </p>
      )}

      <p className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
        <span className="flex min-w-0 items-center gap-1">
          <UserRoundIcon className="size-3.5 shrink-0" />
          <span className="truncate">{property.owner?.name ?? '—'}</span>
        </span>

        <span className="flex min-w-0 items-center gap-1">
          <BadgeCheckIcon className="size-3.5 shrink-0" />
          <BrokerChip broker={property.responsibleBroker} />
        </span>
      </p>
    </div>
  )
}

export default PropertyCardFooter
