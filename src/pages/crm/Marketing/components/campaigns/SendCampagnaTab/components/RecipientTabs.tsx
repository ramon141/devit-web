import { useTranslation } from 'react-i18next'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/display/tabs'
import type { GroupKind } from '@/pages/crm/Marketing/utils/leadGroup'
import type { Campaign } from '../types'
import RecipientList from './RecipientList'

interface RecipientTabsProps {
  campaign: Campaign
  onSelectGroup: (kind: GroupKind) => void
}

function RecipientTabs({ campaign, onSelectGroup }: RecipientTabsProps) {
  const { t } = useTranslation('marketing')

  return (
    <Tabs defaultValue={campaign.leadIds.length ? 'lead' : 'person'} className="gap-3">
      <TabsList className="w-full">
        <TabsTrigger value="person">
          {t('sendCampaign.peopleTitle')} ({campaign.personIds.length})
        </TabsTrigger>
        <TabsTrigger value="lead">
          {t('sendCampaign.leadsTitle')} ({campaign.leadIds.length})
        </TabsTrigger>
      </TabsList>

      <TabsContent value="person">
        <RecipientList
          items={campaign.personOptions}
          selectedIds={campaign.personIds}
          onToggle={campaign.togglePerson}
          search={campaign.personSearch}
          onSearchChange={campaign.setPersonSearch}
          searchPlaceholder={t('sendCampaign.searchPeoplePlaceholder')}
          emptyMessage={t('sendCampaign.noPeople')}
          onSelectGroup={() => onSelectGroup('person')}
        />
      </TabsContent>

      <TabsContent value="lead">
        <RecipientList
          items={campaign.leadOptions}
          selectedIds={campaign.leadIds}
          onToggle={campaign.toggleLead}
          search={campaign.leadSearch}
          onSearchChange={campaign.setLeadSearch}
          searchPlaceholder={t('sendCampaign.searchLeadsPlaceholder')}
          emptyMessage={t('sendCampaign.noLeads')}
          onSelectGroup={() => onSelectGroup('lead')}
        />
      </TabsContent>
    </Tabs>
  )
}

export default RecipientTabs
