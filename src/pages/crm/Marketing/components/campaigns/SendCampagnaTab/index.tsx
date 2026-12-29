import { useTranslation } from 'react-i18next'
import CheckboxListPicker from '@/pages/crm/Marketing/components/campaigns/CheckboxListPicker'
import PrefillBanner from '@/pages/crm/Marketing/components/campaigns/PrefillBanner'
import { useSendCampaign } from '@/pages/crm/Marketing/hooks/campaigns/useSendCampaign'
import { useWhatsappUnavailableReason } from '@/pages/crm/Marketing/hooks/campaigns/useWhatsappUnavailableReason'
import ContentStep from './components/ContentStep'
import RecipientsStep from './components/RecipientsStep'
import SendFooter from './components/SendFooter'
import StepCard from './components/StepCard'

function SendCampagnaTab() {
  const { t } = useTranslation('marketing')
  const campaign = useSendCampaign()
  const whatsappUnavailableReason = useWhatsappUnavailableReason()

  // A conexão pode cair com o canal já escolhido: o envio também precisa travar
  const channelBlocked = !campaign.isEmail && whatsappUnavailableReason !== null

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <PrefillBanner />

      <RecipientsStep {...{ campaign, whatsappUnavailableReason }} />

      <StepCard step={2} title={t('sendCampaign.propertiesTitle')}>
        <CheckboxListPicker
          items={campaign.propertyOptions}
          selectedIds={campaign.propertyIds}
          onToggle={campaign.toggleProperty}
          search={campaign.propertySearch}
          onSearchChange={campaign.setPropertySearch}
          searchPlaceholder={t('sendCampaign.searchPropertiesPlaceholder')}
          emptyMessage={t('sendCampaign.noProperties')}
          listClassName="h-[27rem]"
        />
      </StepCard>

      <ContentStep campaign={campaign} />

      <SendFooter campaign={campaign} blocked={channelBlocked} />
    </div>
  )
}

export default SendCampagnaTab
