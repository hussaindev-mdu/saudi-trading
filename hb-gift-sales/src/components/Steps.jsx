import { orderingSteps } from '../data/content'

export default function Steps() {
  return (
    <ol className="steps-list">
      {orderingSteps.map((step, index) => (
        <li className="step-item" key={step.title}>
          <span className="step-number">{String(index + 1).padStart(2, '0')}</span>
          <div><h3>{step.title}</h3><p>{step.detail}</p></div>
        </li>
      ))}
    </ol>
  )
}
