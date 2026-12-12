import { useTranslation } from 'react-i18next'
import ExportMenu from '@/components/list/ExportMenu'
import PageHeaderAction from '@/components/layout/page/PageHeaderAction'
import JoyrideWrapper from '@/components/feedback/JoyrideWrapper'
import TourFab from '@/components/feedback/TourFab'
import { useRentalAdjustments } from '@/pages/Operazioni/Locazioni/Adeguamenti/hooks/useRentalAdjustments'
import { useAdeguamentiTour } from '@/pages/Operazioni/Locazioni/Adeguamenti/hooks/useAdeguamentiTour'
import EligibleContractsTable from '@/pages/Operazioni/Locazioni/Adeguamenti/components/EligibleContractsTable'
import GeneratedAdjustmentsTable from '@/pages/Operazioni/Locazioni/Adeguamenti/components/GeneratedAdjustmentsTable'
import StepSection from '@/pages/Operazioni/Locazioni/Adeguamenti/components/StepSection'
import PercentStep from '@/pages/Operazioni/Locazioni/Adeguamenti/components/PercentStep'
import ApplyStep from '@/pages/Operazioni/Locazioni/Adeguamenti/components/ApplyStep'

function AdeguamentiCanone() {
  const { t } = useTranslation('operazioni')
  const {
    contracts,
    isLoading,
    generated,
    selectedIds,
    toggleSelected,
    adjustedAt,
    allSelected,
    toggleAll,
    previewPercent,
    indexPercent,
    indexPercentError,
    isIndexPercentValid,
    setIndexPercent,
    generateAdjustments,
    isGenerating,
  } = useRentalAdjustments()
  const { run, stepIndex, tourKey, steps, handleJoyrideCallback, startTour } = useAdeguamentiTour()

  return (
    <div>
      <JoyrideWrapper
        steps={steps}
        run={run}
        stepIndex={stepIndex}
        tourKey={tourKey}
        onEvent={handleJoyrideCallback}
      />
      <TourFab onClick={startTour} />

      <PageHeaderAction>
        <ExportMenu path="/rental-adjustments/export" />
      </PageHeaderAction>

      <StepSection
        number={1}
        title={t('locazioni.adeguamenti.steps.percentTitle')}
        hint={t('locazioni.adeguamenti.steps.percentHint')}
      >
        <PercentStep
          value={indexPercent}
          hasError={indexPercentError}
          onChange={setIndexPercent}
        />
      </StepSection>

      <StepSection
        number={2}
        title={t('locazioni.adeguamenti.steps.contractsTitle')}
        hint={t('locazioni.adeguamenti.steps.contractsHint')}
      >
        <EligibleContractsTable
          contracts={contracts}
          isLoading={isLoading}
          selectedIds={selectedIds}
          adjustedAt={adjustedAt}
          previewPercent={previewPercent}
          allSelected={allSelected}
          onToggleAll={toggleAll}
          onToggle={toggleSelected}
        />
      </StepSection>

      <StepSection
        number={3}
        title={t('locazioni.adeguamenti.steps.applyTitle')}
        hint={t('locazioni.adeguamenti.steps.applyHint')}
      >
        <ApplyStep
          count={selectedIds.length}
          percent={indexPercent}
          isValid={isIndexPercentValid}
          isApplying={isGenerating}
          onApply={generateAdjustments}
        />
      </StepSection>

      <GeneratedAdjustmentsTable adjustments={generated} />
    </div>
  )
}

export default AdeguamentiCanone
