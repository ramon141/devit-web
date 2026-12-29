import { InfoIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Label } from '@/components/ui/form/label'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/overlay/tooltip'
import SiteFieldBadge from '@/components/form/SiteFieldBadge'
import { cn } from '@/shared/lib/utils'

type FormFieldWrapperProps = {
  label: string
  // Explicação curta (regra de negócio) exibida num tooltip ao lado do rótulo
  hint?: ReactNode
  // Só para input/textarea de verdade: apontar para um trigger (botão do
  // SearchableSelect/Select) faz o hover do label virar hover do campo
  htmlFor?: string
  required?: boolean
  error?: string
  // Quando informado, o campo está bloqueado: o motivo aparece num tooltip ao passar o mouse
  disabledReason?: string
  // Campo que vai para o site: mostra o indicador "Será exibido no site"
  siteField?: string
  children: ReactNode
  id?: string
  className?: string
}

// Espelha o visual de aria-invalid nos campos filhos quando há erro,
// sem precisar repassar o erro para cada input/textarea/select do formulário
const invalidFieldClasses = [
  '[&_[data-slot=input]]:border-destructive',
  '[&_[data-slot=input]]:ring-3',
  '[&_[data-slot=input]]:ring-destructive/20',
  '[&_[data-slot=textarea]]:border-destructive',
  '[&_[data-slot=textarea]]:ring-3',
  '[&_[data-slot=textarea]]:ring-destructive/20',
  '[&_[data-slot=select-trigger]]:border-destructive',
  '[&_[data-slot=select-trigger]]:ring-3',
  '[&_[data-slot=select-trigger]]:ring-destructive/20',
].join(' ')

// Wrapper padrão label + campo + erro, usado em todo formulário do sistema
function FormFieldWrapper({
  label,
  hint,
  htmlFor,
  required,
  error,
  disabledReason,
  siteField,
  children,
  id,
  className,
}: FormFieldWrapperProps) {
  return (
    <div id={id} className={cn('grid min-w-0 content-start gap-1.5', error && invalidFieldClasses, className)}>
      <Label htmlFor={htmlFor}>
        {label}
        {required && <span className="text-destructive"> *</span>}
        {siteField && <SiteFieldBadge siteField={siteField} />}
        {hint && (
          <Tooltip>
            <TooltipTrigger render={<InfoIcon className="-my-0.5 size-4 text-muted-foreground" />} />
            <TooltipContent className={typeof hint === 'string' ? 'max-w-xs' : 'max-w-sm'}>{hint}</TooltipContent>
          </Tooltip>
        )}
      </Label>

      {disabledReason ? (
        <Tooltip>
          <TooltipTrigger render={<div className="cursor-not-allowed" />}>
            {children}
          </TooltipTrigger>
          <TooltipContent>{disabledReason}</TooltipContent>
        </Tooltip>
      ) : (
        children
      )}

      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  )
}

export default FormFieldWrapper
