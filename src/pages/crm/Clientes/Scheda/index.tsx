import { useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { CalendarIcon, HomeIcon, MessageSquareIcon, PaperclipIcon, StarIcon, UserIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import AppLayout from '@/components/layout/shell/AppLayout'
import { Tabs, TabsContent } from '@/components/ui/display/tabs'
import JoyrideWrapper from '@/components/feedback/JoyrideWrapper'
import TourFab from '@/components/feedback/TourFab'
import NotFoundState from '@/components/feedback/NotFoundState'
import { usePersonControllerFindById } from '@/api/generated/api'
import { useSchedaTour, SCHEDA_TAB_BY_STEP } from '@/pages/crm/Clientes/Scheda/hooks/useSchedaTour'
import { useSchedaTourTabSync } from '@/pages/crm/Clientes/Scheda/hooks/useSchedaTourTabSync'
import SchedaSidebar from '@/pages/crm/Clientes/Scheda/components/SchedaSidebar'
import SchedaDati, { SCHEDA_DATI_FORM_ID } from '@/pages/crm/Clientes/Scheda/components/SchedaDati'
import SchedaAllegati from '@/pages/crm/Clientes/Scheda/components/SchedaAllegati'
import SchedaImmobili from '@/pages/crm/Clientes/Scheda/components/SchedaImmobili'
import SchedaAgenda from '@/pages/crm/Clientes/Scheda/components/SchedaAgenda'
import SchedaComunicazioni from '@/pages/crm/Clientes/Scheda/components/SchedaComunicazioni'
import SchedaFeedback from '@/pages/crm/Clientes/Scheda/components/SchedaFeedback'
import { ADDRESS_WITH_CITY_INCLUDE } from '@/shared/constants/domain/cities'

function Scheda() {
  const { t } = useTranslation('clientes')
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const personId = id ?? ''
  // sem `include: address` a API não devolve o endereço, e a
  // aba Dati mostrava os campos de endereço vazios mesmo com dado salvo
  const { data: person, isLoading, isError } = usePersonControllerFindById(
    personId,
    { filter: { include: [ADDRESS_WITH_CITY_INCLUDE, 'createdBy', 'lastChangedBy'] } },
    { query: { enabled: !!personId } }
  )
  const notFound = !isLoading && (isError || !person)
  const [activeTab, setActiveTab] = useState('dati')
  const { run, stepIndex, tourKey, steps, handleJoyrideCallback, startTour } = useSchedaTour()

  const sections = [
    { value: 'dati', label: t('scheda.tabDati'), icon: UserIcon },
    { value: 'allegati', label: t('scheda.tabAllegati'), icon: PaperclipIcon },
    { value: 'immobili', label: t('scheda.tabImmobili'), icon: HomeIcon },
    { value: 'agenda', label: t('scheda.tabAgenda'), icon: CalendarIcon },
    { value: 'comunicazioni', label: t('scheda.tabComunicazioni'), icon: MessageSquareIcon },
    { value: 'feedback', label: t('scheda.tabFeedback'), icon: StarIcon },
  ]

  useSchedaTourTabSync({ run, stepIndex, activeTab, setActiveTab, tabByStep: SCHEDA_TAB_BY_STEP })

  return (
    <AppLayout
      title={person?.name ?? t('scheda.defaultTitle')}
      description={t('scheda.description')}
    >
      <JoyrideWrapper
        steps={steps}
        run={run}
        stepIndex={stepIndex}
        tourKey={tourKey}
        onEvent={handleJoyrideCallback}
      />
      <TourFab onClick={startTour} />

      {notFound && (
        <NotFoundState
          message={t('scheda.notFound')}
          backLabel={t('scheda.breadcrumbClients')}
          backTo="/gestionale/clienti"
        />
      )}

      {person && (
        <div className="flex min-h-0 flex-1 flex-col gap-4 lg:flex-row">
          <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto rounded-xl bg-card p-4 ring-1 ring-border">
            <h2 className="mb-4 shrink-0 text-sm font-bold text-foreground">
              {sections.find((section) => section.value === activeTab)?.label}
            </h2>

            <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as string)}>
              <TabsContent value="dati">
                <SchedaDati person={person} />
              </TabsContent>
              <TabsContent value="allegati">
                <SchedaAllegati personId={personId} />
              </TabsContent>
              <TabsContent value="immobili">
                <SchedaImmobili personId={personId} />
              </TabsContent>
              <TabsContent value="agenda">
                <SchedaAgenda personId={personId} />
              </TabsContent>
              <TabsContent value="comunicazioni">
                <SchedaComunicazioni personId={personId} />
              </TabsContent>
              <TabsContent value="feedback">
                <SchedaFeedback personId={personId} />
              </TabsContent>
            </Tabs>
          </div>

          <SchedaSidebar
            sections={sections}
            record={person ?? {}}
            activeValue={activeTab}
            formId={SCHEDA_DATI_FORM_ID}
            onSelect={setActiveTab}
            onCancel={() => navigate('/gestionale/clienti')}
          />
        </div>
      )}
    </AppLayout>
  )
}

export default Scheda
