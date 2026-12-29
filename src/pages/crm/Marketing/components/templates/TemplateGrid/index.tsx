import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import ConfirmPopup from '@/components/feedback/ConfirmPopup'
import { Skeleton } from '@/components/ui/display/skeleton'
import type { CommunicationTemplate } from '@/api/generated/models'
import { useDeleteTemplate } from '@/pages/crm/Marketing/hooks/templates/useDeleteTemplate'
import TemplateCard from '@/pages/crm/Marketing/components/templates/TemplateCard'

type TemplateGridProps = {
  templates: CommunicationTemplate[]
  isLoading: boolean
  onEdit: (template: CommunicationTemplate) => void
}

function TemplateGrid({ templates, isLoading, onEdit }: TemplateGridProps) {
  const { t } = useTranslation('marketing')
  const [deleteTarget, setDeleteTarget] = useState<CommunicationTemplate | null>(null)
  const { handleDelete } = useDeleteTemplate()

  function confirmDelete() {
    if (deleteTarget?.id) handleDelete(deleteTarget.id)
    setDeleteTarget(null)
  }

  return (
    <>
      <div className="mb-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {isLoading &&
          [1, 2, 3].map((item) => <Skeleton key={item} className="h-64 rounded-xl" />)}

        {templates.map((template) => (
          <TemplateCard
            key={template.id}
            template={template}
            onEdit={onEdit}
            onDelete={setDeleteTarget}
          />
        ))}
      </div>

      {!isLoading && templates.length === 0 && (
        <p className="mb-4 rounded-xl border border-dashed p-10 text-center text-muted-foreground">
          {t('templateTable.empty')}
        </p>
      )}

      <ConfirmPopup
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title={t('templateTable.deleteTitle')}
        description={t('templateTable.deleteDescription', { name: deleteTarget?.name })}
        variant="destructive"
        confirmLabel={t('templateTable.deleteConfirm')}
        onConfirm={confirmDelete}
      />
    </>
  )
}

export default TemplateGrid
