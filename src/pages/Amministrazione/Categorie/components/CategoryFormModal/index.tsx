import { toggleBoxEndClass } from '@/shared/lib/toggleBox'
import { Controller } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import ModalRegister from '@/components/feedback/ModalRegister'
import FormModalFooter from '@/components/form/FormModalFooter'
import { Input } from '@/components/ui/form/input'
import { Switch } from '@/components/ui/form/switch'
import SelectField from '@/components/fields/SelectField'
import { PropertyCategoryKind } from '@/api/generated/models'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import type { PropertyCategory } from '@/api/generated/models'
import { slugify } from '@/shared/utils/text/slugify'
import { useCategoryForm } from '@/pages/Amministrazione/Categorie/hooks/useCategoryForm'

type CategoryFormModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  category?: PropertyCategory | null
}

function CategoryFormModal({ open, onOpenChange, category }: CategoryFormModalProps) {
  const { t } = useTranslation('amministrazione')
  const { form, isSubmitting, onSubmit } = useCategoryForm({
    open,
    category,
    onSaved: () => onOpenChange(false),
  })
  const {
    register,
    control,
    setValue,
    formState: { errors },
  } = form

  const kindOptions = Object.values(PropertyCategoryKind).flatMap((kind) =>
    kind ? [{ value: kind, label: t(`categoryFormModal.kinds.${kind}`) }] : []
  )

  const nameField = register('name')

  // Categoria nova: sugere o slug a partir do nome enquanto o usuário não o editou
  function handleNameChange(event: React.ChangeEvent<HTMLInputElement>) {
    nameField.onChange(event)

    if (category || form.formState.dirtyFields.slug) return

    setValue('slug', slugify(event.target.value), { shouldValidate: true })
  }

  return (
    <ModalRegister
      open={open}
      onOpenChange={onOpenChange}
      title={category ? t('categoryFormModal.editTitle') : t('categoryFormModal.newTitle')}
    >
      <form noValidate id="modal-categorie-form" onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
        <FormFieldWrapper
          id="modal-field-name"
          label={t('categoryFormModal.nameLabel')}
          required
          error={errors.name?.message}
        >
          <Input
            {...nameField}
            onChange={handleNameChange}
            placeholder={t('categoryFormModal.namePlaceholder')}
          />
        </FormFieldWrapper>

        <FormFieldWrapper
          id="modal-field-slug"
          label={t('categoryFormModal.slugLabel')}
          required
          error={errors.slug?.message}
        >
          <Input {...register('slug')} placeholder={t('categoryFormModal.slugPlaceholder')} />
        </FormFieldWrapper>

        <FormFieldWrapper id="modal-field-kind" label={t('categoryFormModal.kindLabel')}>
          <Controller
            control={control}
            name="kind"
            render={({ field }) => (
              <SelectField
                value={field.value || undefined}
                onValueChange={field.onChange}
                options={kindOptions}
                placeholder={t('categoryFormModal.kindPlaceholder')}
                clearable
              />
            )}
          />
        </FormFieldWrapper>

        <FormFieldWrapper id="modal-field-icon" label={t('categoryFormModal.iconLabel')} error={errors.icon?.message}>
          <Input {...register('icon')} placeholder={t('categoryFormModal.iconPlaceholder')} />
        </FormFieldWrapper>

        <FormFieldWrapper
          id="modal-field-displayOrder"
          label={t('categoryFormModal.orderLabel')}
          error={errors.displayOrder?.message}
        >
          <Input {...register('displayOrder')} type="number" placeholder="1" />
        </FormFieldWrapper>

        <Controller
          control={control}
          name="active"
          render={({ field }) => (
            <label id="modal-field-active" className={toggleBoxEndClass}>
              <Switch checked={field.value} onCheckedChange={field.onChange} />
              {t('categoryFormModal.activeLabel')}
            </label>
          )}
        />

        <FormModalFooter
          id="modal-btn-actions"
          onCancel={() => onOpenChange(false)}
          isSubmitting={isSubmitting}
          className="sm:col-span-2"
        />
      </form>
    </ModalRegister>
  )
}

export default CategoryFormModal
