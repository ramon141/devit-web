import { toggleBoxClass } from '@/shared/lib/toggleBox'
import { Controller } from 'react-hook-form'
import FieldHint from '@/components/form/FieldHint'
import { useTranslation } from 'react-i18next'
import ModalRegister from '@/components/feedback/ModalRegister'
import FormModalFooter from '@/components/form/FormModalFooter'
import { Input } from '@/components/ui/form/input'
import { Textarea } from '@/components/ui/form/textarea'
import { Switch } from '@/components/ui/form/switch'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import SelectField from '@/components/fields/SelectField'
import type { CommunicationTemplate } from '@/api/generated/models'
import { CommunicationTemplateChannel } from '@/api/generated/models/communicationTemplateChannel'
import EmailDesignEditor from '@/components/fields/EmailDesignEditor'
import { useTemplateForm } from '@/pages/crm/Marketing/hooks/templates/useTemplateForm'
import {
  getTemplateChannelOptions,
  getTemplateCategoryOptions,
} from '@/pages/crm/Marketing/schemas/communicationTemplateSchema'

type TemplateFormModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  template?: CommunicationTemplate | null
}

function TemplateFormModal({ open, onOpenChange, template }: TemplateFormModalProps) {
  const { t } = useTranslation('marketing')
  const { form, editorRef, isSubmitting, onSubmit } = useTemplateForm({ open,
    template,
    onSaved: () => onOpenChange(false),
  })
  const {
    register,
    control,
    formState: { errors },
  } = form

  const isEmail = form.watch('channel') === CommunicationTemplateChannel.email

  return (
    <ModalRegister
      open={open}
      onOpenChange={onOpenChange}
      wide={isEmail}
      title={template ? t('templateFormModal.editTitle') : t('templateFormModal.newTitle')}
    >
      <form noValidate onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
        <FormFieldWrapper label={t('templateFormModal.nameLabel')} required error={errors.name?.message}>
          <Input {...register('name')} placeholder={t('templateFormModal.namePlaceholder')} />
        </FormFieldWrapper>

        <Controller
          control={control}
          name="channel"
          render={({ field }) => (
            <FormFieldWrapper label={t('templateFormModal.channelLabel')} required error={errors.channel?.message}>
              <SelectField value={field.value} onValueChange={field.onChange} options={getTemplateChannelOptions(t)} />

              {field.value === CommunicationTemplateChannel.whatsapp && (
                <FieldHint>{t('hints.whatsappPrefix')}</FieldHint>
              )}
            </FormFieldWrapper>
          )}
        />

        <Controller
          control={control}
          name="category"
          render={({ field }) => (
            <FormFieldWrapper label={t('templateFormModal.categoryLabel')} required error={errors.category?.message}>
              <SelectField value={field.value} onValueChange={field.onChange} options={getTemplateCategoryOptions(t)} />
            </FormFieldWrapper>
          )}
        />

        <FormFieldWrapper label={t('templateFormModal.subjectLabel')} error={errors.subject?.message}>
          <Input {...register('subject')} placeholder={t('templateFormModal.subjectPlaceholder')} />
        </FormFieldWrapper>

        <Controller
          control={control}
          name="active"
          render={({ field }) => (
            <label className={`${toggleBoxClass} sm:col-span-2`}>
              <Switch checked={field.value} onCheckedChange={field.onChange} />
              {t('templateFormModal.activeLabel')}
            </label>
          )}
        />

        <div className="sm:col-span-2">
          <FormFieldWrapper label={t('templateFormModal.bodyLabel')} required error={errors.body?.message}>
            {isEmail ? (
              <EmailDesignEditor editorRef={editorRef} design={template?.design} />
            ) : (
              <Textarea {...register('body')} rows={6} placeholder={t('templateFormModal.bodyPlaceholder')} />
            )}
          </FormFieldWrapper>
        </div>

        <FormModalFooter onCancel={() => onOpenChange(false)} isSubmitting={isSubmitting} className="sm:col-span-2" />
      </form>
    </ModalRegister>
  )
}

export default TemplateFormModal
