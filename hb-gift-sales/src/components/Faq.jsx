import { faqs } from '../data/faqs'
import Icon from './Icon'
import SectionHeading from './SectionHeading'

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
}

export default function Faq() {
  return (
    <section aria-labelledby="faq-title" className="section faq-section" id="faq">
      <div className="content-width faq-layout">
        <SectionHeading arabic="الأسئلة الشائعة" description="Quick answers about ordering, branding and delivery. Still have a question? Send us a message." id="faq-title" title="Questions, answered" />
        <div className="faq-list">
          {faqs.map((faq) => (
            <details className="faq-item reveal" key={faq.question}>
              <summary>
                <span>{faq.question}</span>
                <span aria-hidden="true" className="faq-toggle"><Icon name="plus" size={18} /></span>
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} type="application/ld+json" />
    </section>
  )
}
