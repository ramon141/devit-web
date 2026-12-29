import { useTranslation } from 'react-i18next'
import { SaveIcon, XIcon, type LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/display/button'
import { cn } from '@/shared/lib/utils'
import RecordInfo from '@/components/form/RecordInfo'
import type { RecordDates } from '@/shared/utils/record/recordDates'

export type SchedaSection = {
  value: string
  label: string
  icon: LucideIcon
}

type SchedaSidebarProps = {
  sections: SchedaSection[]
  record: RecordDates
  activeValue: string
  formId: string
  onSelect: (value: string) => void
  onCancel: () => void
}

// Menu lateral da ficha do cliente (mesmo padrão da ficha do imóvel)
function SchedaSidebar({
  sections,
  record,
  activeValue,
  formId,
  onSelect,
  onCancel,
}: SchedaSidebarProps) {
  const { t } = useTranslation('clientes')
  const { t: tImoveis } = useTranslation('imoveis')

  return (
    <aside
      className={cn(
        'order-first flex shrink-0 flex-col gap-3 lg:order-last lg:w-72',
        'lg:max-h-full lg:self-start lg:overflow-y-auto lg:rounded-xl',
        'lg:border lg:border-border lg:bg-card lg:p-3'
      )}
    >
      <nav className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
        <span className="hidden px-1 pb-1 text-xs font-medium tracking-wide text-muted-foreground uppercase lg:block">
          {tImoveis('formFields.sectionsTitle')}
        </span>

        {sections.map((section) => {
          const Icon = section.icon
          const isActive = section.value === activeValue

          return (
            <button
              key={section.value}
              id={`cliente-scheda-tab-${section.value}`}
              type="button"
              aria-current={isActive ? 'true' : undefined}
              onClick={() => onSelect(section.value)}
              className={cn(
                'flex shrink-0 items-center gap-2 rounded-lg border-l-[3px]',
                'border-transparent px-2.5 py-2 text-left text-sm lg:py-1.5',
                'whitespace-nowrap text-foreground transition-colors hover:bg-accent',
                isActive && 'border-primary bg-accent font-semibold'
              )}
            >
              <Icon className="size-4 shrink-0" />
              {section.label}
            </button>
          )
        })}
      </nav>

      <div className="border-t border-border pt-3">
        <RecordInfo record={record} />
      </div>

      {activeValue === 'dati' && (
        <div className="flex justify-end gap-2 lg:sticky lg:-bottom-3 lg:-mb-3 lg:bg-card lg:py-3">
          <Button type="button" variant="outline" size="sm" onClick={onCancel}>
            <XIcon data-icon="inline-start" />
            {tImoveis('formFields.cancel')}
          </Button>

          <Button type="submit" size="sm" form={formId}>
            <SaveIcon data-icon="inline-start" />
            {t('schedaDati.saveButton')}
          </Button>
        </div>
      )}
    </aside>
  )
}

export default SchedaSidebar
