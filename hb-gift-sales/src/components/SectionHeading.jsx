export default function SectionHeading({ arabic, title, description, id, light = false }) {
  return (
    <div className={`section-heading${light ? ' section-heading--light' : ''}`}>
      <span className="arabic-label" dir="rtl" lang="ar">{arabic}</span>
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}
