import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router'
import { MARKETING_TAB_DASHBOARD, MARKETING_TAB_PARAM } from '@/shared/constants/domain/marketing'
import AppLayout from '@/components/layout/shell/AppLayout'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/display/tabs'
import { Card, CardHeader, CardDescription } from '@/components/ui/display/card'
import JoyrideWrapper from '@/components/feedback/JoyrideWrapper'
import TourFab from '@/components/feedback/TourFab'
import { useMarketingTour } from '@/pages/crm/Marketing/hooks/useMarketingTour'
import ChannelStatusDashboard from '@/pages/crm/Marketing/components/ChannelStatusDashboard'
import WhatsappConnectionCard from '@/pages/crm/Marketing/components/WhatsappConnectionCard'
import CompatibiliTab from '@/pages/crm/Marketing/components/matches/CompatibiliTab'
import SendCampagnaTab from '@/pages/crm/Marketing/components/campaigns/SendCampagnaTab'
import ModelliTab from '@/pages/crm/Marketing/components/templates/ModelliTab'
import RimozioniTab from '@/pages/crm/Marketing/components/optout/RimozioniTab'
import StoricoTab from '@/pages/crm/Marketing/components/campaigns/StoricoTab'

function Marketing() {
  const { t } = useTranslation('marketing')
  const [searchParams, setSearchParams] = useSearchParams()
  const activeTab = searchParams.get(MARKETING_TAB_PARAM) ?? MARKETING_TAB_DASHBOARD
  const { run, stepIndex, tourKey, steps, handleJoyrideCallback, startTour } = useMarketingTour()

  return (
    <AppLayout
      title={t('index.title')}
      description={t('index.description')}
    >
      <JoyrideWrapper
        steps={steps}
        run={run}
        stepIndex={stepIndex}
        tourKey={tourKey}
        onEvent={handleJoyrideCallback}
      />
      <TourFab onClick={startTour} />

      <Tabs
        value={activeTab}
        onValueChange={(tab) =>
          setSearchParams((params) => {
            params.set(MARKETING_TAB_PARAM, tab)
            return params
          }, { replace: true })
        }
      >
        <TabsList className="bg-[#e8dfcc]">
          <TabsTrigger id="marketing-tab-dashboard" value="dashboard">{t('index.dashboardTab')}</TabsTrigger>
          <TabsTrigger id="marketing-tab-invia" value="invia">{t('index.inviaTab')}</TabsTrigger>
          <TabsTrigger id="marketing-tab-compativeis" value="compativeis">{t('index.matchesTab')}</TabsTrigger>
          <TabsTrigger id="marketing-tab-storico" value="storico">{t('index.storicoTab')}</TabsTrigger>
          <TabsTrigger id="marketing-tab-modelli" value="modelli">{t('index.modelliTab')}</TabsTrigger>
          <TabsTrigger id="marketing-tab-rimozioni" value="rimozioni">{t('index.rimozioniTab')}</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard">
          <Tabs defaultValue="email">
            <TabsList>
              <TabsTrigger value="email">{t('index.emailTab')}</TabsTrigger>
              <TabsTrigger value="whatsapp">{t('index.whatsappTab')}</TabsTrigger>
            </TabsList>

            <TabsContent value="email">
              <ChannelStatusDashboard channel="email" />
            </TabsContent>

            <TabsContent value="whatsapp" className="grid gap-4">
              <Card>
                <CardHeader>
                  <CardDescription>{t('index.whatsappHint')}</CardDescription>
                </CardHeader>
              </Card>
              <WhatsappConnectionCard target="marketing" />
              <WhatsappConnectionCard target="chatbot" />
              <ChannelStatusDashboard channel="whatsapp" />
            </TabsContent>
          </Tabs>
        </TabsContent>

        <TabsContent value="invia">
          <SendCampagnaTab />
        </TabsContent>

        <TabsContent value="compativeis">
          <CompatibiliTab />
        </TabsContent>

        <TabsContent value="storico">
          <StoricoTab />
        </TabsContent>

        <TabsContent value="modelli">
          <ModelliTab />
        </TabsContent>

        <TabsContent value="rimozioni">
          <RimozioniTab />
        </TabsContent>
      </Tabs>
    </AppLayout>
  )
}

export default Marketing
