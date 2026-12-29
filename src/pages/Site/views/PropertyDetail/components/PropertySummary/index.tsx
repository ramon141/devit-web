import { formatPrice, useSiteDict } from '@/shared/lib/site/dict'
import { isRentOnly, toNumber } from '@/shared/lib/site/property'
import type { SiteDetail } from '@/shared/lib/site/types'
import FeatureTags from '@/pages/Site/views/PropertyDetail/components/FeatureTags'
import MapSection from '@/pages/Site/views/PropertyDetail/components/MapSection'
import SectionTitle from '@/pages/Site/views/PropertyDetail/components/SectionTitle'
import { buildExtraSpecs } from '@/pages/Site/views/PropertyDetail/utils/buildExtraSpecs'
import { buildSpecs } from '@/pages/Site/views/PropertyDetail/utils/buildSpecs'
import DocumentList from '@/pages/Site/views/PropertyDetail/components/DocumentList'
import { buildListingSpecs } from '@/pages/Site/views/PropertyDetail/utils/buildListingSpecs'
import { NegotiableNote, PriceFromPrefix } from '@/pages/Site/components/property/PriceNotes'

// Título, preço, dados, descrição, características e mapa (a coluna principal da ficha)
function PropertySummary({ property }: { property: SiteDetail }) {
  const { dict, locale } = useSiteDict()
  const place = property.zone?.name ?? property.address?.neighborhood ?? property.address?.city
  const hasPrice = toNumber(property.price) !== null
  const showPerMonth = isRentOnly(property.purpose) && hasPrice
  const features = property.features ?? []

  return (
    <div>
      <p className="font-site-mono text-[0.72rem] uppercase tracking-[0.16em] text-site-muted">
        {place} · {dict.property.reference} {property.code}
        {property.exclusive && (
          <span className="ml-3 rounded-full bg-site-accent px-3 py-1 text-site-ink">{dict.listing.labels.exclusive}</span>
        )}
      </p>

      <h1 className="mt-4 text-[clamp(2rem,4.4vw,3.2rem)]">{property.title}</h1>

      <p className="mt-5 font-site-display text-[clamp(2rem,4vw,2.8rem)] leading-none text-site-ink">
        <PriceFromPrefix priceFrom={hasPrice && property.detail?.priceFrom} />
        {formatPrice(property.price, locale, dict)}
        {showPerMonth && (
          <span className="font-site-sans text-base text-site-muted">{dict.property.perMonth}</span>
        )}
      </p>
      <NegotiableNote negotiable={hasPrice && property.detail?.negotiable} />

      <section className="@container mt-10" aria-labelledby="specs">
        <SectionTitle id="specs">{dict.property.details}</SectionTitle>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 @lg:grid-cols-3">
          {[...buildSpecs(property, locale, dict), ...buildExtraSpecs(property, dict), ...buildListingSpecs(property, locale, dict)].map((spec, index) => (
            <div key={`${spec.label}-${index}`} className="min-w-0">
              <dt className="text-[0.78rem] text-site-muted">{spec.label}</dt>
              <dd className="mt-1 break-words font-site-display text-[1.15rem] leading-tight sm:text-[1.3rem]">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {property.description && (
        <section className="mt-12" aria-labelledby="desc">
          <SectionTitle id="desc">{dict.property.description}</SectionTitle>
          <div className="max-w-[68ch] space-y-4 leading-relaxed text-site-ink-soft">
            {property.description.split('\n\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </section>
      )}

      {features.length > 0 && (
        <section className="mt-12" aria-labelledby="feat">
          <SectionTitle id="feat">{dict.property.features}</SectionTitle>
          <FeatureTags features={features} />
        </section>
      )}

      <DocumentList documents={property.documents ?? []} />

      <MapSection property={property} />
    </div>
  )
}

export default PropertySummary
