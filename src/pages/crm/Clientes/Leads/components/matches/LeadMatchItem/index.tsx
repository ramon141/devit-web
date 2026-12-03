import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import { Link, useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { CheckIcon, SendIcon, XIcon } from 'lucide-react'
import { Button } from '@/components/ui/display/button'
import { getMarketingSendLink } from '@/shared/constants/domain/marketing'
import { Badge } from '@/components/ui/display/badge'
import SelectField from '@/components/fields/SelectField'
import type { LeadPropertyContactStatus, LeadPropertyWithRelations } from '@/api/generated/models'
import {
  getLeadContactStatusOptions,
  isLeadContactStatus,
} from '@/pages/crm/Clientes/Leads/schemas/leadMatchOptions'
import { CRM_BASE_PATH } from '@/shared/lib/crmBasePath'
import { formatDateTime } from '@/shared/utils/format/formatDate'

type LeadMatchItemProps = {
  match: LeadPropertyWithRelations
  onStatusChange: (id: string, status: LeadPropertyContactStatus) => void
}

// Um imóvel compatível: nota, critérios atendidos/não atendidos e andamento do contato
function LeadMatchItem({ match, onStatusChange }: LeadMatchItemProps) {
  const { t } = useTranslation('clientes')
  const { property } = match
  const navigate = useNavigate()

  // Abre o Marketing (aba Invia) já com a richiesta e o imóvel selecionados
  function handleSendToClient() {
    navigate(getMarketingSendLink(match.leadId, match.propertyId))
  }

  function handleStatusChange(value: string) {
    if (match.id && isLeadContactStatus(value)) onStatusChange(match.id, value)
  }

  const isFullMatch = match.matchTotal != null && match.matchScore === match.matchTotal

  return (
    <div className="grid gap-4 rounded-xl border bg-card p-4 shadow-xs">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="grid gap-0.5">
          {property && (
            <span className="text-xs font-medium tracking-wide text-muted-foreground">
              {property.code}
            </span>
          )}
          <Link
            to={`${CRM_BASE_PATH}/proprieta/${match.propertyId}`}
            className="text-sm font-semibold text-foreground underline-offset-4 hover:underline"
          >
            {property ? property.title : match.propertyId}
          </Link>
        </div>

        {match.matchTotal != null && (
          <Badge
            variant="secondary"
            className={
              isFullMatch
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-amber-100 text-amber-800'
            }
          >
            {t('leadMatches.score', {
              count: match.matchScore,
              score: match.matchScore,
              total: match.matchTotal,
            })}
          </Badge>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {(match.matchedCriteria ?? []).map((criterion) => (
          <Badge key={criterion} className="gap-1 bg-emerald-100 text-emerald-800">
            <CheckIcon className="size-3" />
            {t(`leadMatchCriteria.${criterion}`)}
          </Badge>
        ))}

        {(match.unmatchedCriteria ?? []).map((criterion) => (
          <Badge
            key={criterion}
            variant="outline"
            className="gap-1 border-dashed text-muted-foreground"
          >
            <XIcon className="size-3" />
            {t(`leadMatchCriteria.${criterion}`)}
          </Badge>
        ))}
      </div>

      <div className="flex flex-wrap items-end justify-between gap-3 border-t pt-3">
        <div className="grid w-full gap-1 sm:w-64">
          <FormFieldWrapper label={t('leadMatches.statusLabel')}>
            <SelectField
              value={match.contactStatus ?? undefined}
              onValueChange={handleStatusChange}
              options={getLeadContactStatusOptions(t)}
              placeholder={t('leadMatches.statusPlaceholder')}
            />
          </FormFieldWrapper>
          {match.contactStatusUpdatedAt && (
            <span className="text-xs text-muted-foreground">
              {t('leadMatches.updatedBy', {
                name: match.contactStatusUpdatedBy?.fullName ?? '—',
                date: formatDateTime(match.contactStatusUpdatedAt),
              })}
            </span>
          )}
        </div>

        <Button type="button" size="sm" onClick={handleSendToClient}>
          <SendIcon data-icon="inline-start" />
          {t('leadMatches.sendToClient')}
        </Button>
      </div>
    </div>
  )
}

export default LeadMatchItem
