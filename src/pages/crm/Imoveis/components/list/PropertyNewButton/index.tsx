import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { HousePlusIcon } from 'lucide-react'
import NewRecordButton from '@/components/list/NewRecordButton'
import PropertyKindPickerModal from '@/pages/crm/Imoveis/components/modals/PropertyKindPickerModal'

const NEW_PROPERTY_PATH = '/gestionale/proprieta/nuovo'

// Botão "novo imóvel" com a escolha do tipo antes de abrir a ficha
function PropertyNewButton() {
  const { t } = useTranslation('imoveis')
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  function handleSelect(categoryId?: string) {
    navigate(categoryId ? `${NEW_PROPERTY_PATH}?categoryId=${categoryId}` : NEW_PROPERTY_PATH)
  }

  return (
    <>
      <NewRecordButton
        id="proprieta-new-btn"
        label={t('list.newLabel')}
        icon={HousePlusIcon}
        onClick={() => setOpen(true)}
      />

      <PropertyKindPickerModal open={open} onOpenChange={setOpen} onSelect={handleSelect} />
    </>
  )
}

export default PropertyNewButton
