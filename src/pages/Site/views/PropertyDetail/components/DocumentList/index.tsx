import { useSiteDict } from '@/shared/lib/site/dict'
import type { SiteDetail } from '@/shared/lib/site/types'
import SectionTitle from '@/pages/Site/views/PropertyDetail/components/SectionTitle'

// Plantas e documentos que a equipe marcou para o site
function DocumentList({ documents }: { documents: NonNullable<SiteDetail['documents']> }) {
  const { dict } = useSiteDict()

  if (!documents.length) return null

  return (
    <section className="mt-12" aria-labelledby="docs">
      <SectionTitle id="docs">{dict.listing.labels.documents}</SectionTitle>
      <ul className="space-y-2 text-sm">
        {documents.map((document) => (
          <li key={document.url}>
            <a
              href={document.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-site-ink underline decoration-site-accent decoration-2 underline-offset-4"
            >
              {document.label ?? dict.listing.labels.download} ↓
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default DocumentList
