import Feedback from '@/pages/crm/Clientes/Feedback'

type SchedaFeedbackProps = {
  personId: string
}

function SchedaFeedback({ personId }: SchedaFeedbackProps) {
  return (
    <div id="cliente-scheda-feedback">
      <Feedback personId={personId} />
    </div>
  )
}

export default SchedaFeedback
