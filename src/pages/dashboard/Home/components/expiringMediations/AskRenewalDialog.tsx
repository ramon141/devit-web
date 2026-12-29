import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { AxiosError } from 'axios'
import { usePropertyMediationExpiryControllerAskRenewal } from '@/api/generated/api'
import type { PropertyMediationExpiryControllerExpiring200Item as Expiring } from '@/api/generated/models'
import { usePromisePopup } from '@/app/contexts/PromisePopupContext'
import SelectField from '@/components/fields/SelectField'
import SenderOfficeField from '@/components/fields/SenderOfficeField'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import { Button } from '@/components/ui/display/button'
import { Textarea } from '@/components/ui/form/textarea'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/overlay/dialog'
import type { SenderOffice } from '@/shared/constants/domain/senderOffice'
import { getErrorMessageFromRequest, type ApiErrorResponse } from '@/shared/utils/errors/getErrorMessageFromRequest'
import { CHANNEL_ICONS } from '@/pages/crm/Marketing/utils/channelTones'

const CHANNELS = ['email', 'whatsapp'] as const

type Channel = (typeof CHANNELS)[number]

function useAskRenewal(item: Expiring, onSent: () => void) {
  const { t } = useTranslation('home')
  const { promisePopup } = usePromisePopup()
  const { mutateAsync, isPending } = usePropertyMediationExpiryControllerAskRenewal()
  const [channel, setChannel] = useState<Channel>('email')
  const [senderOffice, setSenderOffice] = useState<SenderOffice | ''>('')
  const [message, setMessage] = useState(item.message)

  function send() {
    const data = { channel, message, senderOffice: channel === 'email' && senderOffice ? senderOffice : undefined }

    promisePopup(mutateAsync({ propertyId: item.propertyId, data }), {
      pending: t('expiringMediations.pending'),
      success: () => {
        onSent()

        return t('expiringMediations.success')
      },
      error: (error: AxiosError<ApiErrorResponse>) =>
        getErrorMessageFromRequest(error, t('expiringMediations.error')),
    })
  }

  return { channel, setChannel, senderOffice, setSenderOffice, message, setMessage, send, isPending }
}

function AskRenewalDialog({ item, onClose }: { item: Expiring; onClose: () => void }) {
  const { t } = useTranslation('home')
  const form = useAskRenewal(item, onClose)
  const channelOptions = CHANNELS.map((value) => ({
    value,
    label: t(`expiringMediations.${value}`),
    icon: CHANNEL_ICONS[value],
  }))

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('expiringMediations.dialogTitle')}</DialogTitle>
        </DialogHeader>

        <FormFieldWrapper label={t('expiringMediations.channel')}>
          <SelectField
            value={form.channel}
            onValueChange={(next) => form.setChannel(CHANNELS.find((value) => value === next) ?? 'email')}
            options={channelOptions}
          />
        </FormFieldWrapper>

        {form.channel === 'email' && (
          <SenderOfficeField value={form.senderOffice} onChange={form.setSenderOffice} />
        )}

        <FormFieldWrapper label={t('expiringMediations.message')}>
          <Textarea value={form.message} onChange={(event) => form.setMessage(event.target.value)} rows={8} />
        </FormFieldWrapper>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={onClose}>
            {t('expiringMediations.cancel')}
          </Button>
          <Button type="button" disabled={form.isPending || !form.message.trim()} onClick={form.send}>
            {t('expiringMediations.send')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default AskRenewalDialog
