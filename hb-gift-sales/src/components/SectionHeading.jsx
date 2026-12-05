// `as="h1"` when the section is the whole page (e.g. /products), otherwise h2 on the home page.
export default function SectionHeading({ arabic, title, description, id, light = false, as: Heading = 'h2' }) {
  return (
    <div className={`section-heading${light ? ' section-heading--light' : ''}`}>
      <span className="arabic-label" dir="rtl" lang="ar">{arabic}</span>
      <Heading id={id}>{title}</Heading>
      {description && <p>{description}</p>}
    </div>
  )
}
