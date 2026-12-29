import { InfoIcon, MailIcon, MessageCircleIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/display/tabs'
import ChannelStatusDashboard from '@/pages/crm/Marketing/components/ChannelStatusDashboard'
import WhatsappConnectionCard from '@/pages/crm/Marketing/components/WhatsappConnectionCard'

function DashboardSection() {
  const { t } = useTranslation('marketing')

  return (
    <Tabs defaultValue="email" className="gap-4">
      <TabsList className="max-w-full">
        <TabsTrigger value="email" className="text-xs sm:text-sm">
          <MailIcon />
          {t('index.emailTab')}
        </TabsTrigger>
        <TabsTrigger value="whatsapp" className="text-xs sm:text-sm">
          <MessageCircleIcon />
          {t('index.whatsappTab')}
        </TabsTrigger>
      </TabsList>

      <TabsContent value="email">
        <ChannelStatusDashboard channel="email" />
      </TabsContent>

      <TabsContent value="whatsapp" keepMounted={false} className="grid gap-4">
        <ChannelStatusDashboard channel="whatsapp" />

        <p className="flex items-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm text-amber-800">
          <InfoIcon className="size-4 shrink-0" />
          {t('index.whatsappHint')}
        </p>

        <div className="grid items-start gap-4 lg:grid-cols-2">
          <WhatsappConnectionCard target="marketing" />
          <WhatsappConnectionCard target="chatbot" />
        </div>
      </TabsContent>
    </Tabs>
  )
}

export default DashboardSection
