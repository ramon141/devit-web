import type { UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { EyeIcon, EyeOffIcon } from 'lucide-react'
import ModalRegister from '@/components/feedback/ModalRegister'
import DossierContent from '@/pages/Site/views/PropertyDetail/components/DossierContent'
import type { PropertyFormValues } from '@/pages/crm/Imoveis/schemas/propertySchema'
import type { SiteVisibility } from '@/pages/crm/Imoveis/Scheda/preview/buildSitePreview'
import { usePropertySitePreview } from '@/pages/crm/Imoveis/Scheda/preview/usePropertySitePreview'
import { cn } from '@/shared/lib/utils'

const MODAL_WIDTH = 'w-full sm:max-w-[min(1200px,95vw)] max-h-[95vh] overflow-y-auto'

type PropertySitePreviewModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  form: UseFormReturn<PropertyFormValues>
  propertyId?: string
}

function VisibilityNotice({ visibility }: { visibility: SiteVisibility }) {
  const { t } = useTranslation('imoveis')
  const isVisible = visibility === 'visible'
  const Icon = isVisible ? EyeIcon : EyeOffIcon

  return (
    <p
      className={cn(
        'flex items-center gap-2 rounded-lg border px-3 py-2 text-sm',
        isVisible ? 'border-green-300 bg-green-50 text-green-900' : 'border-amber-300 bg-amber-50 text-amber-900'
      )}
    >
      <Icon className="size-4 shrink-0" />
      {t(`sitePreview.visibility.${visibility}`)}
    </p>
  )
}

function PreviewBody({ form, propertyId }: Pick<PropertySitePreviewModalProps, 'form' | 'propertyId'>) {
  const { property, visibility } = usePropertySitePreview(form, propertyId)

  return (
    <div className="grid gap-3">
      <VisibilityNotice visibility={visibility} />

      {/* mesma estrutura da página pública (.site-root + .desk-page + .dossier); a mesa fica presa ao quadro */}
      <div className="site-root relative isolate overflow-hidden rounded-xl [&_.desk]:!absolute [&_.desk]:!inset-0">
        <div className="desk-page">
          <div className="desk" aria-hidden />

          <article className="dossier pb-8">
            <DossierContent property={property} crumbs={[]} />
          </article>
        </div>
      </div>
    </div>
  )
}

// Como o anúncio ficaria no site, com os dados do formulário (mesmo sem salvar)
function PropertySitePreviewModal({ open, onOpenChange, form, propertyId }: PropertySitePreviewModalProps) {
  const { t } = useTranslation('imoveis')

  return (
    <ModalRegister
      open={open}
      onOpenChange={onOpenChange}
      title={t('sitePreview.title')}
      description={t('sitePreview.description')}
      widthClassName={MODAL_WIDTH}
    >
      {open && <PreviewBody form={form} propertyId={propertyId} />}
    </ModalRegister>
  )
}

export default PropertySitePreviewModal
