import { useSiteDict } from '@/shared/lib/site/dict'
import { DEVIT_WHATSAPP } from '@/shared/lib/site/fixtures'

// WhatsApp Devit h24
function ContactAside() {
  const { dict } = useSiteDict()

  return (
    <aside className="space-y-8">
      <div className="rounded-2xl bg-site-ink p-7 text-site-cream">
        <h2 className="font-site-display text-[1.5rem] text-site-cream-light">{dict.contact.whatsappTitle}</h2>
        <p className="mt-2 text-sm leading-relaxed text-site-cream/70">{dict.contact.whatsappLead}</p>
        <a
          href={`https://wa.me/${DEVIT_WHATSAPP.digits}`}
          target="_blank"
          rel="noopener"
          className="mt-5 block rounded-lg bg-site-accent px-5 py-3.5 text-center font-semibold text-site-ink transition-transform hover:scale-[1.02]"
        >
          {dict.contact.whatsappCta}
          <span className="mt-0.5 block font-site-mono text-[0.68rem] font-normal tracking-[0.1em]">
            {DEVIT_WHATSAPP.display}
          </span>
        </a>
      </div>
    </aside>
  )
}

export default ContactAside
