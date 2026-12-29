import { useTranslation } from 'react-i18next'

type MatchScoreProps = {
  score: number
  total: number
}

// Um traço por critério de busca do cliente; verdes são os que o imóvel atende
function MatchScore({ score, total }: MatchScoreProps) {
  const { t } = useTranslation('marketing')
  const label = t('matches.score', { score, total })

  return (
    <span role="img" aria-label={label} title={label} className="flex shrink-0 items-center gap-2">
      <span className="hidden gap-1 sm:flex">
        {Array.from({ length: total }).map((_, index) => (
          <span
            key={index}
            className={`h-1.5 w-4 rounded-full ${index < score ? 'bg-emerald-500' : 'bg-muted'}`}
          />
        ))}
      </span>

      <span className="w-8 text-right text-xs font-semibold tabular-nums text-emerald-700">
        {score}/{total}
      </span>
    </span>
  )
}

export default MatchScore
