import { occasions } from '../data/occasions'
import Icon from './Icon'
import SectionHeading from './SectionHeading'

export default function Occasions({ isPage = false }) {
  return (
    <section aria-labelledby="occasions-title" className="section occasions-section" id="occasions">
      <div className="content-width">
        <SectionHeading as={isPage ? 'h1' : 'h2'} arabic="مناسبات المملكة" description="Branded gifts and giveaways for Saudi National Day, Founding Day, Ramadan, Eid and corporate events." id="occasions-title" light title="Made for moments that matter" />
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
