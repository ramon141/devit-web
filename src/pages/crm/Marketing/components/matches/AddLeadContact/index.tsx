import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useQueryClient } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import { useLeadControllerUpdateById } from '@/api/generated/api'
import { usePromisePopup } from '@/app/contexts/PromisePopupContext'
import { Button } from '@/components/ui/display/button'
import { Input } from '@/components/ui/form/input'
import { PhoneInput } from '@/components/ui/form/phone-input'
import { normalizePhone } from '@/shared/utils/format/formatPhone'
import { getErrorMessageFromRequest, type ApiErrorResponse } from '@/shared/utils/errors/getErrorMessageFromRequest'

type AddLeadContactProps = {
  leadId: string
  isEmail: boolean
}

// Cliente sem contato no canal escolhido: campo para informar o e-mail ou o telefone sem sair da aba
function AddLeadContact({ leadId, isEmail }: AddLeadContactProps) {
  const { t } = useTranslation('marketing')
  const queryClient = useQueryClient()
  const { promisePopup } = usePromisePopup()
  const { mutateAsync: update, isPending } = useLeadControllerUpdateById()
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState('')

  const trimmed = value.trim()
  const valid = isEmail ? /^\S+@\S+\.\S+$/.test(trimmed) : trimmed.replace(/\D/g, '').length >= 6

  function handleSave() {
    promisePopup(update({ id: leadId, data: isEmail ? { email: trimmed } : { phone: normalizePhone(trimmed) } }), {
      pending: t('matches.contact.pending'),
      success: () => {
        queryClient.invalidateQueries()
        setOpen(false)
        setValue('')

        return t('matches.contact.success')
      },
      error: (error: AxiosError<ApiErrorResponse>) => getErrorMessageFromRequest(error, t('matches.contact.error')),
    })
  }

  if (!open) {
    return (
      <Button type="button" size="sm" variant="outline" onClick={() => setOpen(true)}>
        {t(isEmail ? 'matches.contact.addEmail' : 'matches.contact.addPhone')}
      </Button>
    )
  }

  return (
    <div className="flex items-center gap-2">
      {isEmail ? (
        <Input
          autoFocus
          type="email"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={t('matches.contact.emailPlaceholder')}
          className="h-8 w-56"
        />
      ) : (
        <PhoneInput
          autoFocus
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={t('matches.contact.phonePlaceholder')}
          className="h-8 w-56"
        />
      )}

      <Button type="button" size="sm" disabled={!valid || isPending} onClick={handleSave}>
        {t('matches.contact.save')}
      </Button>

      <Button type="button" size="sm" variant="ghost" onClick={() => setOpen(false)}>
        {t('matches.contact.cancel')}
      </Button>
    </div>
  )
}

export default AddLeadContact
