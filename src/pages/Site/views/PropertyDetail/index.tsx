import { Link, useParams } from 'react-router'
import { formatPrice, useSiteDict } from '@/shared/lib/site/dict'
import { SITE_PATHS } from '@/shared/lib/site/paths'
import type { SiteCard, SiteDetail } from '@/shared/lib/site/types'
import { useMotionReady } from '@/pages/Site/hooks/useMotionReady'
import { usePageMeta } from '@/pages/Site/hooks/usePageMeta'
import { useProperty, useRelatedProperties } from '@/pages/Site/hooks/useSiteData'
import DossierContent from '@/pages/Site/views/PropertyDetail/components/DossierContent'
import RelatedSection from '@/pages/Site/views/PropertyDetail/components/RelatedSection'

function NotFound() {
  const { dict } = useSiteDict()

  return (
    <div className="container-devit py-24 text-center">
      <p className="font-site-display text-[1.8rem]">{dict.list.empty}</p>
      <Link
        to={SITE_PATHS.properties}
        className="mt-6 inline-block font-semibold underline decoration-site-accent decoration-2 underline-offset-4"
      >
        {dict.property.backToList}
      </Link>
    </div>
  )
}

function Dossier({ property, related }: { property: SiteDetail; related: SiteCard[] }) {
  const { dict, locale } = useSiteDict()
  const title = property.title ?? ''

  usePageMeta(
    title,
    `${title} · ${formatPrice(property.price, locale, dict)}. ${property.zone?.name ?? property.address?.city}, Devit Immobiliare.`
  )

  const crumbs = [
    { label: dict.nav.home, to: SITE_PATHS.home },
    { label: dict.list.title, to: SITE_PATHS.properties },
    ...(property.zone?.slug
      ? [{ label: property.zone.name ?? '', to: SITE_PATHS.zone(property.zone.slug) }]
      : []),
  ]

  return (
    <div className="desk-page">
      {/* a mesa: último frame do vídeo de transição, fixo atrás de tudo */}
      <div className="desk" aria-hidden />

      <article className="dossier pb-8">
        <DossierContent property={property} crumbs={crumbs} />

        <RelatedSection properties={related} />
      </article>
    </div>
  )
}

function PropertyDetail() {
  const { slug = '' } = useParams<{ slug: string }>()
  const { data: property, isSuccess, isError } = useProperty(slug)
  const related = useRelatedProperties(property)

  useMotionReady(isError || (isSuccess && related.isSuccess))

  if (isError) return <NotFound />
  if (!isSuccess) return null
  if (!property) return <NotFound />

  return <Dossier key={property.id} property={property} related={related.items} />
}

export default PropertyDetail
