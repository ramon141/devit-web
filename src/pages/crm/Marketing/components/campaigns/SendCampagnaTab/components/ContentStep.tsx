import { useTranslation } from 'react-i18next'
import { Input } from '@/components/ui/form/input'
import { Textarea } from '@/components/ui/form/textarea'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import SenderOfficeField from '@/components/fields/SenderOfficeField'
import SelectField from '@/components/fields/SelectField'
import EmailDesignEditor from '@/components/fields/EmailDesignEditor'
import type { Campaign } from '../types'
import StepCard from './StepCard'

function ContentStep({ campaign }: { campaign: Campaign }) {
  const { t } = useTranslation('marketing')

  return (
    <StepCard step={3} title={t('sendCampaign.contentTitle')} className="xl:col-span-2">
      <FormFieldWrapper label={t('sendCampaign.templateLabel')}>
        <SelectField
          value={campaign.templateId}
          onValueChange={campaign.onTemplateChange}
          options={campaign.templateOptions}
          placeholder={t('sendCampaign.templatePlaceholder')}
        />
      </FormFieldWrapper>

      {campaign.isEmail && (
        <SenderOfficeField value={campaign.senderOffice} onChange={campaign.setSenderOffice} />
      )}

      <FormFieldWrapper label={t('sendCampaign.subjectLabel')}>
        <Input
          value={campaign.subject}
          onChange={(event) => campaign.setSubject(event.target.value)}
        />
      </FormFieldWrapper>

      <FormFieldWrapper label={t('sendCampaign.contentLabel')} required>
        {campaign.isEmail ? (
          <EmailDesignEditor editorRef={campaign.editorRef} />
        ) : (
          <Textarea
            value={campaign.content}
            onChange={(event) => campaign.setContent(event.target.value)}
            rows={6}
          />
        )}
      </FormFieldWrapper>
    </StepCard>
  )
}

export default ContentStep
