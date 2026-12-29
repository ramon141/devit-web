import { PhoneInput } from '@/components/ui/form/phone-input'
import { HomeIcon, SearchIcon, SendIcon } from 'lucide-react'
import { Controller, useWatch } from 'react-hook-form'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/display/button'
import { Input } from '@/components/ui/form/input'
import { Textarea } from '@/components/ui/form/textarea'
import { Checkbox } from '@/components/ui/form/checkbox'
import { Label } from '@/components/ui/form/label'
import TurnstileWidget from '@/components/feedback/TurnstileWidget'
import ControlledSelectField from '@/components/form/ControlledSelectField'
import { useCities } from '@/pages/Site/hooks/useSiteData'
import { useRichiesteForm } from '@/pages/Site/info/Richieste/hooks/useRichiesteForm'

function Richieste() {
  const { t } = useTranslation('site')
  const { form, formKey, setTurnstileToken, isSubmitting, onSubmit } = useRichiesteForm()
  const { register, control, formState } = form
  const { errors } = formState
  const requestType = useWatch({ control, name: 'requestType' })
  const { data: cities } = useCities()
  const cityOptions = (cities ?? []).map((city) => ({ value: city.id ?? '', label: city.name ?? '' }))

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-2xl font-semibold">{t('richieste.title')}</h1>

      <p className="mt-2 text-sm text-muted-foreground">
        {t('richieste.intro')}
      </p>

      <form noValidate key={formKey} onSubmit={onSubmit} className="mt-8 space-y-5">
        <div className="flex flex-wrap gap-2">
          <Controller
            control={control}
            name="requestType"
            render={({ field }) => (
              <>
                <Button
                  type="button"
                  variant={field.value === 'search' ? 'default' : 'outline'}
                  onClick={() => field.onChange('search')}
                >
                  <SearchIcon data-icon="inline-start" />
                  {t('richieste.searchProperty')}
                </Button>

                <Button
                  type="button"
                  variant={field.value === 'valuation' ? 'default' : 'outline'}
                  onClick={() => {
                    field.onChange('valuation')
                    form.setValue('maxBudget', '')
                  }}
                >
                  <HomeIcon data-icon="inline-start" />
                  {t('richieste.valuation')}
                </Button>
              </>
            )}
          />
        </div>

        <ControlledSelectField
          id="desiredCityId"
          control={control}
          name="desiredCityId"
          label={t('richieste.desiredCityLabel')}
          options={cityOptions}
        />

        {requestType === 'search' && (
          <div className="space-y-1.5">
            <Label htmlFor="maxBudget">{t('richieste.maxBudgetLabel')}</Label>
            <Input id="maxBudget" type="number" min={0} {...register('maxBudget')} />
            {errors.maxBudget && (
              <p className="mt-1 text-sm text-destructive">{errors.maxBudget.message}</p>
            )}
          </div>
        )}

        <div className="space-y-1.5">
          <Label htmlFor="name">{t('richieste.nameLabel')}</Label>
          <Input id="name" {...register('name')} />
          {errors.name && <p className="mt-1 text-sm text-destructive">{errors.name.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="email">{t('richieste.emailLabel')}</Label>
          <Input id="email" type="email" {...register('email')} />
          {errors.email && (
            <p className="mt-1 text-sm text-destructive">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="phone">{t('richieste.phoneLabel')}</Label>
          <PhoneInput id="phone" {...register('phone')} />
          {errors.phone && (
            <p className="mt-1 text-sm text-destructive">{errors.phone.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="message">{t('richieste.messageLabel')}</Label>
          <Textarea id="message" rows={4} {...register('message')} />
          {errors.message && (
            <p className="mt-1 text-sm text-destructive">{errors.message.message}</p>
          )}
        </div>

        <Controller
          control={control}
          name="acceptTerms"
          render={({ field }) => (
            <label className="flex items-start gap-2 text-sm">
              <Checkbox checked={field.value} onCheckedChange={field.onChange} />
              <span>
                {t('richieste.acceptTermsPrefix')}{' '}
                <Link to="/privacy-cookies" className="underline">
                  {t('richieste.acceptTermsLink')}
                </Link>
                .
              </span>
            </label>
          )}
        />
        {errors.acceptTerms && (
          <p className="text-sm text-destructive">{errors.acceptTerms.message}</p>
        )}

        <TurnstileWidget onToken={setTurnstileToken} />

        <Button type="submit" disabled={isSubmitting} className="w-full">
          <SendIcon data-icon="inline-start" />
          {t('richieste.submit')}
        </Button>
      </form>
    </div>
  )
}

export default Richieste
