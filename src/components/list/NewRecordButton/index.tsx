import { PlusIcon, type LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/display/button'

type NewRecordButtonProps = {
  id?: string
  label: string
  icon?: LucideIcon
  onClick: () => void
}

// Botão de novo registro usado no cabeçalho das listas
function NewRecordButton({ id, label, icon: Icon = PlusIcon, onClick }: NewRecordButtonProps) {
  return (
    <Button
      id={id}
      onClick={onClick}
      className="h-10 gap-2 rounded-lg px-4 text-sm font-medium shadow-none max-sm:flex-1"
    >
      <Icon className="size-5" />
      {label}
    </Button>
  )
}

export default NewRecordButton
