import dayjs from 'dayjs'
import { Link } from 'react-router'
import { useSiteDict } from '@/shared/lib/site/dict'
import { SITE_PATHS } from '@/shared/lib/site/paths'
import type { SiteCity } from '@/shared/lib/site/types'
import { useCities } from '@/pages/Site/hooks/useSiteData'

const HEADING = 'mb-4 font-site-mono text-[0.7rem] uppercase tracking-[0.16em] text-site-accent'
const LINK = 'text-site-cream/75 transition-colors hover:text-site-accent'

function CityColumn({ cities, title }: { cities: SiteCity[]; title: string }) {
  return (
    <nav aria-label={title} className="min-w-0">
      <h2 className={HEADING}>{title}</h2>
      <ul className="space-y-2 text-sm">
        {cities.map((city) => (
          <li key={city.slug} className="min-w-0">
            <Link to={SITE_PATHS.zone(city.slug ?? '')} className={`${LINK} block truncate`}>
              {city.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function SiteFooter() {
  const { dict } = useSiteDict()
  const { data: cities } = useCities()

  const moreLinks = [
    { href: SITE_PATHS.requests, label: dict.footer.requests },
    { href: SITE_PATHS.news, label: dict.footer.news },
    { href: SITE_PATHS.privacy, label: dict.footer.privacy },
    { href: SITE_PATHS.privacy, label: dict.footer.cookies },
  ]

  return (
    <footer className="mt-24 bg-site-ink text-site-cream">
      <div className="container-devit grid min-w-0 gap-12 py-16 [&>*]:min-w-0 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="flex items-baseline gap-1.5">
            <span className="font-site-display text-[1.6rem] italic leading-none text-site-accent">
              {dict.brand.name}
            </span>
            <span className="font-site-mono text-[0.62rem] uppercase tracking-[0.2em] text-site-cream/60">
              {dict.brand.tagline}
            </span>
          </p>
          <p className="mt-4 max-w-[38ch] text-sm leading-relaxed text-site-cream/70">
            {dict.home.heroLead}
          </p>
          <p className="mt-6 font-site-mono text-[0.7rem] uppercase tracking-[0.14em] text-site-cream/45">
            {dict.footer.legal}
          </p>
        </div>

        <CityColumn cities={cities ?? []} title={dict.footer.zones} />
      </div>

      <div className="border-t border-site-line-dark">
        <div className={
          'container-devit flex flex-col items-start gap-4 py-6 text-[0.8rem] text-site-cream/55 ' +
          'xl:flex-row xl:items-center xl:justify-between'
        }>
          <p>
            © {dayjs().year()} Devit Servizi Immobiliari. {dict.footer.rights}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {moreLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.href} className="transition-colors hover:text-site-accent">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p>{dict.brand.since}</p>
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter
