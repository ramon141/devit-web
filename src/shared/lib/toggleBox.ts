export const toggleBoxClass = [
  'flex min-w-52 flex-1 basis-0 h-10 items-center gap-2 rounded-lg border border-input bg-card px-2.5 text-sm font-normal',
  'cursor-pointer transition-all duration-150 hover:bg-muted/50 active:scale-[0.99]',
  'has-data-checked:border-primary/60 has-data-checked:bg-primary/10',
].join(' ')

export const toggleBoxEndClass = `${toggleBoxClass} self-end`
