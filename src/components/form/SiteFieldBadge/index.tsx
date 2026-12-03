import { GlobeIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/overlay/tooltip'
import { useSiteFieldKeys } from '@/shared/hooks/ui/useSiteFieldKeys'

type SiteFieldBadgeProps = {
  // Chave do campo na lista de campos publicados (ex.: "title", "detail.subtype")
  siteField: string
}

// Ícone de globo ao lado do rótulo dos campos que aparecem no site público
function SiteFieldBadge({ siteField }: SiteFieldBadgeProps) {
  const { t } = useTranslation('common')
  const siteFields = useSiteFieldKeys()

  if (!siteFields.has(siteField)) return null

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <GlobeIcon
            data-site-field={siteField}
            aria-label={t('siteField.tooltip')}
            className="ml-1 inline size-3.5 align-text-bottom text-sky-600"
          />
        }
      />
      <TooltipContent className="max-w-xs">{t('siteField.tooltip')}</TooltipContent>
    </Tooltip>
  )
}

export default SiteFieldBadge
