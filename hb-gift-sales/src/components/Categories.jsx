import { config } from '../config'
import { categories } from '../data/categories'
import Icon from './Icon'
import SectionHeading from './SectionHeading'
import { Link } from '../router'

export default function Categories() {
  return (
    <section aria-labelledby="products-title" className="section products-section" id="products">
      <div className="content-width">
        <SectionHeading arabic="منتجاتنا" description="Useful, well-made gifts your customers and teams will be happy to keep." id="products-title" title="What we supply" />
        <div className="category-grid">
          {categories.map((category) => (
            <article className="category-card reveal" key={category.title}>
              <span className="category-icon"><Icon name={category.icon} size={24} /></span>
              <h3>{category.title}</h3>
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
        <p className="catalog-note">Full range, models and colours are in our <Link href="/catalog">2027 catalog</Link>.</p>
      </div>
    </section>
  )
}
