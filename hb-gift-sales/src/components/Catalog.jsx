import { config } from '../config'
import SectionHeading from './SectionHeading'
import { Link } from '../router'

export default function Catalog({ isPage = false }) {
  return (
    <section aria-labelledby="catalog-title" className="section catalog-section" id="catalog">
      <div className="content-width">
        <div className="catalog-layout">
          <div className="catalog-book-wrap" aria-label="Saudi Arabia Gifts Catalog 2027 cover">
            <div className="catalog-book">
              <span className="book-monogram">HB</span>
              <span className="book-rule" />
              <span className="book-title">Saudi Arabia</span>
              <span className="book-subtitle">Gifts Catalog</span>
              <span className="book-year">2027</span>
              <span className="book-ornament" aria-hidden="true">◇</span>
            </div>
          </div>
          <div className="catalog-copy">
            <SectionHeading as={isPage ? 'h1' : 'h2'} arabic="كتالوج ٢٠٢٧" description="Explore the Saudi Arabia Gifts Catalog 2027 for product ideas, styles and inspiration." id="catalog-title" pageTitle="Corporate gifts catalog 2027" title="A world of gifts, in one catalog" />
            <div className="catalog-actions">
              <a className="button button--green" href={config.catalogUrl} rel="noreferrer" target="_blank">Open catalog</a>
              <Link className="button button--outline-dark" href="/contact">Ask for prices</Link>
            </div>
            <p className="catalog-password-note">If the catalog asks for a password, <a href={`mailto:${config.email}`}>email us</a> and we’ll send it.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
