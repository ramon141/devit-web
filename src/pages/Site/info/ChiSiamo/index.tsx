import { useSiteDict } from '@/shared/lib/site/dict'
import { usePageMeta } from '@/pages/Site/hooks/usePageMeta'
import AboutHero from '@/pages/Site/info/ChiSiamo/components/AboutHero'
import Founders from '@/pages/Site/info/ChiSiamo/components/Founders'

function ChiSiamo() {
  const { dict } = useSiteDict()

  usePageMeta(`${dict.about.title} ${dict.about.titleEm}`, dict.about.lead)

  return (
    <>
      <AboutHero />
      <Founders />
    </>
  )
}

export default ChiSiamo
