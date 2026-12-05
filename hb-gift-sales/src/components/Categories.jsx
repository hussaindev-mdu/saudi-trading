import { config } from '../config'
import { categories } from '../data/categories'
import Icon from './Icon'
import SectionHeading from './SectionHeading'
import { Link } from '../router'

export default function Categories({ isPage = false }) {
  const CardHeading = isPage ? 'h2' : 'h3'
  return (
    <section aria-labelledby="products-title" className="section products-section" id="products">
      <div className="content-width">
        <SectionHeading as={isPage ? 'h1' : 'h2'} arabic="منتجاتنا" description="Branded promotional products and corporate gifts your customers and teams will be happy to keep — printed with your logo." id="products-title" pageTitle="Branded promotional products we supply" title="Corporate gifts we supply" />
        <div className="category-grid">
          {categories.map((category) => (
            <article className="category-card reveal" key={category.title}>
              <span className="category-icon"><Icon name={category.icon} size={24} /></span>
              <CardHeading>{category.title}</CardHeading>
              <p>{category.description}</p>
              {config.whatsapp && (
                <a
                  aria-label={`Ask for a ${category.title} quote on WhatsApp`}
                  className="category-quote"
                  href={`https://wa.me/${config.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(`Hello, I'd like a quote for: ${category.title}`)}`}
                  rel="noreferrer"
                  target="_blank"
                >
                  <Icon name="whatsapp" size={16} /> Ask for a quote
                </a>
              )}
            </article>
          ))}
        </div>
        <p className="catalog-note">Full range, models and colours are in our <Link href="/catalog">2027 catalog</Link>. See our <Link href="/branding">custom logo branding options</Link> or <Link href="/contact">request a quote</Link>.</p>
      </div>
    </section>
  )
}
