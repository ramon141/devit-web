import { useSiteDict } from '@/shared/lib/site/dict'
import { DEVIT_WHATSAPP } from '@/shared/lib/site/fixtures'
import type { SiteDetail } from '@/shared/lib/site/types'

const SECONDARY = 'block rounded-lg border px-5 py-3.5 text-center transition-colors '
const SECONDARY_DARK = `${SECONDARY} border-site-line-dark text-site-cream hover:border-site-accent hover:text-site-accent`

// A Devit responde (não um sócio): WhatsApp h24 e, se houver, os links de Instagram e TikTok
function ContactCard({ property }: { property: SiteDetail }) {
  const { dict } = useSiteDict()
  const text = encodeURIComponent(`${property.title} — ${dict.property.reference} ${property.code}`)

  return (
    <aside className="lg:sticky lg:top-[92px] lg:self-start">
      <div className="rounded-2xl bg-site-ink px-7 py-8 text-site-cream">
        <h2 className="font-site-display text-[1.6rem] leading-tight text-site-cream-light">
          {dict.property.contactTitle}
        </h2>
        <p className="mt-3 text-sm text-site-cream/70">{dict.property.contactLead}</p>

        <div className="mt-7 space-y-3">
          <a
            href={`https://wa.me/${DEVIT_WHATSAPP.digits}?text=${text}`}
            target="_blank"
            rel="noopener"
            className="block rounded-lg bg-site-accent px-5 py-3.5 text-center font-semibold text-site-ink transition-transform hover:scale-[1.02]"
          >
            {dict.property.whatsappH24}
            <span className="mt-0.5 block font-site-mono text-[0.68rem] font-normal tracking-[0.1em]">
              {DEVIT_WHATSAPP.display}
            </span>
          </a>

          {property.instagramUrl && (
            <a href={property.instagramUrl} target="_blank" rel="noopener noreferrer" className={SECONDARY_DARK}>
              {dict.property.instagram}
            </a>
          )}

          {property.tiktokUrl && (
            <a href={property.tiktokUrl} target="_blank" rel="noopener noreferrer" className={SECONDARY_DARK}>
              {dict.property.tiktok}
            </a>
          )}
        </div>
      </div>
    </aside>
  )
}

export default ContactCard
