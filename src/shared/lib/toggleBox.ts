export const toggleBoxClass = [
  'flex min-w-[min(8rem,100%)] flex-1 basis-0 min-h-10 items-center gap-2 rounded-lg border border-input bg-card px-2.5 py-1',
  'text-sm leading-tight font-normal',
  'cursor-pointer transition-all duration-150 hover:bg-muted/50 active:scale-[0.99]',
  'has-data-checked:border-primary/60 has-data-checked:bg-primary/10',
].join(' ')

export const toggleBoxEndClass = `${toggleBoxClass} self-end`
