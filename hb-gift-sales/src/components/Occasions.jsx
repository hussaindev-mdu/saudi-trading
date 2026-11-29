import { occasions } from '../data/occasions'
import Icon from './Icon'
import SectionHeading from './SectionHeading'

export default function Occasions() {
  return (
    <section aria-labelledby="occasions-title" className="section occasions-section" id="occasions">
      <div className="content-width">
        <SectionHeading arabic="مناسبات المملكة" description="Make every moment more meaningful with gifts made for the occasion." id="occasions-title" light title="Made for moments that matter" />
        <div className="occasion-grid">
          {occasions.map((occasion) => (
            <article className="occasion-card reveal" key={occasion.title}>
              <span className="occasion-date">{occasion.date}</span>
              <h3>{occasion.title}</h3>
              <p>{occasion.description}</p>
              <Icon className="occasion-arrow" name="arrow" size={19} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
