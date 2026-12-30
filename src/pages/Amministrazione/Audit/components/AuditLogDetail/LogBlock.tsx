type LogBlockProps = {
  title: string
  content: string | object | null | undefined
}

function LogBlock({ title, content }: LogBlockProps) {
  if (!content) return null

  const text = typeof content === 'string' ? content : JSON.stringify(content, null, 2)

  return (
    <section>
      <p className="text-sm font-medium">{title}</p>
      <pre className="max-h-60 overflow-auto rounded-md bg-muted p-2 text-xs whitespace-pre-wrap">
        {text}
      </pre>
    </section>
  )
}

export default LogBlock
