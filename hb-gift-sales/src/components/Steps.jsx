import { orderingSteps } from '../data/content'

export default function Steps({ headingLevel: StepHeading = 'h3' }) {
  return (
    <ol className="steps-list">
      {orderingSteps.map((step, index) => (
        <li className="step-item" key={step.title}>
          <span className="step-number">{String(index + 1).padStart(2, '0')}</span>
          <div><StepHeading>{step.title}</StepHeading><p>{step.detail}</p></div>
        </li>
      ))}
    </ol>
  )
}
