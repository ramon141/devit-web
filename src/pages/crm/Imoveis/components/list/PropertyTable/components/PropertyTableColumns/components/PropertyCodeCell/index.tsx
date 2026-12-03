import type { TFunction } from 'i18next'
import { Badge } from '@/components/ui/display/badge'
import type { PropertyWithRelations } from '@/api/generated/models'
import { getMediationDaysLeft } from '@/shared/utils/property/mediationExpiry'

// Contrato de intermediação perto do vencimento: código em vermelho e aviso com os dias restantes
function PropertyCodeCell({ property, t }: { property: PropertyWithRelations; t: TFunction<'imoveis'> }) {
  const daysLeft = getMediationDaysLeft(property)
  if (daysLeft === null) return <span className="font-medium">{property.code}</span>

  return (
    <span className="flex flex-col gap-1">
      <span className="font-medium text-destructive">{property.code}</span>
      <Badge variant="destructive">{t('table.mediationExpiring', { count: daysLeft })}</Badge>
    </span>
  )
}

export default PropertyCodeCell
