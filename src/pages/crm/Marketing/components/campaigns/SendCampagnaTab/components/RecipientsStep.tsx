import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import ChannelPicker from '@/pages/crm/Marketing/components/campaigns/ChannelPicker'
import RecipientGroupDialog from '@/pages/crm/Marketing/components/campaigns/RecipientGroupDialog'
import type { GroupKind } from '@/pages/crm/Marketing/utils/leadGroup'
import type { Campaign } from '../types'
import RecipientTabs from './RecipientTabs'
import StepCard from './StepCard'

interface RecipientsStepProps {
  campaign: Campaign
  whatsappUnavailableReason: string | null
}

function RecipientsStep({ campaign, whatsappUnavailableReason }: RecipientsStepProps) {
  const { t } = useTranslation('marketing')
  const [groupKind, setGroupKind] = useState<GroupKind | null>(null)

  return (
    <StepCard step={1} title={t('sendCampaign.recipientsTitle')}>
      <ChannelPicker
        channel={campaign.channel}
        onChange={campaign.setChannel}
        whatsappUnavailableReason={whatsappUnavailableReason}
      />

      <RecipientTabs campaign={campaign} onSelectGroup={setGroupKind} />

      {groupKind && (
        <RecipientGroupDialog
          kind={groupKind}
          open
          onOpenChange={(open) => !open && setGroupKind(null)}
          isEmail={campaign.isEmail}
          optedOutPersonIds={campaign.optedOutPersonIds}
          onConfirm={groupKind === 'lead' ? campaign.addLeads : campaign.addPeople}
        />
      )}
    </StepCard>
  )
}

export default RecipientsStep
