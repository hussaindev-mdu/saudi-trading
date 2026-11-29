import { brandingMethods } from '../data/content'
import SectionHeading from './SectionHeading'
import Steps from './Steps'

export default function Branding() {
  return (
    <section aria-labelledby="branding-title" className="section branding-section" id="branding">
      <div className="content-width">
        <SectionHeading arabic="الطباعة والتخصيص" description="From a simple logo print to a complete, custom-presented gift." id="branding-title" title="Make it unmistakably yours" />
        <div className="branding-grid">
          <div className="methods-panel reveal">
            <span className="panel-kicker">BRANDING OPTIONS</span>
            <h3>Bring your brand to life.</h3>
            <p>Choose the finish that suits your item, artwork and audience. We’ll help you find the right fit.</p>
            <ul className="method-chips">
              {brandingMethods.map((method) => <li key={method}>{method}</li>)}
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
