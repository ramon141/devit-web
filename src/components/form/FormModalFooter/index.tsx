import { SaveIcon, XIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/display/button'
import { cn } from '@/shared/lib/utils'

type FormModalFooterProps = {
  onCancel: () => void
  isSubmitting?: boolean
  submitLabel?: string
  submitVariant?: 'default' | 'destructive'
  className?: string
  id?: string
}

function FormModalFooter({
  onCancel,
  isSubmitting = false,
  submitLabel,
  submitVariant = 'default',
  className,
  id,
}: FormModalFooterProps) {
  const { t } = useTranslation('common')
  const resolvedSubmitLabel = submitLabel ?? t('formModalFooter.save')

  return (
    <div id={id} className={cn('flex justify-end gap-2', className)}>
      <Button type="button" variant="outline" onClick={onCancel}>
        <XIcon data-icon="inline-start" />
        {t('formModalFooter.cancel')}
      </Button>
      <Button type="submit" variant={submitVariant} disabled={isSubmitting}>
        <SaveIcon data-icon="inline-start" />
        {resolvedSubmitLabel}
      </Button>
    </div>
  )
}

export default FormModalFooter
