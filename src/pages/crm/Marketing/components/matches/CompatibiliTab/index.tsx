import { ChevronDownIcon, MailIcon, MessageCircleIcon, SendIcon } from 'lucide-react'
import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import { useTranslation } from 'react-i18next'
import {
  getMarketingCampaignControllerListQueryKey,
  useLeadPropertyControllerFind,
  useMarketingCampaignControllerSend,
} from '@/api/generated/api'
import { MarketingCampaignControllerSendBodyChannel } from '@/api/generated/models/marketingCampaignControllerSendBodyChannel'
import { MarketingCampaignControllerSendBodyLayout } from '@/api/generated/models/marketingCampaignControllerSendBodyLayout'
import { usePromisePopup } from '@/app/contexts/PromisePopupContext'
import { getErrorMessageFromRequest, type ApiErrorResponse } from '@/shared/utils/errors/getErrorMessageFromRequest'
import { LeadPropertyContactStatus } from '@/api/generated/models'
import { Badge } from '@/components/ui/display/badge'
import { Button } from '@/components/ui/display/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/display/card'
import AddLeadContact from '@/pages/crm/Marketing/components/matches/AddLeadContact'
import { Checkbox } from '@/components/ui/form/checkbox'

const MAX_MATCHES = 200
const MAX_PER_LEAD = 10 // imóveis exibidos por cliente

