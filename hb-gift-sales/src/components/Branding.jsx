import { brandingMethods } from '../data/content'
import Icon from './Icon'
import SectionHeading from './SectionHeading'
import Steps from './Steps'

export default function Branding({ isPage = false }) {
  return (
    <section aria-labelledby="branding-title" className="section branding-section" id="branding">
      <div className="content-width">
        <SectionHeading as={isPage ? 'h1' : 'h2'} arabic="الطباعة والتخصيص" description="Logo printing, embroidery and laser marking — from a simple logo print to a complete, custom-presented gift." id="branding-title" title="Make it unmistakably yours" />
        <div className="branding-grid">
          <div className="methods-panel reveal">
            <span className="panel-kicker">BRANDING OPTIONS</span>
            <h3>Bring your brand to life.</h3>
            <p>Choose the finish that suits your item, artwork and audience. We’ll help you find the right fit.</p>
            <ul className="method-list">
              {brandingMethods.map((method) => (
                <li className="method-item" key={method.title}>
                  <span className="method-icon"><Icon name={method.icon} size={20} /></span>
                  <div><h4>{method.title}</h4><p>{method.detail}</p></div>
                </li>
              ))}
            </ul>
          </div>
          <div className="steps-panel">
            <span className="panel-kicker">SIMPLE FROM START TO FINISH</span>
            <Steps />
          </div>
        </div>
      </div>
    </section>
  )
}
