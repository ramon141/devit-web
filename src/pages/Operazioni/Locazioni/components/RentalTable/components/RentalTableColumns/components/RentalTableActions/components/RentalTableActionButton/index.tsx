import type { ReactNode } from 'react'
import { Button } from '@/components/ui/display/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/overlay/tooltip'

function RentalTableActionButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string
  disabled: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            disabled={disabled}
            onClick={onClick}
            className="cursor-pointer hover:bg-accent hover:text-accent-foreground"
          >
            {children}
          </Button>
        }
      />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

export default RentalTableActionButton
