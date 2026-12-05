import { trustPoints } from '../data/content'
import Icon from './Icon'

export default function Strip() {
  return (
    <section aria-label="Why work with HB Gift Sales" className="trust-strip">
      <div className="trust-grid content-width">
        {trustPoints.map((point) => (
          <article className="trust-item" key={point.title}>
            <span className="trust-icon"><Icon name={point.icon} size={21} /></span>
            <div><p className="trust-title">{point.title}</p><p>{point.detail}</p></div>
          </article>
        ))}
      </div>
    </section>
  )
}
