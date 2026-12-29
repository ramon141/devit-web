import { BuildingIcon, SparklesIcon, UserIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useCampaignPrefill } from '@/pages/crm/Marketing/hooks/campaigns/useCampaignPrefill'

// Aviso no topo da aba Invia quando a tela foi aberta pelo botão "Enviar ao cliente" da richiesta
function PrefillBanner() {
  const { t } = useTranslation('marketing')
  const { leadIds, propertyIds } = useCampaignPrefill()

  if (leadIds.length === 0 && propertyIds.length === 0) return null

  return (
    <div
      id="marketing-prefill-banner"
      className="grid gap-2 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 xl:col-span-2"
    >
      <p className="flex items-center gap-2 font-semibold text-amber-900">
        <SparklesIcon className="size-4" />
        {t('sendCampaign.prefill.title')}
      </p>

      <p className="text-amber-900/80">{t('sendCampaign.prefill.description')}</p>

      <div className="flex flex-wrap gap-x-6 gap-y-1 text-amber-950">
        <span className="flex items-center gap-1.5">
          <UserIcon className="size-4" />
          {t('sendCampaign.prefill.clients', { count: leadIds.length })}
        </span>

        <span className="flex items-center gap-1.5">
          <BuildingIcon className="size-4" />
          {t('sendCampaign.prefill.properties', { count: propertyIds.length })}
        </span>
      </div>
    </div>
  )
}

export default PrefillBanner
