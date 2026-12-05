import { config } from '../config'
import Icon from './Icon'
import QuoteForm from './QuoteForm'
import SectionHeading from './SectionHeading'

const logoSrc = `${import.meta.env.BASE_URL}hb-gift-sales-logo-192.jpg`

export default function Contact({ isPage = false }) {
  const CardHeading = isPage ? 'h2' : 'h3'
  return (
    <section aria-labelledby="contact-title" className="section contact-section" id="contact">
      <div className="content-width">
        <SectionHeading as={isPage ? 'h1' : 'h2'} arabic="تواصل معنا" description="Tell us what you’re planning. We’ll help you find the right gifts for your team, event or customers." id="contact-title" pageTitle="Request a corporate gifts quote" title="Let’s make your next gift count" />
        <div className="contact-grid">
          <aside className="contact-aside">
            <div className="contact-card">
              <span className="contact-kicker">TALK TO OUR TEAM</span>
              <CardHeading>Tell us what you have in mind.</CardHeading>
              <p>{config.services}. Share a few details and we’ll help you find the right products, branding and quantities.</p>
              <a className="contact-email" href={`mailto:${config.email}`}><span className="contact-icon"><Icon name="mail" /></span><span><small>Email us</small><strong>{config.email}</strong></span></a>
              {config.altEmail && <a className="contact-email" href={`mailto:${config.altEmail}`}><span className="contact-icon"><Icon name="mail" /></span><span><small>Alternative email</small><strong>{config.altEmail}</strong></span></a>}
              <div className="contact-email"><span className="contact-icon"><Icon name="globe" /></span><span><small>Service area</small><strong>All regions of Saudi Arabia</strong></span></div>
              <div className="contact-email"><span className="contact-icon"><Icon name="box" /></span><span><small>Company</small><strong>{config.companyName}</strong></span></div>
              <div className="contact-email"><span className="contact-icon"><Icon name="copy" /></span><span><small>Commercial Registration</small><strong>{config.commercialRegistration}</strong></span></div>
              <div className="contact-email"><span className="contact-icon"><Icon name="copy" /></span><span><small>VAT Number</small><strong>{config.vatNumber}</strong></span></div>
              {config.phone && <a className="contact-email" href={`tel:${config.phone}`}><span className="contact-icon"><Icon name="phone" /></span><span><small>Call us</small><strong>{config.phone}</strong></span></a>}
              {config.whatsapp && <a className="contact-email" href={`https://wa.me/${config.whatsapp.replace(/\D/g, '')}`} rel="noreferrer" target="_blank"><span className="contact-icon"><Icon name="chat" /></span><span><small>WhatsApp</small><strong>{config.whatsapp}</strong></span></a>}
            </div>
            <div className="email-note">
              <img alt="Badr Abdullah Habibullah for Trading logo" className="email-note-logo" height="48" src={logoSrc} width="48" />
              <p>Prefer email? Send us your brief directly and we’ll get back to you.</p>
              <a href={`mailto:${config.email}`}>{config.email} <Icon name="arrow" size={16} /></a>
            </div>
          </aside>
          <div className="form-card"><QuoteForm headingLevel={CardHeading} /></div>
        </div>
      </div>
    </section>
  )
}
