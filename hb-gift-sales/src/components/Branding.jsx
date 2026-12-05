import { brandingMethods } from '../data/content'
import Icon from './Icon'
import SectionHeading from './SectionHeading'
import Steps from './Steps'
import { Link } from '../router'

export default function Branding({ isPage = false }) {
  const PanelHeading = isPage ? 'h2' : 'h3'
  const ItemHeading = isPage ? 'h3' : 'h4'
  return (
    <section aria-labelledby="branding-title" className="section branding-section" id="branding">
      <div className="content-width">
        <SectionHeading as={isPage ? 'h1' : 'h2'} arabic="الطباعة والتخصيص" description="Custom logo branding options — from a simple logo on a single item to a complete, custom-presented gift." id="branding-title" pageTitle="Customized corporate gifts, made unmistakably yours" title="Make it unmistakably yours" />
        <div className="branding-grid">
          <div className="methods-panel reveal">
            <span className="panel-kicker">BRANDING OPTIONS</span>
            <PanelHeading>Bring your brand to life.</PanelHeading>
            <p>Choose the finish that suits your item, artwork and audience. We’ll help you find the right fit.</p>
            <ul className="method-list">
              {brandingMethods.map((method) => (
                <li className="method-item" key={method.title}>
                  <span className="method-icon"><Icon name={method.icon} size={20} /></span>
                  <div><ItemHeading>{method.title}</ItemHeading><p>{method.detail}</p></div>
                </li>
              ))}
            </ul>
            <p className="methods-links"><Link href="/products">Browse product categories</Link> · <Link href="/contact">Request a quote</Link></p>
          </div>
          <div className="steps-panel">
            <span className="panel-kicker">SIMPLE FROM START TO FINISH</span>
            <Steps headingLevel={isPage ? 'h2' : 'h3'} />
          </div>
        </div>
      </div>
    </section>
  )
}
