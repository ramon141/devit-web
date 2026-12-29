import { SaveIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import AppLayout from '@/components/layout/shell/AppLayout'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import LanguageSwitcher from '@/components/layout/header/LanguageSwitcher'
import { Button } from '@/components/ui/display/button'
import JoyrideWrapper from '@/components/feedback/JoyrideWrapper'
import TourFab from '@/components/feedback/TourFab'
import { UserInfo } from '@/app/auth'
import { useUserControllerFindById } from '@/api/generated/api'
import { useUserForm } from '@/pages/Amministrazione/Utenti/hooks/useUserForm'
import UserFormFields from '@/pages/Amministrazione/Utenti/components/UserFormFields'
import { useProfiloTour } from '@/pages/account/Profilo/hooks/useProfiloTour'

function Profilo() {
  const { t } = useTranslation('profilo')
  const userId = UserInfo.getUserId() ?? ''
  const { data: user } = useUserControllerFindById(userId, undefined, {
    query: { enabled: !!userId },
  })
  const { form, avatarFiles, setAvatarFiles, avatarUrl, isSubmitting, isEditing, onSubmit } = useUserForm({
    user,
    onSaved: () => {},
  })
  const { run, stepIndex, tourKey, steps, handleJoyrideCallback, startTour } = useProfiloTour()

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

      {user && (
        <form noValidate onSubmit={onSubmit} className="grid gap-4 max-lg:rounded-xl max-lg:bg-card max-lg:p-4">
          <div id="profilo-form-fields">
            <UserFormFields
              key={user.id}
              form={form}
              isEditing={isEditing}
              isSelf
              avatarFiles={avatarFiles}
              setAvatarFiles={setAvatarFiles}
              avatarUrl={avatarUrl}
            />
          </div>

          <FormFieldWrapper id="profilo-language-field" label={t('index.languageLabel')}>
            <LanguageSwitcher />
          </FormFieldWrapper>

          <div id="profilo-save-btn" className="flex justify-end">
            <Button type="submit" disabled={isSubmitting}>
              <SaveIcon data-icon="inline-start" />
              {t('index.save')}
            </Button>
          </div>
        </form>
      )}
    </AppLayout>
  )
}

export default Profilo