// Compatibilidades ainda sem contato: a equipe marca várias linhas e envia direto daqui, sem passar pela aba Invia
function CompatibiliTab() {
  const { t } = useTranslation('marketing')
  const queryClient = useQueryClient()
  const { promisePopup } = usePromisePopup()
  const { mutateAsync: send, isPending: sending } = useMarketingCampaignControllerSend()
  const [channel, setChannel] = useState<MarketingCampaignControllerSendBodyChannel>(
    MarketingCampaignControllerSendBodyChannel.email,
  )
  const isEmail = channel === MarketingCampaignControllerSendBodyChannel.email
  const [selected, setSelected] = useState<string[]>([])
  const [expanded, setExpanded] = useState<string[]>([])

  const { data, isLoading } = useLeadPropertyControllerFind({
    filter: {
      where: { contactStatus: LeadPropertyContactStatus.to_contact },
      include: [{ relation: 'lead' }, { relation: 'property' }],
      order: ['matchScore DESC', 'matchedAt DESC'],
      limit: MAX_MATCHES,
    },
  })

  const allMatches = (data ?? []).filter((match) => match.id && match.lead && match.property)

  // Cada cliente tem no máximo os 10 imóveis mais compatíveis (a lista já vem ordenada pela nota)
  const shownPerLead = new Map<string, number>()
  const hiddenPerLead = new Map<string, number>()
  const matches = allMatches.filter((match) => {
    const shown = shownPerLead.get(match.leadId) ?? 0

    if (shown >= MAX_PER_LEAD) {
      hiddenPerLead.set(match.leadId, (hiddenPerLead.get(match.leadId) ?? 0) + 1)

      return false
    }

    shownPerLead.set(match.leadId, shown + 1)

    return true
  })
  // Sem e-mail (ou telefone, no WhatsApp) o cliente não pode ser marcado
  const isReachable = (match: (typeof matches)[number]) => Boolean(isEmail ? match.lead?.email : match.lead?.phone)
  const selectable = matches.filter(isReachable)
  const picked = selectable.filter((match) => selected.includes(match.id ?? ''))
  const allSelected = selectable.length > 0 && picked.length === selectable.length
  const leadIds = [...new Set(picked.map((match) => match.leadId))]
  const propertyIds = [...new Set(picked.map((match) => match.propertyId))]

  // Cada cliente recebe só os imóveis marcados para ele
  const leadProperties = leadIds.map((leadId) => ({
    leadId,
    propertyIds: picked.filter((match) => match.leadId === leadId).map((match) => match.propertyId),
  }))

  function handleSend() {
    // Modelo próprio e fixo: assunto, texto e cartões dos imóveis são montados pelo servidor
    const promise = send({
      data: {
        channel,
        personIds: [],
        leadIds,
        leadProperties,
        layout: MarketingCampaignControllerSendBodyLayout.compatible,
        propertyIds,
      },
    })

    promisePopup(promise, {
      pending: t('sendCampaign.pending'),
      success: (result) => {
        queryClient.invalidateQueries({ queryKey: getMarketingCampaignControllerListQueryKey() })
        setSelected([])

        return t('sendCampaign.success', {
          sent: result.sent ?? 0,
          failed: result.failed ?? 0,
          skipped: result.skipped ?? 0,
        })
      },
      error: (error: AxiosError<ApiErrorResponse>) => getErrorMessageFromRequest(error, t('sendCampaign.error')),
    })
  }

  function toggle(id: string) {
    setSelected((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))
  }

  // Agrupa por cliente, mantendo a ordem em que cada um aparece primeiro
  const byLead = new Map<string, typeof matches>()

  matches.forEach((match) => byLead.set(match.leadId, [...(byLead.get(match.leadId) ?? []), match]))

  const groups = [...byLead].map(([leadId, items]) => ({
    leadId,
    name: items[0]?.lead?.name ?? '',
    items,
    hidden: hiddenPerLead.get(leadId) ?? 0,
  }))

  function toggleGroup(items: typeof matches) {
    const ids = items.filter(isReachable).map((match) => match.id ?? '')
    const every = ids.every((id) => selected.includes(id))

    setSelected((current) => (every ? current.filter((id) => !ids.includes(id)) : [...new Set([...current, ...ids])]))
  }

  function toggleExpanded(leadId: string) {
    setExpanded((current) => (current.includes(leadId) ? current.filter((id) => id !== leadId) : [...current, leadId]))
  }

  function toggleAll() {
    setSelected(() => (allSelected ? [] : selectable.map((match) => match.id ?? '')))
  }

  return (
    <Card id="marketing-matches-card">
      <CardHeader>
        <CardTitle>{t('matches.title')}</CardTitle>
        <p className="text-sm text-muted-foreground">{t('matches.description')}</p>
      </CardHeader>

      <CardContent className="grid gap-4">
        <div className="flex flex-wrap items-center gap-2 rounded-lg border bg-muted/30 p-3">
          <Button
            type="button"
            size="sm"
            variant={isEmail ? 'default' : 'outline'}
            onClick={() => setChannel(MarketingCampaignControllerSendBodyChannel.email)}
          >
            <MailIcon data-icon="inline-start" />
            {t('templateChannelOptions.email')}
          </Button>

          <Button
            type="button"
            size="sm"
            variant={isEmail ? 'outline' : 'default'}
            onClick={() => setChannel(MarketingCampaignControllerSendBodyChannel.whatsapp)}
          >
            <MessageCircleIcon data-icon="inline-start" />
            {t('templateChannelOptions.whatsapp')}
          </Button>

          <span className="text-sm text-muted-foreground">{t('matches.fixedTemplate')}</span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex items-center gap-2 text-sm">
            <Checkbox checked={allSelected} onCheckedChange={toggleAll} disabled={selectable.length === 0} />
            {t('matches.selectAll', { count: selectable.length })}
          </label>

          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">
              {t('matches.selectedSummary', { clients: leadIds.length, properties: picked.length })}
            </span>

            <Button
              id="marketing-matches-send"
              type="button"
              disabled={leadIds.length === 0 || sending}
              onClick={handleSend}
            >
              <SendIcon data-icon="inline-start" />
              {t('matches.sendNow')}
            </Button>
          </div>
        </div>

        {!isLoading && matches.length === 0 && (
          <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
            {t('matches.empty')}
          </p>
        )}

        <div className="grid gap-2">
          {groups.map((group) => {
            const ids = group.items.map((match) => match.id ?? '')
            const reachable = group.items.every(isReachable)
            const count = ids.filter((id) => selected.includes(id)).length
            const isOpen = expanded.includes(group.leadId)

            return (
              <div key={group.leadId} className={`rounded-lg border bg-card ${reachable ? '' : 'bg-muted/40'}`}>
                <div className="flex items-center gap-3 p-3">
                  <Checkbox
                    aria-label={group.name}
                    disabled={!reachable}
                    checked={reachable && count === ids.length}
                    indeterminate={reachable && count > 0 && count < ids.length}
                    onCheckedChange={() => toggleGroup(group.items)}
                  />

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleExpanded(group.leadId)}
                    className="flex flex-1 items-center justify-between gap-3 text-left"
                  >
                    <span className={`text-sm font-semibold ${reachable ? '' : 'text-muted-foreground'}`}>{group.name}</span>

                    <span className="flex items-center gap-2 text-xs text-muted-foreground">
                      {t('matches.groupCount', { selected: count, total: ids.length })}
                      <ChevronDownIcon className={`size-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </span>
                  </button>

                  {!reachable && <AddLeadContact leadId={group.leadId} isEmail={isEmail} />}
                </div>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                  aria-hidden={!isOpen}
                >
                  <div className="overflow-hidden">
                    <ul className="grid gap-1 border-t p-2 pl-10">
                    {group.items.map((match) => (
                      <li key={match.id}>
                        <label className="flex cursor-pointer items-center gap-3 rounded-md p-2 hover:bg-muted/40">
                          <Checkbox
                            disabled={!reachable}
                            checked={reachable && selected.includes(match.id ?? '')}
                            onCheckedChange={() => toggle(match.id ?? '')}
                          />

                          <span className="flex-1 text-sm font-medium text-foreground">
                            {match.property?.code} · {match.property?.title}
                          </span>

                          {match.matchTotal != null && (
                            <Badge variant="secondary" className="bg-emerald-100 text-emerald-800">
                              {match.matchScore}/{match.matchTotal}
                            </Badge>
                          )}
                        </label>
                      </li>
                    ))}
                  </ul>
                    {group.hidden > 0 && (
                      <p className="px-3 pb-2 text-xs text-muted-foreground">
                        {t('matches.hiddenCount', { count: group.hidden })}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}

export default CompatibiliTab
