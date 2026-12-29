import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { HousePlusIcon } from 'lucide-react'
import { Button } from '@/components/ui/display/button'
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
      <Button
        id="proprieta-new-btn"
        onClick={() => setOpen(true)}
        className="h-10 gap-2 rounded-lg px-4 text-sm font-medium shadow-none max-sm:flex-1"
      >
        <HousePlusIcon className="size-5" />
        {t('list.newLabel')}
      </Button>

      <PropertyKindPickerModal open={open} onOpenChange={setOpen} onSelect={handleSelect} />
    </>
  )
}

export default PropertyNewButton
