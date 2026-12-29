import { useTranslation } from 'react-i18next'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import { Button } from '@/components/ui/display/button'

type CarouselControlsProps = {
  current: number
  total: number
  onMove: (step: number) => void
}

function CarouselControls({ current, total, onMove }: CarouselControlsProps) {
  const { t } = useTranslation('imoveis')

  return (
    <>
      <Button
        variant="secondary"
        size="icon-sm"
        className="absolute left-1"
        aria-label={t('list.previousPhoto')}
        onClick={() => onMove(-1)}
      >
        <ChevronLeftIcon className="size-4" />
      </Button>

      <Button
        variant="secondary"
        size="icon-sm"
        className="absolute right-1"
        aria-label={t('list.nextPhoto')}
        onClick={() => onMove(1)}
      >
        <ChevronRightIcon className="size-4" />
      </Button>

      <span className="absolute bottom-1 rounded-full bg-black/60 px-2 text-xs text-white">
        {current + 1}/{total}
      </span>
    </>
  )
}

export default CarouselControls
