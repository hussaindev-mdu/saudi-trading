export const navigation = [
  { label: 'Products', href: '/products' },
  { label: 'Occasions', href: '/occasions' },
  { label: 'Branding', href: '/branding' },
  { label: 'Catalog', href: '/catalog' },
  { label: 'Contact', href: '/contact' },
]

export const trustPoints = [
  { icon: 'layers', title: 'Wholesale pricing', detail: 'Built for business quantities' },
  { icon: 'pen', title: 'Your logo, printed', detail: 'Make every gift your own' },
  { icon: 'box', title: 'Ready stock', detail: 'Options available for your timeline' },
  { icon: 'pin', title: 'Delivery across KSA', detail: 'Serving businesses across the Kingdom' },
]

// Shown on the site: general wording only, until specific techniques are confirmed by the client.
export const brandingMethods = [
  { icon: 'spark', title: 'Custom logo branding', detail: 'Your logo applied to each item using the branding option that suits it.' },
  { icon: 'pen', title: 'Artwork guidance', detail: 'Help choosing the right finish for your item, artwork and audience.' },
  { icon: 'layers', title: 'Mock-up before production', detail: 'See how your logo and artwork will look before anything is made.' },
  { icon: 'gift', title: 'Custom-presented gifts', detail: 'From a single branded item to a complete, coordinated gift set.' },
]

// PENDING CLIENT CONFIRMATION — not rendered anywhere. Once the client confirms which of these
// they actually offer, copy the confirmed entries into brandingMethods above.
export const brandingTechniquesPendingConfirmation = [
  { icon: 'layers', title: 'Silk screen printing', detail: 'Bold, durable colour for bags, apparel and larger runs.' },
  { icon: 'spark', title: 'Laser marking', detail: 'Precise, permanent marking on metal, wood and leather.' },
  { icon: 'shirt', title: 'Embroidery', detail: 'Stitched logos with a refined finish for caps and apparel.' },
  { icon: 'sun', title: 'UV printing', detail: 'Full-colour detail printed directly onto hard surfaces.' },
  { icon: 'printer', title: 'Indoor & outdoor printing', detail: 'Banners, signage and display prints for events and spaces.' },
  { icon: 'gift', title: 'Custom promotional items', detail: 'Made-to-order pieces shaped around your brand.' },
]

export const orderingSteps = [
  { title: 'Send your request', detail: 'Tell us what you need, your quantity and timing — by form, email or WhatsApp.' },
  { title: 'Receive your quote', detail: 'We’ll come back with suitable products and pricing.' },
  { title: 'Approve the mock-up', detail: 'Review how your logo and artwork will look.' },
  { title: 'Production & delivery', detail: 'We coordinate production and delivery across KSA.' },
]
