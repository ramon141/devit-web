import { useTranslation } from 'react-i18next'
import DateRangeTextPicker from '@/components/fields/DateRangePicker/DateRangeTextPicker'
import MultiSelectField from '@/components/fields/MultiSelectField'
import { PropertyMultiSelect } from '@/components/fields/RemoteSelects'
import { Button } from '@/components/ui/display/button'
import { emptyLogFilters, type LogFiltersValues } from '@/pages/Amministrazione/Audit/hooks/logParams'
import AuditTextFilter from './AuditTextFilter'
import { useAuditFilterOptions } from './useAuditFilterOptions'

type AuditLogFiltersProps = {
  filters: LogFiltersValues
  onChange: (filters: LogFiltersValues) => void
}

function AuditLogFilters({ filters, onChange }: AuditLogFiltersProps) {
  const { t } = useTranslation('amministrazione')
  const options = useAuditFilterOptions()

  function update(patch: Partial<LogFiltersValues>) {
    onChange({ ...filters, ...patch })
  }

  return (
    <div id="audit-filters" className="@container w-full">
      <div className="grid grid-cols-2 items-end gap-2 @lg:grid-cols-3 @4xl:grid-cols-4">
        <MultiSelectField
          label={t('auditFilters.type')}
          values={filters.type}
          onChange={(type) => update({ type })}
          options={options.types}
          placeholder={t('auditFilters.all')}
        />

        <MultiSelectField
          label={t('auditFilters.action')}
          values={filters.action}
          onChange={(action) => update({ action })}
          options={options.actions}
          placeholder={t('auditFilters.all')}
        />

        <MultiSelectField
          label={t('auditFilters.entity')}
          values={filters.entity}
          onChange={(entity) => update({ entity })}
          options={options.entities}
          placeholder={t('auditFilters.all')}
        />

        <MultiSelectField
          label={t('auditFilters.user')}
          values={filters.userId}
          onChange={(userId) => update({ userId })}
          options={options.users}
          placeholder={t('auditFilters.all')}
        />

        <PropertyMultiSelect
          label={t('auditFilters.property')}
          values={filters.propertyId}
          onChange={(propertyId) => update({ propertyId })}
          placeholder={t('auditFilters.all')}
        />

        <MultiSelectField
          label={t('auditFilters.status')}
          values={filters.statusCodes}
          onChange={(statusCodes) => update({ statusCodes })}
          options={options.statusCodes}
          placeholder={t('auditFilters.all')}
        />

        <AuditTextFilter
          id="audit-ip-filter"
          label={t('auditFilters.ip')}
          value={filters.ip}
          onChange={(value) => update({ ip: value })}
        />

        <AuditTextFilter
          id="audit-errorText-filter"
          label={t('auditFilters.errorText')}
          value={filters.errorText}
          onChange={(value) => update({ errorText: value })}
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

        <Button variant="outline" onClick={() => onChange(emptyLogFilters)}>
          {t('auditFilters.clear')}
        </Button>
      </div>
    </div>
  )
}

export default AuditLogFilters
