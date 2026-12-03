import { useTranslation } from 'react-i18next'
import dayjs from 'dayjs'
import { Badge } from '@/components/ui/display/badge'
import type { PropertyWithRelations } from '@/api/generated/models'
import { getPurposeOptions, getStatusOptions } from '@/pages/crm/Imoveis/schemas/propertySchema'
import { getPropertyStatusColor } from '@/pages/crm/Imoveis/schemas/propertyStatusColors'
import { getOptionLabel } from '@/shared/utils/convert/getOptionLabel'

type PropertyCardHeaderProps = {
  property: PropertyWithRelations
}

function isNew(createdAt?: string) {
  return !!createdAt && dayjs().diff(dayjs(createdAt), 'day') <= 7
}

// Linha de identificação: finalidade, referência e situação
function PropertyCardHeader({ property }: PropertyCardHeaderProps) {
  const { t } = useTranslation('imoveis')

  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
      <span className="font-semibold uppercase tracking-wide text-primary-foreground
        rounded bg-primary px-1.5 py-0.5">
        {getOptionLabel(getPurposeOptions(t), property.purpose)}
      </span>

      <span className="font-medium text-muted-foreground">
        {t('card.reference', { code: property.code })}
      </span>

      {isNew(property.createdAt) && <Badge variant="secondary">{t('card.new')}</Badge>}

      <span className="flex items-center gap-1.5 text-muted-foreground">
        <span
          className={`size-2 rounded-full ${getPropertyStatusColor(property.status).dot}`}
        />
        {getOptionLabel(getStatusOptions(t), property.status)}
      </span>
    </div>
  )
}

export default PropertyCardHeader
