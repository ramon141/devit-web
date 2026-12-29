import { useTranslation } from 'react-i18next'
import DateRangeTextPicker from '@/components/fields/DateRangePicker/DateRangeTextPicker'
import { PropertySelect } from '@/components/fields/RemoteSelects'
import SearchableSelect from '@/components/fields/SearchableSelect'
import SelectField from '@/components/fields/SelectField'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import {
  isValidEntityId,
  isValidIp,
  type AuditFiltersValues,
} from '@/pages/Amministrazione/Audit/hooks/auditWhere'
import AuditTextFilter from './AuditTextFilter'
import { useAuditFilterOptions } from './useAuditFilterOptions'

type AuditLogFiltersProps = {
  filters: AuditFiltersValues
  onChange: (filters: AuditFiltersValues) => void
}

function AuditLogFilters({ filters, onChange }: AuditLogFiltersProps) {
  const { t } = useTranslation('amministrazione')
  const options = useAuditFilterOptions()

  function update(patch: Partial<AuditFiltersValues>) {
    onChange({ ...filters, ...patch })
  }

  return (
    <div id="audit-filters" className="@container mb-4 w-full">
      <div className="grid grid-cols-2 items-start gap-2 @lg:grid-cols-3 @4xl:grid-cols-4">
        <FormFieldWrapper id="audit-action-filter" label={t('auditFilters.action')}>
          <SelectField
            value={filters.action}
            onValueChange={(value) => update({ action: value })}
            options={options.actions}
            placeholder={t('auditFilters.all')}
          />
        </FormFieldWrapper>

        <FormFieldWrapper id="audit-entity-filter" label={t('auditFilters.entity')}>
          <SearchableSelect
            value={filters.entity}
            onValueChange={(value) => update({ entity: value })}
            options={options.entities}
            placeholder={t('auditFilters.all')}
          />
        </FormFieldWrapper>

        <FormFieldWrapper id="audit-userId-filter" label={t('auditFilters.user')}>
          <SearchableSelect
            value={filters.userId}
            onValueChange={(value) => update({ userId: value })}
            options={options.users}
            placeholder={t('auditFilters.all')}
          />
        </FormFieldWrapper>

        <FormFieldWrapper id="audit-property-filter" label={t('auditFilters.property')}>
          <PropertySelect
            value={filters.propertyId}
            onValueChange={(value) => update({ propertyId: value })}
            placeholder={t('auditFilters.all')}
          />
        </FormFieldWrapper>

        <FormFieldWrapper id="audit-source-filter" label={t('auditFilters.source')}>
          <SelectField
            value={filters.source}
            onValueChange={(value) => update({ source: value })}
            options={options.sources}
            placeholder={t('auditFilters.all')}
          />
        </FormFieldWrapper>

        <FormFieldWrapper id="audit-category-filter" label={t('auditFilters.category')}>
          <SelectField
            value={filters.category}
            onValueChange={(value) => update({ category: value })}
            options={options.categories}
            placeholder={t('auditFilters.all')}
          />
        </FormFieldWrapper>

        <AuditTextFilter
          id="audit-entityId-filter"
          label={t('auditFilters.entityId')}
          value={filters.entityId}
          error={filters.entityId && !isValidEntityId(filters.entityId.trim()) ? t('auditFilters.invalidEntityId') : undefined}
          onChange={(value) => update({ entityId: value })}
        />

        <AuditTextFilter
          id="audit-ip-filter"
          label={t('auditFilters.ip')}
          value={filters.ip}
          error={filters.ip && !isValidIp(filters.ip.trim()) ? t('auditFilters.invalidIp') : undefined}
          onChange={(value) => update({ ip: value })}
        />

        <div className="col-span-2">
          <DateRangeTextPicker
            id="audit-date-filter"
            label={t('auditFilters.period')}
            from={filters.dateFrom}
            to={filters.dateTo}
            onChange={(from, to) => update({ dateFrom: from, dateTo: to })}
          />
        </div>
      </div>
    </div>
  )
}

export default AuditLogFilters
