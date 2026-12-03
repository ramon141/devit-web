import { useSiteDict } from '@/shared/lib/site/dict'
import { toPhotos } from '@/shared/lib/site/property'
import type { SiteDetail } from '@/shared/lib/site/types'
import Breadcrumb from '@/pages/Site/components/layout/Breadcrumb'
import Room from '@/pages/Site/components/scene/Room'
import ContactCard from '@/pages/Site/views/PropertyDetail/components/ContactCard'
import PhotoStack from '@/pages/Site/views/PropertyDetail/components/PhotoStack'
import PropertySummary from '@/pages/Site/views/PropertyDetail/components/PropertySummary'

export type DossierCrumb = { label: string; to?: string }

function DossierTab({ property }: { property: SiteDetail }) {
  const { dict } = useSiteDict()

  return (
    <p className="dossier-tab">
      <span>{property.zone?.name ?? property.address?.city}</span>
      <span className="dossier-tab-ref">
        {dict.property.reference} {property.code}
      </span>
    </p>
  )
}

// A ficha do imóvel como o site mostra (fotos + pasta aberta). Usada pela página pública
// e pelo preview do cadastro, para os dois serem sempre iguais.
function DossierContent({ property, crumbs }: { property: SiteDetail; crumbs: DossierCrumb[] }) {
  const { dict } = useSiteDict()
  const title = property.title ?? ''

  return (
    <>
      <Room className="pt-8" inner={false}>
        <div className="room-inner container-devit">
          <Breadcrumb dark items={crumbs} />
          <PhotoStack
            images={toPhotos(property)}
            seed={property.id ?? title}
            title={title}
            labels={dict.gallery}
          />
        </div>
      </Room>

      {/* a pasta aberta com a ficha */}
      <div className="container-devit mt-12">
        <div className="dossier-folder">
          <DossierTab property={property} />
          <div className="dossier-sheet grid gap-12 lg:grid-cols-[1fr_340px]">
            <PropertySummary property={property} />
            <ContactCard property={property} />
          </div>
        </div>
      </div>
    </>
  )
}

export default DossierContent
