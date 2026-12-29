import JoyrideWrapper from '@/components/feedback/JoyrideWrapper'
import TourFab from '@/components/feedback/TourFab'
import { useProprietaTour } from '@/pages/crm/Imoveis/hooks/useProprietaTour'

// Tour guiado da lista de imóveis
function PropertyTour() {
  const { run, stepIndex, tourKey, steps, handleJoyrideCallback, startTour } = useProprietaTour()

  return (
    <>
      <JoyrideWrapper
        steps={steps}
        run={run}
        stepIndex={stepIndex}
        tourKey={tourKey}
        onEvent={handleJoyrideCallback}
      />
      <TourFab onClick={startTour} />
    </>
  )
}

export default PropertyTour
