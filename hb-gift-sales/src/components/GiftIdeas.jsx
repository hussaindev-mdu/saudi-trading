import { config } from '../config'
import { giftIdeas } from '../data/giftIdeas'
import Icon from './Icon'
import SectionHeading from './SectionHeading'
import { Link } from '../router'

const base = `${import.meta.env.BASE_URL}media/gifts/`
const whatsappNumber = config.whatsapp.replace(/\D/g, '')

// Rendered width of each tile, so phones download the small file.
const sizesFor = (layout) => (layout === 'feature'
  ? '(max-width: 860px) 100vw, 620px'
  : '(max-width: 860px) 50vw, 300px')

export default function GiftIdeas() {
  return (
    <section aria-labelledby="gift-ideas-title" className="section gift-ideas-section" id="gift-ideas">
      <div className="content-width">
        <SectionHeading
          arabic="أفكار الهدايا"
          description="Examples of branded corporate gifts for teams, clients and events. Tap any gift to ask about it on WhatsApp."
          id="gift-ideas-title"
          title="Gift ideas, ready for your logo"
        />
        <ul className="gift-grid">
          {giftIdeas.map((gift) => {
            const largest = gift.widths[gift.widths.length - 1]
            return (
              <li className={`gift-tile reveal${gift.layout ? ` gift-tile--${gift.layout}` : ''}`} key={gift.slug}>
                <a
                  aria-label={`${gift.name} (${gift.category}) — ask for a quote on WhatsApp`}
                  href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hello, I'd like a quote for: ${gift.name}`)}`}
                  rel="noreferrer"
                  target="_blank"
                >
                  <img
                    alt={gift.alt}
                    decoding="async"
                    height={gift.size[1]}
                    loading="lazy"
                    sizes={gift.widths.length > 1 ? sizesFor(gift.layout) : undefined}
                    src={`${base}${gift.slug}-${largest}.webp`}
                    srcSet={gift.widths.length > 1 ? gift.widths.map((w) => `${base}${gift.slug}-${w}.webp ${w}w`).join(', ') : undefined}
                    width={gift.size[0]}
                  />
                  <span className="gift-tile-caption">
                    <span className="gift-tile-category">{gift.category}</span>
                    <h3>{gift.name}</h3>
                    <span className="gift-tile-cta"><Icon name="whatsapp" size={15} /> Ask for a quote</span>
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
        <p className="gift-note">
          Shown as examples — availability, materials, colours and branding are confirmed with every quote. See all <Link href="/products">product categories</Link> or <Link href="/contact">request a quote</Link>.
        </p>
      </div>
    </section>
  )
}
