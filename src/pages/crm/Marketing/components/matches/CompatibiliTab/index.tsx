import { useState } from 'react'
import { MarketingCampaignControllerSendBodyChannel } from '@/api/generated/models/marketingCampaignControllerSendBodyChannel'
import { useCompatibleMatches } from '@/pages/crm/Marketing/hooks/matches/useCompatibleMatches'
import { useMatchSelection } from '@/pages/crm/Marketing/hooks/matches/useMatchSelection'
import { useSendCompatible } from '@/pages/crm/Marketing/hooks/matches/useSendCompatible'
import MatchesSummary from '@/pages/crm/Marketing/components/matches/MatchesSummary'
import MatchesList from './MatchesList'
import MatchesToolbar from './MatchesToolbar'

// Compatibilidades ainda sem contato: a equipe marca várias linhas e envia direto daqui
function CompatibiliTab() {
  const [channel, setChannel] = useState<MarketingCampaignControllerSendBodyChannel>(
    MarketingCampaignControllerSendBodyChannel.email,
  )
  const isEmail = channel === MarketingCampaignControllerSendBodyChannel.email
  const { groups, isLoading } = useCompatibleMatches()
  const selection = useMatchSelection(groups.flatMap((group) => group.items), isEmail)
  const { handleSend, sending } = useSendCompatible(selection.clear)

  return (
    <div id="marketing-matches-card" className="grid gap-3">
      <MatchesSummary
        {...{ groups, isLoading, isEmail }}
        isReachable={selection.isReachable}
      />

      <MatchesToolbar
        channel={channel}
        onChannelChange={setChannel}
        selectableCount={selection.selectable.length}
        allSelected={selection.allSelected}
        onToggleAll={selection.toggleAll}
        clients={new Set(selection.picked.map((match) => match.leadId)).size}
        properties={selection.picked.length}
        sending={sending}
        onSend={() => handleSend(channel, selection.picked)}
      />

      <MatchesList {...{ groups, isLoading, isEmail, selection }} />
    </div>
  )
}

export default CompatibiliTab
